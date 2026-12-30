---
'@hyperse/hps-plugin-deploy': patch
---

fix(aliyun): remove explicit `Content-Length` header from OSS upload requests

Node.js 22 with undici 8 throws `InvalidArgumentError: invalid content-length header`
when `fetch` is given an explicit `Content-Length` header, causing uploads to fail with
`fetch failed`. Let `fetch`/undici compute the header from the request body instead;
the OSS V1 signature does not include `Content-Length`.
