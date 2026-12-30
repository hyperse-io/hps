# @hyperse/hps-plugin-deploy

## 1.0.3

### Patch Changes

- [`79dd6d8`](https://github.com/hyperse-io/hps/commit/79dd6d83a0fc138b19fc74131b1028bc0c2f8008) Thanks [@tianyingchun](https://github.com/tianyingchun)! - fix(aliyun): remove explicit `Content-Length` header from OSS upload requests

  Node.js 22 with undici 8 throws `InvalidArgumentError: invalid content-length header`
  when `fetch` is given an explicit `Content-Length` header, causing uploads to fail with
  `fetch failed`. Let `fetch`/undici compute the header from the request body instead;
  the OSS V1 signature does not include `Content-Length`.

## 1.0.2

### Patch Changes

- [`f8817b6`](https://github.com/hyperse-io/hps/commit/f8817b64d4e77f7f84c956d63e40635257f50b6c) Thanks [@tianyingchun](https://github.com/tianyingchun)! - Hardening Aliyun OSS upload: binary-safe Buffer body, PUT timeout, retry on transient network failures, and continue upload when CDN HEAD existence check fails.

## 1.0.1

### Patch Changes

- [`b1e1eb6`](https://github.com/hyperse-io/hps/commit/b1e1eb6f2c5349549d1de271322a2321efaa057b) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update dependencies and Yarn configuration to improve project stability and performance

## 1.0.0

### Major Changes

- [#74](https://github.com/hyperse-io/hps/pull/74) [`1c548de`](https://github.com/hyperse-io/hps/commit/1c548de35d2427dd23cdaa3187531034f2bd60cb) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - feat: hps v1.0.0 released

## 0.1.2

### Patch Changes

- [#69](https://github.com/hyperse-io/hps/pull/69) [`daa19e5`](https://github.com/hyperse-io/hps/commit/daa19e52fb57cae6377078b157704d1ea2b40f71) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - chore: remove baseUrl configuration from tsconfig files across multiple packages for consistency

## 0.1.1

### Patch Changes

- [#65](https://github.com/hyperse-io/hps/pull/65) [`80ea496`](https://github.com/hyperse-io/hps/commit/80ea4963a70a5a08d71ccea822bf6544432f21e8) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies and versions across multiple packages, including @commitlint, framer-motion, and various @hyperse packages

## 0.1.0

### Minor Changes

- [#55](https://github.com/hyperse-io/hps/pull/55) [`c193821`](https://github.com/hyperse-io/hps/commit/c193821ffde8f7520ec55de5f1d2536ca0c35658) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add mode configuration for evolve build command and enhance CLI tests

- [#57](https://github.com/hyperse-io/hps/pull/57) [`f64a7c7`](https://github.com/hyperse-io/hps/commit/f64a7c7a3a56702a3f8ddc17d4bed3e65a26023b) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - Release the official version

### Patch Changes

- [`0cb6407`](https://github.com/hyperse-io/hps/commit/0cb640770d6627d73848844b7aa80617801698a3) Thanks [@tianyingchun](https://github.com/tianyingchun)! - remove projectCwd flag, improved `hps update`

- [#20](https://github.com/hyperse-io/hps/pull/20) [`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package versions and enhance circular dependency detection in rspack

- [`00ee9d9`](https://github.com/hyperse-io/hps/commit/00ee9d99c3354bb7b8bf6c87dc901bbdf07c7183) Thanks [@tianyingchun](https://github.com/tianyingchun)! - add relativePath option to deploy plugin and update related strategies

- [#24](https://github.com/hyperse-io/hps/pull/24) [`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: implement GraphQL mocking capabilities with schema generation, introspection downloading, and middleware integration

- [#16](https://github.com/hyperse-io/hps/pull/16) [`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-srv-testing package and update related imports across multiple packages

- [#14](https://github.com/hyperse-io/hps/pull/14) [`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - fix hps-srv-rspack-plugin-postcss import

- [#11](https://github.com/hyperse-io/hps/pull/11) [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: perfect hps cli

- [`52c12ff`](https://github.com/hyperse-io/hps/commit/52c12ff6e7529a06c16f4d9b1231f24fe7368570) Thanks [@tianyingchun](https://github.com/tianyingchun)! - remove node-fetch dependency and enhance logging in Aliyun upload strategy

- [#18](https://github.com/hyperse-io/hps/pull/18) [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update imports in index.ts and remove hps-srv-testing package files

- [`74e4f0c`](https://github.com/hyperse-io/hps/commit/74e4f0c7a9adf750a99706ed04db3c8807484d34) Thanks [@tianyingchun](https://github.com/tianyingchun)! - add overrideExistFile option to AliyunAssetDeployStrategy for file deployment

- [`869a57c`](https://github.com/hyperse-io/hps/commit/869a57c65e81a7f21ab2996fadf168c606747957) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update @hyperse/wizard and related plugins to version 1.0.2; set locale in hps package

- [#39](https://github.com/hyperse-io/hps/pull/39) [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies across multiple packages; enhance type definitions and add new flags for serve plugin

- [#28](https://github.com/hyperse-io/hps/pull/28) [`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add hps-plugin-ts-graphqlsp package with TypeScript support, GraphQL introspection, and code generation capabilities

- [`6259317`](https://github.com/hyperse-io/hps/commit/6259317b8ce718d1d7a608a9bdaa7f105723d39e) Thanks [@tianyingchun](https://github.com/tianyingchun)! - bump wizard

- [`c6d645c`](https://github.com/hyperse-io/hps/commit/c6d645c2eb810204e0894b7954e56b7eb6b0ea79) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update @hyperse/wizard and related plugins to version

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

- [`5c25f06`](https://github.com/hyperse-io/hps/commit/5c25f06066ccc9d7b07f1b6992d01a76ad27c820) Thanks [@tianyingchun](https://github.com/tianyingchun)! - introduce hps-plugin-deploy package for Aliyun deployment

- [`2903b9c`](https://github.com/hyperse-io/hps/commit/2903b9c4ed4d4efa889af250a9687e35fc4f0d6e) Thanks [@tianyingchun](https://github.com/tianyingchun)! - improved deploy aliyun upload

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

## 0.0.2-next.18

### Patch Changes

- [`74e4f0c`](https://github.com/hyperse-io/hps/commit/74e4f0c7a9adf750a99706ed04db3c8807484d34) Thanks [@tianyingchun](https://github.com/tianyingchun)! - add overrideExistFile option to AliyunAssetDeployStrategy for file deployment

## 0.0.2-next.17

### Patch Changes

- [#48](https://github.com/hyperse-io/hps/pull/48) [`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: remove the manually injected reactRefreshRuntime and reactRefreshSetup in rspack.
  chore: bump versions of swc_core
  chore: bump versions of code_inspector

## 0.0.2-next.16

### Patch Changes

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

## 0.0.2-next.15

### Patch Changes

- [#39](https://github.com/hyperse-io/hps/pull/39) [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies across multiple packages; enhance type definitions and add new flags for serve plugin

## 0.0.2-next.14

### Patch Changes

- [#31](https://github.com/hyperse-io/hps/pull/31) [`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: clean up tsconfig.json by removing unused plugin configuration and retaining incremental build option

## 0.0.2-next.13

### Patch Changes

- [`0cb6407`](https://github.com/hyperse-io/hps/commit/0cb640770d6627d73848844b7aa80617801698a3) Thanks [@tianyingchun](https://github.com/tianyingchun)! - remove projectCwd flag, improved `hps update`

## 0.0.2-next.12

### Patch Changes

- [#28](https://github.com/hyperse-io/hps/pull/28) [`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add hps-plugin-ts-graphqlsp package with TypeScript support, GraphQL introspection, and code generation capabilities

## 0.0.2-next.11

### Patch Changes

- [#24](https://github.com/hyperse-io/hps/pull/24) [`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: implement GraphQL mocking capabilities with schema generation, introspection downloading, and middleware integration

## 0.0.2-next.10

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

## 0.0.2-next.9

### Patch Changes

- [#20](https://github.com/hyperse-io/hps/pull/20) [`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package versions and enhance circular dependency detection in rspack

## 0.0.2-next.8

### Patch Changes

- [#18](https://github.com/hyperse-io/hps/pull/18) [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update imports in index.ts and remove hps-srv-testing package files

## 0.0.2-next.7

### Patch Changes

- [#16](https://github.com/hyperse-io/hps/pull/16) [`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-srv-testing package and update related imports across multiple packages

## 0.0.2-next.6

### Patch Changes

- [#14](https://github.com/hyperse-io/hps/pull/14) [`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - fix hps-srv-rspack-plugin-postcss import

## 0.0.2-next.5

### Patch Changes

- [#11](https://github.com/hyperse-io/hps/pull/11) [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: perfect hps cli

## 0.0.2-next.4

### Patch Changes

- [`52c12ff`](https://github.com/hyperse-io/hps/commit/52c12ff6e7529a06c16f4d9b1231f24fe7368570) Thanks [@tianyingchun](https://github.com/tianyingchun)! - remove node-fetch dependency and enhance logging in Aliyun upload strategy

- [`c6d645c`](https://github.com/hyperse-io/hps/commit/c6d645c2eb810204e0894b7954e56b7eb6b0ea79) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update @hyperse/wizard and related plugins to version

## 0.0.2-next.3

### Patch Changes

- [`00ee9d9`](https://github.com/hyperse-io/hps/commit/00ee9d99c3354bb7b8bf6c87dc901bbdf07c7183) Thanks [@tianyingchun](https://github.com/tianyingchun)! - add relativePath option to deploy plugin and update related strategies

## 0.0.2-next.2

### Patch Changes

- [`6259317`](https://github.com/hyperse-io/hps/commit/6259317b8ce718d1d7a608a9bdaa7f105723d39e) Thanks [@tianyingchun](https://github.com/tianyingchun)! - bump wizard

## 0.0.2-next.1

### Patch Changes

- [`869a57c`](https://github.com/hyperse-io/hps/commit/869a57c65e81a7f21ab2996fadf168c606747957) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update @hyperse/wizard and related plugins to version 1.0.2; set locale in hps package

## 0.0.2-next.0

### Patch Changes

- [`5c25f06`](https://github.com/hyperse-io/hps/commit/5c25f06066ccc9d7b07f1b6992d01a76ad27c820) Thanks [@tianyingchun](https://github.com/tianyingchun)! - introduce hps-plugin-deploy package for Aliyun deployment

- [`2903b9c`](https://github.com/hyperse-io/hps/commit/2903b9c4ed4d4efa889af250a9687e35fc4f0d6e) Thanks [@tianyingchun](https://github.com/tianyingchun)! - improved deploy aliyun upload
