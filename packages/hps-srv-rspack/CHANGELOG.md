# @hyperse/hps-srv-rspack

## 1.0.6

### Patch Changes

- [`edb08d3`](https://github.com/hyperse-io/hps/commit/edb08d3ed006c20f3b68d2aa803818528e624602) Thanks [@tianyingchun](https://github.com/tianyingchun)! - Add `trustedEditor: 'grok-build'` support for the code inspector, and upgrade the
  `@hyperse/inspector-*` / rspack toolchain dependencies.

  `@hyperse/inspector-common@2.1.0` adds the `GrokBuild` trusted editor. Because
  `grok-build` is not part of the hard-coded argument map in `launch-editor`, the
  middleware now launches it with `-r -g <file>:<line>:<column>` so the caret lands
  on the inspected source position instead of the top of the file.

  `@graphql-codegen/cli@8` types `generate()` as `Promise<FileOutput[] | void>`
  (it resolves with no value in watch mode), so `parseAstSchema` now defaults the
  result to an empty list.

- Updated dependencies [[`edb08d3`](https://github.com/hyperse-io/hps/commit/edb08d3ed006c20f3b68d2aa803818528e624602), [`df79ae8`](https://github.com/hyperse-io/hps/commit/df79ae8e57a6f5fd2fc173bc93883491534e2903)]:
  - @hyperse/hps-srv-mock@1.0.6

## 1.0.5

### Patch Changes

- Updated dependencies [[`c73f153`](https://github.com/hyperse-io/hps/commit/c73f153174484ad2c90e81bd24dafa022843a411)]:
  - @hyperse/hps-srv-mock@1.0.5

## 1.0.4

### Patch Changes

- [`9937eb6`](https://github.com/hyperse-io/hps/commit/9937eb62e2d57a1243e347d09a659f6f4c6df901) Thanks [@tianyingchun](https://github.com/tianyingchun)! - Upgrade `@hyperse/inspector-swc-plugin` to `^2.0.4` so the inspector SWC Wasm
  plugin matches the `swc_core` version shipped by Rspack 2.2.x.

  Rspack 2.2.x embeds `swc_core` 82.0.0 (plugin runner ABI 34.0.0). The previous
  plugin build was compiled against `swc_core` 64, which made `builtin:swc-loader`
  fail in development with:

  ```
  failed to run Wasm plugin transform. Please ensure the version of `swc_core`
  used by the plugin is compatible with the host runtime.
    swc_plugin_runner: 34.0.0
    : Failed to deserialize program received from host
  ```

  The rebuilt plugin targets `swc_core` 82.1.1, which is also the ABI used by
  Next.js 16.4.x (Turbopack), so a single Wasm build now works for both Rspack and
  Next.js inspector integrations.

- Updated dependencies [[`9937eb6`](https://github.com/hyperse-io/hps/commit/9937eb62e2d57a1243e347d09a659f6f4c6df901)]:
  - @hyperse/hps-srv-mock@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies [[`c27ae8a`](https://github.com/hyperse-io/hps/commit/c27ae8af72bd48a9b5f99b0fb884aa64bae2afd0)]:
  - @hyperse/hps-srv-mock@1.0.3

## 1.0.2

### Patch Changes

- [`b1e1eb6`](https://github.com/hyperse-io/hps/commit/b1e1eb6f2c5349549d1de271322a2321efaa057b) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update dependencies and Yarn configuration to improve project stability and performance

- [`562ac6d`](https://github.com/hyperse-io/hps/commit/562ac6daf8f96ad610bce734272fdd83bdaeb0bb) Thanks [@tianyingchun](https://github.com/tianyingchun)! - add tsCheckerBuild option to TsCheckerPlugin for project-reference solutions

- Updated dependencies [[`b1e1eb6`](https://github.com/hyperse-io/hps/commit/b1e1eb6f2c5349549d1de271322a2321efaa057b), [`562ac6d`](https://github.com/hyperse-io/hps/commit/562ac6daf8f96ad610bce734272fdd83bdaeb0bb)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@1.0.1
  - @hyperse/hps-srv-ts-checker@1.0.1
  - @hyperse/hps-srv-common@1.0.1
  - @hyperse/hps-srv-mock@1.0.2

## 1.0.1

### Patch Changes

- Updated dependencies [[`3fb1bd9`](https://github.com/hyperse-io/hps/commit/3fb1bd9c6bb4cdca401fbeab26cb2f7173aad207)]:
  - @hyperse/hps-srv-mock@1.0.1

## 1.0.0

### Major Changes

- [#74](https://github.com/hyperse-io/hps/pull/74) [`1c548de`](https://github.com/hyperse-io/hps/commit/1c548de35d2427dd23cdaa3187531034f2bd60cb) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - feat: hps v1.0.0 released

### Patch Changes

- Updated dependencies [[`1c548de`](https://github.com/hyperse-io/hps/commit/1c548de35d2427dd23cdaa3187531034f2bd60cb)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@1.0.0
  - @hyperse/hps-srv-ts-checker@1.0.0
  - @hyperse/hps-srv-common@1.0.0
  - @hyperse/hps-srv-mock@1.0.0

## 0.1.6

### Patch Changes

- [#69](https://github.com/hyperse-io/hps/pull/69) [`daa19e5`](https://github.com/hyperse-io/hps/commit/daa19e52fb57cae6377078b157704d1ea2b40f71) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - chore: remove baseUrl configuration from tsconfig files across multiple packages for consistency

- [`e34788a`](https://github.com/hyperse-io/hps/commit/e34788a4611e533bbed038298a4396744eb20393) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update externals configuration to include @hyperse-hub in multiple packages

- Updated dependencies [[`daa19e5`](https://github.com/hyperse-io/hps/commit/daa19e52fb57cae6377078b157704d1ea2b40f71), [`e34788a`](https://github.com/hyperse-io/hps/commit/e34788a4611e533bbed038298a4396744eb20393)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.1.3
  - @hyperse/hps-srv-ts-checker@0.1.5
  - @hyperse/hps-srv-common@0.1.3
  - @hyperse/hps-srv-mock@0.1.3

## 0.1.5

### Patch Changes

- [`a5d2bcb`](https://github.com/hyperse-io/hps/commit/a5d2bcb2271376cef892c9524226d5287b17243c) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update createResolve and related functions to improve tsConfig handling and add tests

- Updated dependencies [[`a5d2bcb`](https://github.com/hyperse-io/hps/commit/a5d2bcb2271376cef892c9524226d5287b17243c)]:
  - @hyperse/hps-srv-ts-checker@0.1.4

## 0.1.4

### Patch Changes

- [`4cee4f0`](https://github.com/hyperse-io/hps/commit/4cee4f00e395ae0817cb6a4f4c4e0eb8a0f06fdb) Thanks [@tianyingchun](https://github.com/tianyingchun)! - add tsConfigPath option to global compiler and ts-checker plugin for improved TypeScript configuration

- Updated dependencies [[`4cee4f0`](https://github.com/hyperse-io/hps/commit/4cee4f00e395ae0817cb6a4f4c4e0eb8a0f06fdb)]:
  - @hyperse/hps-srv-ts-checker@0.1.3

## 0.1.3

### Patch Changes

- [#65](https://github.com/hyperse-io/hps/pull/65) [`80ea496`](https://github.com/hyperse-io/hps/commit/80ea4963a70a5a08d71ccea822bf6544432f21e8) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies and versions across multiple packages, including @commitlint, framer-motion, and various @hyperse packages

- Updated dependencies [[`80ea496`](https://github.com/hyperse-io/hps/commit/80ea4963a70a5a08d71ccea822bf6544432f21e8)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.1.2
  - @hyperse/hps-srv-ts-checker@0.1.2
  - @hyperse/hps-srv-common@0.1.2
  - @hyperse/hps-srv-mock@0.1.2

## 0.1.2

### Patch Changes

- [#60](https://github.com/hyperse-io/hps/pull/60) [`b04fb81`](https://github.com/hyperse-io/hps/commit/b04fb8155be7e901bd726d4a2862fd631a66fddc) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: update favicon and logo assets for improved branding and user experience

- Updated dependencies [[`b04fb81`](https://github.com/hyperse-io/hps/commit/b04fb8155be7e901bd726d4a2862fd631a66fddc), [`b7fe871`](https://github.com/hyperse-io/hps/commit/b7fe871bef1878a48bed49f5b5119713d382bd98)]:
  - @hyperse/hps-srv-mock@0.1.1
  - @hyperse/hps-srv-common@0.1.1
  - @hyperse/hps-srv-rspack-plugin-postcss@0.1.1
  - @hyperse/hps-srv-ts-checker@0.1.1

## 0.1.1

### Patch Changes

- [#58](https://github.com/hyperse-io/hps/pull/58) [`5cac41c`](https://github.com/hyperse-io/hps/commit/5cac41cda9dbe9f61cbc3d1ccae515aa2de2fb54) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update @types/node to version 24.10.2 across multiple packages and enhance example single page with a new Dashboard component

## 0.1.0

### Minor Changes

- [#55](https://github.com/hyperse-io/hps/pull/55) [`c193821`](https://github.com/hyperse-io/hps/commit/c193821ffde8f7520ec55de5f1d2536ca0c35658) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add mode configuration for evolve build command and enhance CLI tests

- [#57](https://github.com/hyperse-io/hps/pull/57) [`f64a7c7`](https://github.com/hyperse-io/hps/commit/f64a7c7a3a56702a3f8ddc17d4bed3e65a26023b) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - Release the official version

### Patch Changes

- [#43](https://github.com/hyperse-io/hps/pull/43) [`9787afb`](https://github.com/hyperse-io/hps/commit/9787afba77165355c0770839e210a3d41e86a8be) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: add @swc/helpers and @swc/core dependencies in hps-srv-rspack; replace static version resolution with dynamic cliPackage?.version in hps

- [#20](https://github.com/hyperse-io/hps/pull/20) [`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package versions and enhance circular dependency detection in rspack

- [#24](https://github.com/hyperse-io/hps/pull/24) [`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: implement GraphQL mocking capabilities with schema generation, introspection downloading, and middleware integration

- [#16](https://github.com/hyperse-io/hps/pull/16) [`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-srv-testing package and update related imports across multiple packages

- [#14](https://github.com/hyperse-io/hps/pull/14) [`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - fix hps-srv-rspack-plugin-postcss import

- [#36](https://github.com/hyperse-io/hps/pull/36) [`3cf6a34`](https://github.com/hyperse-io/hps/commit/3cf6a346f17b8a0244bd2e3939fe86795244e9b6) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add formatEndpointName helper function to format GraphQL endpoint names

  refactor: update attachGraphqlMockItem to use new endpoint name format

  refactor: integrate formatEndpointName in standard-graphql-endpoint middleware

  refactor: modify standard-graphql middleware to utilize new endpoint name structure

  refactor: enhance types for GraphqlMockEndpoint and GraphqlMockMapItem

  fix: update HpsMockOptions to accept generic GraphqlMockMap

  chore: add TypeScript definitions for admin-plugin, metrics-plugin, and dev-server

  chore: create index file for GraphQL mock operations mapping

- [#46](https://github.com/hyperse-io/hps/pull/46) [`f24517f`](https://github.com/hyperse-io/hps/commit/f24517fa68f362c98e9f429e7c1e267f6dfa47c1) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add static pages support in dev server middleware and configuration

- [#34](https://github.com/hyperse-io/hps/pull/34) [`837c76a`](https://github.com/hyperse-io/hps/commit/837c76a17d1ae01cba2279b58e91a1652b8da8c1) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add main HTML template and remove unused GraphQL mock configurations from hps-evolve.config.ts

- [#26](https://github.com/hyperse-io/hps/pull/26) [`9d25efd`](https://github.com/hyperse-io/hps/commit/9d25efd21828ffbb75d3be9add9afec68659faee) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: introduce strategy violative operations for GraphQL mocking and remove obsolete skip mock fields functionality

- [#11](https://github.com/hyperse-io/hps/pull/11) [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: perfect hps cli

- [#18](https://github.com/hyperse-io/hps/pull/18) [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update imports in index.ts and remove hps-srv-testing package files

- [#39](https://github.com/hyperse-io/hps/pull/39) [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies across multiple packages; enhance type definitions and add new flags for serve plugin

- [#51](https://github.com/hyperse-io/hps/pull/51) [`97a5e3c`](https://github.com/hyperse-io/hps/commit/97a5e3c2f702804c11828ce37d904c1118f9f359) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: improve dev server manifest handling

- [#28](https://github.com/hyperse-io/hps/pull/28) [`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add hps-plugin-ts-graphqlsp package with TypeScript support, GraphQL introspection, and code generation capabilities

- [`6259317`](https://github.com/hyperse-io/hps/commit/6259317b8ce718d1d7a608a9bdaa7f105723d39e) Thanks [@tianyingchun](https://github.com/tianyingchun)! - bump wizard

- [#22](https://github.com/hyperse-io/hps/pull/22) [`6dce79e`](https://github.com/hyperse-io/hps/commit/6dce79eff1d14913194ac39f13d3039559144f39) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - ## 🚀 New Features
  - **Rspack Plugin Configuration Refactor**: Unify htmlPlugin settings and enhance output options for better build optimization
  - **Enhanced MultiHtmlPlugin Integration**: Streamlined rspack configuration with improved loader and plugin options
  - **TypeScript Checker Integration**: Add hps-srv-ts-checker package with integrated TypeScript checker functionality
  - **Dynamic UI Enhancements**: Enhanced main module layout and styling with improved header, list items, and dynamic datetime display

  ## 🔧 Performance Improvements
  - **Improved Chunk File Handling**: Better build optimization and chunk management
  - **Enhanced Circular Dependency Detection**: Improved regex patterns in cutBefore function for better performance
  - **Streamlined Configuration Merging**: Optimized inspector evolve config processing

  ## 🐞 Bug Fixes
  - **Environment Variable Handling**: Update public environment variable keys to include process.env prefix
  - **Browser Opening Functionality**: Replace 'open' with 'better-opn' for improved tab handling
  - **Library Output Handling**: Skip entries with defined output library in mergeInspectorEvolveConfig

  ## 📖 Documentation Updates
  - **Enhanced README Files**: Update HPS and plugin documentation with enhanced features, installation instructions, and usage examples
  - **Improved Developer Experience**: Better documentation across the ecosystem

  ## 🔨 Refactoring
  - **Configuration Handling**: Update dependencies and refactor configuration handling in hps package
  - **Code Organization**: Improved import management and code structure across packages

- [#31](https://github.com/hyperse-io/hps/pull/31) [`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: clean up tsconfig.json by removing unused plugin configuration and retaining incremental build option

- [#48](https://github.com/hyperse-io/hps/pull/48) [`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: remove the manually injected reactRefreshRuntime and reactRefreshSetup in rspack.
  chore: bump versions of swc_core
  chore: bump versions of code_inspector

- [#53](https://github.com/hyperse-io/hps/pull/53) [`c3fce5c`](https://github.com/hyperse-io/hps/commit/c3fce5c36e98b9bf69f2f8f63bf764dd4ea20439) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: enhance output configuration and improve react fast refresh checks

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

- Updated dependencies [[`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450), [`c193821`](https://github.com/hyperse-io/hps/commit/c193821ffde8f7520ec55de5f1d2536ca0c35658), [`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24), [`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67), [`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d), [`3cf6a34`](https://github.com/hyperse-io/hps/commit/3cf6a346f17b8a0244bd2e3939fe86795244e9b6), [`9d25efd`](https://github.com/hyperse-io/hps/commit/9d25efd21828ffbb75d3be9add9afec68659faee), [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40), [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7), [`4fc2ccc`](https://github.com/hyperse-io/hps/commit/4fc2ccc357a492ff76acdc8efd02ee84ce1d2995), [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142), [`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585), [`6259317`](https://github.com/hyperse-io/hps/commit/6259317b8ce718d1d7a608a9bdaa7f105723d39e), [`6dce79e`](https://github.com/hyperse-io/hps/commit/6dce79eff1d14913194ac39f13d3039559144f39), [`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d), [`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3), [`b004a21`](https://github.com/hyperse-io/hps/commit/b004a21cf05118e0023a0701edbf1741fcbcfde0), [`f64a7c7`](https://github.com/hyperse-io/hps/commit/f64a7c7a3a56702a3f8ddc17d4bed3e65a26023b), [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.1.0
  - @hyperse/hps-srv-ts-checker@0.1.0
  - @hyperse/hps-srv-common@0.1.0
  - @hyperse/hps-srv-mock@0.1.0

## 0.0.2-next.19

### Patch Changes

- [#53](https://github.com/hyperse-io/hps/pull/53) [`c3fce5c`](https://github.com/hyperse-io/hps/commit/c3fce5c36e98b9bf69f2f8f63bf764dd4ea20439) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: enhance output configuration and improve react fast refresh checks

## 0.0.2-next.18

### Patch Changes

- [#51](https://github.com/hyperse-io/hps/pull/51) [`97a5e3c`](https://github.com/hyperse-io/hps/commit/97a5e3c2f702804c11828ce37d904c1118f9f359) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: improve dev server manifest handling

## 0.0.2-next.17

### Patch Changes

- [#48](https://github.com/hyperse-io/hps/pull/48) [`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: remove the manually injected reactRefreshRuntime and reactRefreshSetup in rspack.
  chore: bump versions of swc_core
  chore: bump versions of code_inspector
- Updated dependencies [[`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.12
  - @hyperse/hps-srv-ts-checker@0.0.2-next.11
  - @hyperse/hps-srv-common@0.0.2-next.12
  - @hyperse/hps-srv-mock@0.0.2-next.15

## 0.0.2-next.16

### Patch Changes

- [#46](https://github.com/hyperse-io/hps/pull/46) [`f24517f`](https://github.com/hyperse-io/hps/commit/f24517fa68f362c98e9f429e7c1e267f6dfa47c1) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add static pages support in dev server middleware and configuration

- Updated dependencies [[`4fc2ccc`](https://github.com/hyperse-io/hps/commit/4fc2ccc357a492ff76acdc8efd02ee84ce1d2995)]:
  - @hyperse/hps-srv-ts-checker@0.0.2-next.10

## 0.0.2-next.15

### Patch Changes

- [#43](https://github.com/hyperse-io/hps/pull/43) [`9787afb`](https://github.com/hyperse-io/hps/commit/9787afba77165355c0770839e210a3d41e86a8be) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: add @swc/helpers and @swc/core dependencies in hps-srv-rspack; replace static version resolution with dynamic cliPackage?.version in hps

## 0.0.2-next.14

### Patch Changes

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

- Updated dependencies [[`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.11
  - @hyperse/hps-srv-ts-checker@0.0.2-next.9
  - @hyperse/hps-srv-common@0.0.2-next.11
  - @hyperse/hps-srv-mock@0.0.2-next.14

## 0.0.2-next.13

### Patch Changes

- [#39](https://github.com/hyperse-io/hps/pull/39) [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies across multiple packages; enhance type definitions and add new flags for serve plugin

- Updated dependencies [[`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.10
  - @hyperse/hps-srv-ts-checker@0.0.2-next.8
  - @hyperse/hps-srv-common@0.0.2-next.10
  - @hyperse/hps-srv-mock@0.0.2-next.13

## 0.0.2-next.12

### Patch Changes

- [#36](https://github.com/hyperse-io/hps/pull/36) [`3cf6a34`](https://github.com/hyperse-io/hps/commit/3cf6a346f17b8a0244bd2e3939fe86795244e9b6) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add formatEndpointName helper function to format GraphQL endpoint names

  refactor: update attachGraphqlMockItem to use new endpoint name format

  refactor: integrate formatEndpointName in standard-graphql-endpoint middleware

  refactor: modify standard-graphql middleware to utilize new endpoint name structure

  refactor: enhance types for GraphqlMockEndpoint and GraphqlMockMapItem

  fix: update HpsMockOptions to accept generic GraphqlMockMap

  chore: add TypeScript definitions for admin-plugin, metrics-plugin, and dev-server

  chore: create index file for GraphQL mock operations mapping

- Updated dependencies [[`3cf6a34`](https://github.com/hyperse-io/hps/commit/3cf6a346f17b8a0244bd2e3939fe86795244e9b6)]:
  - @hyperse/hps-srv-mock@0.0.2-next.12

## 0.0.2-next.11

### Patch Changes

- [#34](https://github.com/hyperse-io/hps/pull/34) [`837c76a`](https://github.com/hyperse-io/hps/commit/837c76a17d1ae01cba2279b58e91a1652b8da8c1) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add main HTML template and remove unused GraphQL mock configurations from hps-evolve.config.ts

- Updated dependencies [[`b004a21`](https://github.com/hyperse-io/hps/commit/b004a21cf05118e0023a0701edbf1741fcbcfde0)]:
  - @hyperse/hps-srv-mock@0.0.2-next.11

## 0.0.2-next.10

### Patch Changes

- [#31](https://github.com/hyperse-io/hps/pull/31) [`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: clean up tsconfig.json by removing unused plugin configuration and retaining incremental build option

- Updated dependencies [[`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.9
  - @hyperse/hps-srv-ts-checker@0.0.2-next.7
  - @hyperse/hps-srv-common@0.0.2-next.9
  - @hyperse/hps-srv-mock@0.0.2-next.10

## 0.0.2-next.9

### Patch Changes

- [#28](https://github.com/hyperse-io/hps/pull/28) [`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add hps-plugin-ts-graphqlsp package with TypeScript support, GraphQL introspection, and code generation capabilities

- Updated dependencies [[`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.8
  - @hyperse/hps-srv-ts-checker@0.0.2-next.6
  - @hyperse/hps-srv-common@0.0.2-next.8
  - @hyperse/hps-srv-mock@0.0.2-next.9

## 0.0.2-next.8

### Patch Changes

- [#26](https://github.com/hyperse-io/hps/pull/26) [`9d25efd`](https://github.com/hyperse-io/hps/commit/9d25efd21828ffbb75d3be9add9afec68659faee) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: introduce strategy violative operations for GraphQL mocking and remove obsolete skip mock fields functionality

- Updated dependencies [[`9d25efd`](https://github.com/hyperse-io/hps/commit/9d25efd21828ffbb75d3be9add9afec68659faee)]:
  - @hyperse/hps-srv-mock@0.0.2-next.8

## 0.0.2-next.7

### Patch Changes

- [#24](https://github.com/hyperse-io/hps/pull/24) [`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: implement GraphQL mocking capabilities with schema generation, introspection downloading, and middleware integration

- Updated dependencies [[`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.7
  - @hyperse/hps-srv-ts-checker@0.0.2-next.5
  - @hyperse/hps-srv-common@0.0.2-next.7
  - @hyperse/hps-srv-mock@0.0.2-next.7

## 0.0.2-next.6

### Patch Changes

- [#22](https://github.com/hyperse-io/hps/pull/22) [`6dce79e`](https://github.com/hyperse-io/hps/commit/6dce79eff1d14913194ac39f13d3039559144f39) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - ## 🚀 New Features
  - **Rspack Plugin Configuration Refactor**: Unify htmlPlugin settings and enhance output options for better build optimization
  - **Enhanced MultiHtmlPlugin Integration**: Streamlined rspack configuration with improved loader and plugin options
  - **TypeScript Checker Integration**: Add hps-srv-ts-checker package with integrated TypeScript checker functionality
  - **Dynamic UI Enhancements**: Enhanced main module layout and styling with improved header, list items, and dynamic datetime display

  ## 🔧 Performance Improvements
  - **Improved Chunk File Handling**: Better build optimization and chunk management
  - **Enhanced Circular Dependency Detection**: Improved regex patterns in cutBefore function for better performance
  - **Streamlined Configuration Merging**: Optimized inspector evolve config processing

  ## 🐞 Bug Fixes
  - **Environment Variable Handling**: Update public environment variable keys to include process.env prefix
  - **Browser Opening Functionality**: Replace 'open' with 'better-opn' for improved tab handling
  - **Library Output Handling**: Skip entries with defined output library in mergeInspectorEvolveConfig

  ## 📖 Documentation Updates
  - **Enhanced README Files**: Update HPS and plugin documentation with enhanced features, installation instructions, and usage examples
  - **Improved Developer Experience**: Better documentation across the ecosystem

  ## 🔨 Refactoring
  - **Configuration Handling**: Update dependencies and refactor configuration handling in hps package
  - **Code Organization**: Improved import management and code structure across packages

- Updated dependencies [[`6dce79e`](https://github.com/hyperse-io/hps/commit/6dce79eff1d14913194ac39f13d3039559144f39)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.6
  - @hyperse/hps-srv-ts-checker@0.0.2-next.4
  - @hyperse/hps-srv-common@0.0.2-next.6
  - @hyperse/hps-srv-mock@0.0.2-next.6

## 0.0.2-next.5

### Patch Changes

- [#20](https://github.com/hyperse-io/hps/pull/20) [`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package versions and enhance circular dependency detection in rspack

- Updated dependencies [[`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.5
  - @hyperse/hps-srv-ts-checker@0.0.2-next.3
  - @hyperse/hps-srv-common@0.0.2-next.5
  - @hyperse/hps-srv-mock@0.0.2-next.5

## 0.0.2-next.4

### Patch Changes

- [#18](https://github.com/hyperse-io/hps/pull/18) [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update imports in index.ts and remove hps-srv-testing package files

- Updated dependencies [[`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.4
  - @hyperse/hps-srv-common@0.0.2-next.4
  - @hyperse/hps-srv-mock@0.0.2-next.4

## 0.0.2-next.3

### Patch Changes

- [#16](https://github.com/hyperse-io/hps/pull/16) [`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-srv-testing package and update related imports across multiple packages

- Updated dependencies [[`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.3
  - @hyperse/hps-srv-common@0.0.2-next.3
  - @hyperse/hps-srv-mock@0.0.2-next.3

## 0.0.2-next.2

### Patch Changes

- [#14](https://github.com/hyperse-io/hps/pull/14) [`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - fix hps-srv-rspack-plugin-postcss import

- Updated dependencies [[`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.2
  - @hyperse/hps-srv-common@0.0.2-next.2
  - @hyperse/hps-srv-mock@0.0.2-next.2

## 0.0.2-next.1

### Patch Changes

- [#11](https://github.com/hyperse-io/hps/pull/11) [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: perfect hps cli

- Updated dependencies [[`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40)]:
  - @hyperse/hps-srv-rspack-plugin-postcss@0.0.2-next.1
  - @hyperse/hps-srv-common@0.0.2-next.1
  - @hyperse/hps-srv-mock@0.0.2-next.1
