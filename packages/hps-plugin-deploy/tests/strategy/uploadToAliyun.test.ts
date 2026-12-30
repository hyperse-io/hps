import { createHash } from 'node:crypto';
import { mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { Logger } from '@hyperse/wizard';
import {
  type AliyunUploaderOption,
  isRetryableUploadError,
  uploadToAliyun,
} from '../../src/strategy/aliyun/uploadToAliyun.js';

const createLogger = (): Logger =>
  ({
    info: vi.fn(),
    warn: vi.fn(),
    error: vi.fn(),
    debug: vi.fn(),
  }) as unknown as Logger;

const baseConfig = (): AliyunUploaderOption => ({
  uploadApi: 'https://oss.example.com',
  accessKeySecret: 'secret',
  accessKeyId: 'key',
  bucketName: 'bucket',
  // empty cdnBaseUrl skips existence HEAD
  cdnBaseUrl: '',
  overrideExistFile: true,
  uploadTimeoutMs: 5_000,
  maxAttempts: 3,
});

describe('isRetryableUploadError', () => {
  it('retries fetch failed / abort / 5xx', () => {
    expect(isRetryableUploadError(new TypeError('fetch failed'))).toBe(true);
    const abort = new Error('aborted');
    abort.name = 'AbortError';
    expect(isRetryableUploadError(abort)).toBe(true);
    expect(
      isRetryableUploadError(
        new Error('OSS PUT failed 500 Internal Server Error')
      )
    ).toBe(true);
    expect(
      isRetryableUploadError(new Error('upload timed out after 1000ms'))
    ).toBe(true);
  });

  it('does not retry auth / 403', () => {
    expect(
      isRetryableUploadError(new Error('OSS PUT failed 403 Forbidden'))
    ).toBe(false);
    expect(isRetryableUploadError('not an error')).toBe(false);
  });
});

describe('uploadToAliyun', () => {
  let dir: string;
  let filePath: string;
  const originalFetch = globalThis.fetch;

  beforeEach(() => {
    dir = mkdtempSync(join(tmpdir(), 'hps-deploy-'));
    filePath = join(dir, 'bundle.js');
    // Include a non-utf8 byte to assert binary-safe body
    writeFileSync(filePath, Buffer.from([0x48, 0x69, 0xff, 0x00, 0x21]));
  });

  afterEach(() => {
    globalThis.fetch = originalFetch;
    vi.useRealTimers();
    vi.restoreAllMocks();
  });

  it('PUTs raw Buffer body and Content-MD5 of bytes', async () => {
    const bodies: Buffer[] = [];
    const md5Headers: string[] = [];
    const sentHeaders: Record<string, string>[] = [];

    globalThis.fetch = vi.fn(async (_url, init) => {
      const body = init?.body as Buffer;
      bodies.push(Buffer.from(body));
      const headers = init?.headers as Record<string, string>;
      sentHeaders.push(headers);
      md5Headers.push(String(headers['Content-MD5']));
      return new Response(null, { status: 200 });
    }) as typeof fetch;

    const result = await uploadToAliyun(
      filePath,
      'webapps/demo/bundle.js',
      baseConfig(),
      createLogger()
    );

    expect(result).toBe('webapps/demo/bundle.js');
    expect(bodies[0].equals(Buffer.from([0x48, 0x69, 0xff, 0x00, 0x21]))).toBe(
      true
    );
    const expectedMd5 = createHash('md5')
      .update(Buffer.from([0x48, 0x69, 0xff, 0x00, 0x21]))
      .digest('base64');
    expect(md5Headers[0]).toBe(expectedMd5);
    // Fetch sets Content-Length from the body; sending it explicitly breaks
    // Node 22 fetch + nested undici 8 with "invalid content-length header".
    expect(
      Object.keys(sentHeaders[0]!).some(
        (key) => key.toLowerCase() === 'content-length'
      )
    ).toBe(false);
  });

  it('retries transient fetch failed then succeeds', async () => {
    vi.useFakeTimers();
    let calls = 0;
    globalThis.fetch = vi.fn(async () => {
      calls += 1;
      if (calls < 3) {
        throw new TypeError('fetch failed');
      }
      return new Response(null, { status: 200 });
    }) as typeof fetch;

    const logger = createLogger();
    const pending = uploadToAliyun(
      filePath,
      'webapps/demo/bundle.js',
      { ...baseConfig(), maxAttempts: 4 },
      logger
    );

    await vi.runAllTimersAsync();
    const result = await pending;

    expect(result).toBe('webapps/demo/bundle.js');
    expect(calls).toBe(3);
    expect(logger.warn).toHaveBeenCalled();
    expect(logger.info).toHaveBeenCalled();
  });

  it('throws after exhausting retries', async () => {
    vi.useFakeTimers();
    globalThis.fetch = vi.fn(async () => {
      throw new TypeError('fetch failed');
    }) as typeof fetch;

    const pending = uploadToAliyun(
      filePath,
      'webapps/demo/bundle.js',
      { ...baseConfig(), maxAttempts: 2 },
      createLogger()
    );
    // `pending` cannot settle until the fake-timer backoff runs, so mark the
    // rejection as handled (avoiding an unhandled rejection) and assert after
    // advancing timers. The assertion itself is awaited normally.
    void pending.catch(() => {});
    await vi.runAllTimersAsync();
    await expect(pending).rejects.toThrow(
      /Failed to upload .* after 2 attempt/
    );
  });

  it('does not retry non-retryable HTTP 403', async () => {
    let calls = 0;
    globalThis.fetch = vi.fn(async () => {
      calls += 1;
      return new Response('AccessDenied', {
        status: 403,
        statusText: 'Forbidden',
      });
    }) as typeof fetch;

    await expect(
      uploadToAliyun(
        filePath,
        'webapps/demo/bundle.js',
        { ...baseConfig(), maxAttempts: 4 },
        createLogger()
      )
    ).rejects.toThrow(/403/);
    expect(calls).toBe(1);
  });

  it('continues upload when CDN existence HEAD fails', async () => {
    let putCalls = 0;
    const logger = createLogger();

    globalThis.fetch = vi.fn(async (_url, init) => {
      if (init?.method === 'HEAD') {
        throw new TypeError('fetch failed');
      }
      putCalls += 1;
      return new Response(null, { status: 200 });
    }) as typeof fetch;

    const result = await uploadToAliyun(
      filePath,
      'webapps/demo/bundle.js',
      {
        ...baseConfig(),
        cdnBaseUrl: 'https://cdn.example.com',
        overrideExistFile: false,
      },
      logger
    );

    expect(result).toBe('webapps/demo/bundle.js');
    expect(putCalls).toBe(1);
    expect(logger.warn).toHaveBeenCalledWith(
      expect.stringContaining('CDN existence check failed')
    );
  });
});
