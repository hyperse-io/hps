# @hyperse/hps-website

## 0.1.1

### Patch Changes

- [`edb08d3`](https://github.com/hyperse-io/hps/commit/edb08d3ed006c20f3b68d2aa803818528e624602) Thanks [@tianyingchun](https://github.com/tianyingchun)! - Migrate the docs site to the Fumadocs MDX 16 Macro API.

  `fumadocs-mdx@16` removed the `fumadocs-mdx` CLI and `postInstall()`, which made
  `yarn install` fail during the `postinstall` step with `command not found:
fumadocs-mdx`. Collections are now defined in app code with `defineDocs` from
  `fumadocs-mdx/macro`, and `source.config.ts` holds only the global MDX options.

  The docs collection keeps `docs: { async: false }` so every page is still loaded
  upfront, which preserves the existing render paths.

## 0.1.0

### Minor Changes

- [`6185150`](https://github.com/hyperse-io/hps/commit/61851508cb91a7dd3dfc9ae34efb860c6aa186e7) Thanks [@tianyingchun](https://github.com/tianyingchun)! - Migrate the documentation website from Nextra to Fumadocs.

  - Replace the Nextra theme, MDX pipeline, and route conventions with Fumadocs
    (`fumadocs-core`, `fumadocs-ui`, `fumadocs-mdx`) and a generated source tree.
  - Move every docs page into `website/content/docs` with per-folder `meta.json`
    navigation, and convert Nextra-specific MDX usage (`npm2yarn` code blocks,
    icons, tabs) to their Fumadocs equivalents.
  - Add a documentation root index (`/docs`) with an overview page, restoring the
    `/docs/guide/introduction` route and fixing 404s on the docs entry point.
  - Enable the full Twoslash + Mermaid pipeline and port the static search
    endpoint (`/api/search`) for the `basePath` deployment under `/hps`.
  - Update the GitHub Actions workflows to match the current CI standards and
    remove the obsolete, disabled Rust plugin workflow.

## 0.0.4

### Patch Changes

- [`b1e1eb6`](https://github.com/hyperse-io/hps/commit/b1e1eb6f2c5349549d1de271322a2321efaa057b) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update dependencies and Yarn configuration to improve project stability and performance

## 0.0.3

### Patch Changes

- [#69](https://github.com/hyperse-io/hps/pull/69) [`daa19e5`](https://github.com/hyperse-io/hps/commit/daa19e52fb57cae6377078b157704d1ea2b40f71) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - chore: remove baseUrl configuration from tsconfig files across multiple packages for consistency

## 0.0.2

### Patch Changes

- [`6259317`](https://github.com/hyperse-io/hps/commit/6259317b8ce718d1d7a608a9bdaa7f105723d39e) Thanks [@tianyingchun](https://github.com/tianyingchun)! - bump wizard

- [`c6d645c`](https://github.com/hyperse-io/hps/commit/c6d645c2eb810204e0894b7954e56b7eb6b0ea79) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update @hyperse/wizard and related plugins to version

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

## 0.0.2-next.2

### Patch Changes

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

## 0.0.2-next.1

### Patch Changes

- [`c6d645c`](https://github.com/hyperse-io/hps/commit/c6d645c2eb810204e0894b7954e56b7eb6b0ea79) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update @hyperse/wizard and related plugins to version

## 0.0.2-next.0

### Patch Changes

- [`6259317`](https://github.com/hyperse-io/hps/commit/6259317b8ce718d1d7a608a9bdaa7f105723d39e) Thanks [@tianyingchun](https://github.com/tianyingchun)! - bump wizard
