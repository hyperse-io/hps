import mimeTypes from 'mime-types';
import { createHash, createHmac } from 'node:crypto';
import { readFileSync } from 'node:fs';
import type { Logger } from '@hyperse/wizard';
import { ensureSlash } from '../../utils/ensureSlash.js';
import { isRemoteFileExist } from '../../utils/isRemoteFileExist.js';

export interface AliyunUploaderOption {
  uploadApi: string;
  accessKeySecret: string;
  accessKeyId: string;
  bucketName: string;
  /**
   * CDN base URL: https://file.xxx.com/xxx
   */
  cdnBaseUrl: string;
  /**
   * @default false
   */
  overrideExistFile?: boolean;
  /**
   * PUT request timeout in milliseconds.
   * @default 120000
   */
  uploadTimeoutMs?: number;
  /**
   * Max attempts for a single PUT (including the first try).
   * @default 4
   */
  maxAttempts?: number;
}

/** Default PUT timeout — large UI bundles (~1–6MB) need headroom on slow links. */
export const DEFAULT_UPLOAD_TIMEOUT_MS = 1000 * 120;

/** First try + 3 retries. */
export const DEFAULT_MAX_ATTEMPTS = 4;

const DEFAULT_BACKOFF_MS = 1000;

const getGMTDate = () => {
  return new Date().toUTCString();
};

const sleep = (ms: number) =>
  new Promise<void>((resolve) => {
    setTimeout(resolve, ms);
  });

/**
 * Whether an upload failure is worth retrying (network / timeout / 5xx).
 */
export const isRetryableUploadError = (error: unknown): boolean => {
  if (!(error instanceof Error)) {
    return false;
  }
  if (error.name === 'AbortError' || error.name === 'TimeoutError') {
    return true;
  }
  const message = error.message.toLowerCase();
  if (
    message.includes('fetch failed') ||
    message.includes('network') ||
    message.includes('econnreset') ||
    message.includes('etimedout') ||
    message.includes('socket hang up') ||
    message.includes('other side closed') ||
    message.includes('upload timed out')
  ) {
    return true;
  }
  // OSS HTTP 5xx wrapped as Error(statusText) or custom message
  if (/\b5\d\d\b/.test(error.message)) {
    return true;
  }
  return false;
};

/**
 * Generates authentication headers for the Aliyun uploader.
 *
 * Content-MD5 is the base64-encoded MD5 of the raw object bytes (OSS API).
 */
const generateAuthHeaders = (
  aliyunConfig: AliyunUploaderOption,
  objectKey: string,
  fileData: Buffer,
  contentType: string
) => {
  const { accessKeySecret, accessKeyId, bucketName } = aliyunConfig;

  const contentMd5 = createHash('md5').update(fileData).digest('base64');
  const date = getGMTDate();
  const canonicalizedResource = `/${bucketName}/${objectKey}`;
  const stringToSign = `PUT\n${contentMd5}\n${contentType}\n${date}\n${canonicalizedResource}`;
  const signature = createHmac('sha1', accessKeySecret)
    .update(stringToSign)
    .digest('base64');

  // Do not set `Content-Length` manually: Fetch/undici computes it from the
  // body, and newer undici versions reject an explicit header mismatch
  // ("invalid content-length header"). OSS V1 signing does not include it.
  return {
    Authorization: `OSS ${accessKeyId}:${signature}`,
    'Content-Type': contentType,
    'Content-MD5': contentMd5,
    Date: date,
  };
};

const putOnce = async (
  fetchUrl: string,
  headers: Record<string, string>,
  fileData: Buffer,
  timeoutMs: number
): Promise<void> => {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => {
    controller.abort(
      new Error(`upload timed out after ${timeoutMs}ms: ${fetchUrl}`)
    );
  }, timeoutMs);

  try {
    const response = await fetch(fetchUrl, {
      method: 'PUT',
      headers,
      // Uint8Array is a valid BodyInit; Node Buffer typing is stricter than runtime.
      body: new Uint8Array(fileData),
      signal: controller.signal,
    });

    if (!response.ok) {
      const bodySnippet = await response.text().catch(() => '');
      const detail = bodySnippet
        ? `${response.status} ${response.statusText}: ${bodySnippet.slice(0, 200)}`
        : `${response.status} ${response.statusText}`;
      throw new Error(`OSS PUT failed ${detail} (${fetchUrl})`);
    }
  } finally {
    clearTimeout(timeoutId);
  }
};

/**
 * The aliyun upload service.
 * @param filePath The absolute path of the file to upload
 * @param objectKey The key of the object being uploaded.
 * @param aliyunConfig The aliyun connection configurations
 * @param logger The logger instance
 * @returns If return false indicates `ignored`, otherwise upload success.
 */
export const uploadToAliyun = async (
  filePath: string,
  objectKey: string,
  aliyunConfig: AliyunUploaderOption,
  logger: Logger
): Promise<string | false> => {
  // Check if we have cdnBaseUrl or we want forcely override existed file?
  const needCheck =
    aliyunConfig.cdnBaseUrl && aliyunConfig.overrideExistFile !== true;

  if (needCheck) {
    try {
      const existed = await isRemoteFileExist(
        `${ensureSlash(aliyunConfig.cdnBaseUrl, false)}/${objectKey.replace(/^\//, '')}`
      );
      if (existed) {
        return false;
      }
    } catch (err) {
      // HEAD failure must not skip upload — CDN blips would silently drop assets.
      logger.warn(
        `CDN existence check failed, proceed to upload ${objectKey}: ${
          err instanceof Error ? err.message : String(err)
        }`
      );
    }
  }

  // Binary-safe: never decode as utf-8 (breaks png/jpg/woff and MD5).
  const fileData = readFileSync(filePath);
  const fileRelativePath = objectKey.replace(/^\//, '');
  const contentType = mimeTypes.lookup(filePath) || 'application/octet-stream';
  const fetchUrl = `${ensureSlash(aliyunConfig.uploadApi, false)}/${objectKey.replace(/^\//, '')}`;
  const timeoutMs = aliyunConfig.uploadTimeoutMs ?? DEFAULT_UPLOAD_TIMEOUT_MS;
  const maxAttempts = aliyunConfig.maxAttempts ?? DEFAULT_MAX_ATTEMPTS;

  let lastError: unknown;
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    // Re-sign each attempt: Date / Content-MD5 must stay fresh for OSS auth.
    const headers = generateAuthHeaders(
      aliyunConfig,
      fileRelativePath,
      fileData,
      contentType
    );

    try {
      await putOnce(fetchUrl, headers, fileData, timeoutMs);
      if (attempt > 1) {
        logger.info(
          `Uploaded ${objectKey} on attempt ${attempt}/${maxAttempts}`
        );
      }
      return objectKey;
    } catch (error) {
      lastError = error;
      const retryable = isRetryableUploadError(error);
      const hasMore = attempt < maxAttempts;

      if (!retryable || !hasMore) {
        break;
      }

      const backoffMs = DEFAULT_BACKOFF_MS * 2 ** (attempt - 1);
      logger.warn(
        `Upload ${objectKey} failed (attempt ${attempt}/${maxAttempts}), retry in ${backoffMs}ms: ${
          error instanceof Error ? error.message : String(error)
        }`
      );
      await sleep(backoffMs);
    }
  }

  const message =
    lastError instanceof Error ? lastError.message : String(lastError);
  const error = new Error(
    `Failed to upload ${objectKey} after ${maxAttempts} attempt(s): ${message}`
  );
  (error as Error & { cause?: unknown }).cause = lastError;
  throw error;
};
