---
'@hyperse/hps-srv-rspack': patch
'@hyperse/hps': patch
'@hyperse/hps-srv-mock': patch
---

Add `trustedEditor: 'grok-build'` support for the code inspector, and upgrade the
`@hyperse/inspector-*` / rspack toolchain dependencies.

`@hyperse/inspector-common@2.1.0` adds the `GrokBuild` trusted editor. Because
`grok-build` is not part of the hard-coded argument map in `launch-editor`, the
middleware now launches it with `-r -g <file>:<line>:<column>` so the caret lands
on the inspected source position instead of the top of the file.

`@graphql-codegen/cli@8` types `generate()` as `Promise<FileOutput[] | void>`
(it resolves with no value in watch mode), so `parseAstSchema` now defaults the
result to an empty list.
