---
'@hyperse/hps-website': patch
---

Migrate the docs site to the Fumadocs MDX 16 Macro API.

`fumadocs-mdx@16` removed the `fumadocs-mdx` CLI and `postInstall()`, which made
`yarn install` fail during the `postinstall` step with `command not found:
fumadocs-mdx`. Collections are now defined in app code with `defineDocs` from
`fumadocs-mdx/macro`, and `source.config.ts` holds only the global MDX options.

The docs collection keeps `docs: { async: false }` so every page is still loaded
upfront, which preserves the existing render paths.
