# @hyperse/hps-srv-mock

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

- [`df79ae8`](https://github.com/hyperse-io/hps/commit/df79ae8e57a6f5fd2fc173bc93883491534e2903) Thanks [@tianyingchun](https://github.com/tianyingchun)! - test: run the suite directly against TypeScript sources

  The `http-mock-serve` suite loads mock bundles through Node's native
  `import()`, which bypasses Vite's resolver and resolved the package entry
  `index.js` -> `./dist/index.js`. The CI test job only installs dependencies
  and never builds, so the suite failed on a clean checkout with
  `Cannot find module '.../hps-srv-mock/dist/index.js'`.

  The Vitest config now selects the `source` export condition (both for Node
  and for Vite's SSR resolver) and registers `@hyperse/ts-node` in the worker,
  so the suites resolve `src/index.ts` and pass without a prior build.

## 1.0.5

### Patch Changes

- [#81](https://github.com/hyperse-io/hps/pull/81) [`c73f153`](https://github.com/hyperse-io/hps/commit/c73f153174484ad2c90e81bd24dafa022843a411) Thanks [@marklai1998](https://github.com/marklai1998)! - Replace the unmaintained `express-mung` with `express-response-middleware`.

  `createJsonResTransformer` now uses `jsonMiddleware` from `express-response-middleware`
  and keeps the previous behaviour of skipping error responses (`statusCode >= 400`).
  `@types/express-mung` is no longer needed since the new package ships its own types.

## 1.0.4

### Patch Changes

- [`9937eb6`](https://github.com/hyperse-io/hps/commit/9937eb62e2d57a1243e347d09a659f6f4c6df901) Thanks [@tianyingchun](https://github.com/tianyingchun)! - Replace `@flatjs/forge` with a self-contained rollup watcher so the mock
  transform no longer pulls in the broken `dts-bundle-generator` chain.

  `@flatjs/forge` is a static barrel that re-exports every plugin it ships, so
  merely importing it evaluates `@flatjs/forge-plugin-dts` and therefore
  `dts-bundle-generator` at module load time. `dts-bundle-generator` resolves
  `typescript` through the range `>=5.0.2`, which now hoists a nested
  `typescript@7`. TypeScript 7 exposes `lib/version.cjs` as its main entry, so
  `ts.sys` is `undefined` and `dts-bundle-generator` throws while the module is
  still being evaluated:

  ```
  TypeError: Cannot read properties of undefined (reading 'getCurrentDirectory')
    at Object.<anonymous> node_modules/dts-bundle-generator/dist/helpers/check-diagnostics-errors.js:8:33
  ```

  Because the failure happened during module evaluation, it crashed every process
  that transitively imported `@hyperse/hps-srv-mock` — including the entire
  `@hyperse/hps-srv-rspack` test suite, which died before vitest could even
  collect test files. The mock transform never used dts, babel, terser, the
  cleaner or multi-input (all were disabled via `dts: false`,
  `babelOptions: false`, `terserOptions: false`, `cleanDistFolder: false`), so
  none of that code was ever needed.

  `packages/hps-srv-mock/src/esm-task/rollup-watcher.ts` now builds the rollup
  watcher directly, reusing the same external-module rules and the same
  `preserveSymlinks: true` behaviour. `compilerOptions.paths` aliases such as
  `@/utils` and the `@hyperse/hps-srv-mock` self-reference are resolved with
  `get-tsconfig`'s `createPathsMatcher` instead of `@flatjs/forge-plugin-ts-paths`,
  which removes the last dependency on the TypeScript compiler API.

  The former forge config also set
  `pluginConfigs.nodeResolveOptions.extensions` to
  `['.js', '.ts', '.mjs', '.cjs', '.mts', '.cts', '.json']`, which is what let
  `@rollup/plugin-node-resolve` remap a relative `./foo.js` specifier onto the
  `.ts` file actually on disk. The mock definitions (and the package sources) are
  authored for `moduleResolution: nodenext`, so relative imports carry an explicit
  `.js` extension while the files are `.ts`. This watcher intentionally avoids
  `@rollup/plugin-node-resolve`, so the equivalent behaviour is now implemented in
  `tsConfigPathsPlugin`: relative specifiers are resolved against the importer's
  directory, trying the literal path first, then `.js`/`.jsx`/`.mjs`/`.cjs`
  stripped to `.ts`/`.tsx`/`.mts`/`.cts`, then the extensionless and
  `index.*` forms. Without this, `yarn serve` aborted with:

  ```
  RollupError: Could not resolve "./get-str.js" from "src/utils/index.ts"
  ```

  `tests/rollup-watcher.spec.ts` covers both the resolver contract and the real
  bundle traversal of the `@/utils` -> `./get-str.js` -> `get-str.ts` chain.

  This drops all 11 `@flatjs/*` packages plus `dts-bundle-generator` from the
  dependency tree. Two plugins that forge used to inject are now declared and
  wired explicitly, because dropping them silently changed output:

  - `@rollup/plugin-commonjs` — mock definition files may be authored as
    CommonJS (`module.exports = ...` or `exports.foo = ...`). Without the
    conversion step they were emitted verbatim into `.mjs` files, so importing
    them threw `ReferenceError: exports is not defined in ES module scope` at
    startup.
  - `rollup` is now a direct dependency, since it was previously only reachable
    transitively through forge.

  The transform output directory is also anchored to `projectCwd` rather than
  left relative. `createRollupOutputDir` used to join `projectCwd` for us;
  passing a relative `distFolder` straight to rollup's `output.dir` made rollup
  resolve it against `process.cwd()`, so the bundles landed outside the `.cache`
  root that `getMockCacheDir` cleans and reads. The two only coincided when the
  process happened to run with `cwd === projectCwd`. `createWatcherOptions` now
  builds the path from `getMockCacheDir` so the writer and the reader cannot
  drift apart.

## 1.0.3

### Patch Changes

- [`c27ae8a`](https://github.com/hyperse-io/hps/commit/c27ae8af72bd48a9b5f99b0fb884aa64bae2afd0) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update peerDependencies for graphql to version >=16.13.2 and adjust .ncurc.json dependencies

## 1.0.2

### Patch Changes

- [`b1e1eb6`](https://github.com/hyperse-io/hps/commit/b1e1eb6f2c5349549d1de271322a2321efaa057b) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update dependencies and Yarn configuration to improve project stability and performance

- Updated dependencies [[`b1e1eb6`](https://github.com/hyperse-io/hps/commit/b1e1eb6f2c5349549d1de271322a2321efaa057b)]:
  - @hyperse/hps-srv-common@1.0.1

## 1.0.1

### Patch Changes

- [#76](https://github.com/hyperse-io/hps/pull/76) [`3fb1bd9`](https://github.com/hyperse-io/hps/commit/3fb1bd9c6bb4cdca401fbeab26cb2f7173aad207) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - feat: enhance CORS support in attachMockMiddlewares by allowing custom options and updating type definitions

## 1.0.0

### Major Changes

- [#74](https://github.com/hyperse-io/hps/pull/74) [`1c548de`](https://github.com/hyperse-io/hps/commit/1c548de35d2427dd23cdaa3187531034f2bd60cb) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - feat: hps v1.0.0 released

### Patch Changes

- Updated dependencies [[`1c548de`](https://github.com/hyperse-io/hps/commit/1c548de35d2427dd23cdaa3187531034f2bd60cb)]:
  - @hyperse/hps-srv-common@1.0.0

## 0.1.3

### Patch Changes

- [#69](https://github.com/hyperse-io/hps/pull/69) [`daa19e5`](https://github.com/hyperse-io/hps/commit/daa19e52fb57cae6377078b157704d1ea2b40f71) Thanks [@ShunquanWang](https://github.com/ShunquanWang)! - chore: remove baseUrl configuration from tsconfig files across multiple packages for consistency

- [`e34788a`](https://github.com/hyperse-io/hps/commit/e34788a4611e533bbed038298a4396744eb20393) Thanks [@tianyingchun](https://github.com/tianyingchun)! - update externals configuration to include @hyperse-hub in multiple packages

- Updated dependencies [[`daa19e5`](https://github.com/hyperse-io/hps/commit/daa19e52fb57cae6377078b157704d1ea2b40f71)]:
  - @hyperse/hps-srv-common@0.1.3

## 0.1.2

### Patch Changes

- [#65](https://github.com/hyperse-io/hps/pull/65) [`80ea496`](https://github.com/hyperse-io/hps/commit/80ea4963a70a5a08d71ccea822bf6544432f21e8) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies and versions across multiple packages, including @commitlint, framer-motion, and various @hyperse packages

- Updated dependencies [[`80ea496`](https://github.com/hyperse-io/hps/commit/80ea4963a70a5a08d71ccea822bf6544432f21e8)]:
  - @hyperse/hps-srv-common@0.1.2

## 0.1.1

### Patch Changes

- [#60](https://github.com/hyperse-io/hps/pull/60) [`b04fb81`](https://github.com/hyperse-io/hps/commit/b04fb8155be7e901bd726d4a2862fd631a66fddc) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: update favicon and logo assets for improved branding and user experience

- Updated dependencies [[`b7fe871`](https://github.com/hyperse-io/hps/commit/b7fe871bef1878a48bed49f5b5119713d382bd98)]:
  - @hyperse/hps-srv-common@0.1.1

## 0.1.0

### Minor Changes

- [#55](https://github.com/hyperse-io/hps/pull/55) [`c193821`](https://github.com/hyperse-io/hps/commit/c193821ffde8f7520ec55de5f1d2536ca0c35658) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add mode configuration for evolve build command and enhance CLI tests

- [#57](https://github.com/hyperse-io/hps/pull/57) [`f64a7c7`](https://github.com/hyperse-io/hps/commit/f64a7c7a3a56702a3f8ddc17d4bed3e65a26023b) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - Release the official version

### Patch Changes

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

- [#26](https://github.com/hyperse-io/hps/pull/26) [`9d25efd`](https://github.com/hyperse-io/hps/commit/9d25efd21828ffbb75d3be9add9afec68659faee) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: introduce strategy violative operations for GraphQL mocking and remove obsolete skip mock fields functionality

- [#11](https://github.com/hyperse-io/hps/pull/11) [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: perfect hps cli

- [#18](https://github.com/hyperse-io/hps/pull/18) [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update imports in index.ts and remove hps-srv-testing package files

- [#39](https://github.com/hyperse-io/hps/pull/39) [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies across multiple packages; enhance type definitions and add new flags for serve plugin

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

- [#34](https://github.com/hyperse-io/hps/pull/34) [`b004a21`](https://github.com/hyperse-io/hps/commit/b004a21cf05118e0023a0701edbf1741fcbcfde0) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update generateDTS function to accept schemaItem and improve operation name generation

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

- Updated dependencies [[`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450), [`c193821`](https://github.com/hyperse-io/hps/commit/c193821ffde8f7520ec55de5f1d2536ca0c35658), [`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24), [`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67), [`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d), [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40), [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7), [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142), [`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585), [`6dce79e`](https://github.com/hyperse-io/hps/commit/6dce79eff1d14913194ac39f13d3039559144f39), [`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d), [`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3), [`f64a7c7`](https://github.com/hyperse-io/hps/commit/f64a7c7a3a56702a3f8ddc17d4bed3e65a26023b), [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735)]:
  - @hyperse/hps-srv-common@0.1.0

## 0.0.2-next.15

### Patch Changes

- [#48](https://github.com/hyperse-io/hps/pull/48) [`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: remove the manually injected reactRefreshRuntime and reactRefreshSetup in rspack.
  chore: bump versions of swc_core
  chore: bump versions of code_inspector
- Updated dependencies [[`fee8db6`](https://github.com/hyperse-io/hps/commit/fee8db6d791a8999688082d7c5008c2bb78f29f3)]:
  - @hyperse/hps-srv-common@0.0.2-next.12

## 0.0.2-next.14

### Patch Changes

- [#40](https://github.com/hyperse-io/hps/pull/40) [`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-plugin-load-config package and update related dependencies; enhance type definitions across multiple packages

- Updated dependencies [[`127ea64`](https://github.com/hyperse-io/hps/commit/127ea644045174924a1a9d68fdd934166ca21735)]:
  - @hyperse/hps-srv-common@0.0.2-next.11

## 0.0.2-next.13

### Patch Changes

- [#39](https://github.com/hyperse-io/hps/pull/39) [`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package dependencies across multiple packages; enhance type definitions and add new flags for serve plugin

- Updated dependencies [[`6565548`](https://github.com/hyperse-io/hps/commit/6565548923570188524ae1edbf21dd1ff0d67142)]:
  - @hyperse/hps-srv-common@0.0.2-next.10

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

## 0.0.2-next.11

### Patch Changes

- [#34](https://github.com/hyperse-io/hps/pull/34) [`b004a21`](https://github.com/hyperse-io/hps/commit/b004a21cf05118e0023a0701edbf1741fcbcfde0) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update generateDTS function to accept schemaItem and improve operation name generation

## 0.0.2-next.10

### Patch Changes

- [#31](https://github.com/hyperse-io/hps/pull/31) [`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: clean up tsconfig.json by removing unused plugin configuration and retaining incremental build option

- Updated dependencies [[`b5cd647`](https://github.com/hyperse-io/hps/commit/b5cd6471f97177edd47bbb9fcc525c69883b9b8d)]:
  - @hyperse/hps-srv-common@0.0.2-next.9

## 0.0.2-next.9

### Patch Changes

- [#28](https://github.com/hyperse-io/hps/pull/28) [`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: add hps-plugin-ts-graphqlsp package with TypeScript support, GraphQL introspection, and code generation capabilities

- Updated dependencies [[`0328b89`](https://github.com/hyperse-io/hps/commit/0328b899cb47aaf51908d7e4ceb83d660088c585)]:
  - @hyperse/hps-srv-common@0.0.2-next.8

## 0.0.2-next.8

### Patch Changes

- [#26](https://github.com/hyperse-io/hps/pull/26) [`9d25efd`](https://github.com/hyperse-io/hps/commit/9d25efd21828ffbb75d3be9add9afec68659faee) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: introduce strategy violative operations for GraphQL mocking and remove obsolete skip mock fields functionality

## 0.0.2-next.7

### Patch Changes

- [#24](https://github.com/hyperse-io/hps/pull/24) [`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: implement GraphQL mocking capabilities with schema generation, introspection downloading, and middleware integration

- Updated dependencies [[`0a19922`](https://github.com/hyperse-io/hps/commit/0a199222465e3cefc9fc9450e9117a234e7f8b24)]:
  - @hyperse/hps-srv-common@0.0.2-next.7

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
  - @hyperse/hps-srv-common@0.0.2-next.6

## 0.0.2-next.5

### Patch Changes

- [#20](https://github.com/hyperse-io/hps/pull/20) [`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - chore: update package versions and enhance circular dependency detection in rspack

- Updated dependencies [[`6a9cae8`](https://github.com/hyperse-io/hps/commit/6a9cae817150b0d2f123da6dcf04f8b310935450)]:
  - @hyperse/hps-srv-common@0.0.2-next.5

## 0.0.2-next.4

### Patch Changes

- [#18](https://github.com/hyperse-io/hps/pull/18) [`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: update imports in index.ts and remove hps-srv-testing package files

- Updated dependencies [[`0c62d0e`](https://github.com/hyperse-io/hps/commit/0c62d0ebe7bf8f860e9863556121a20c478788f7)]:
  - @hyperse/hps-srv-common@0.0.2-next.4

## 0.0.2-next.3

### Patch Changes

- [#16](https://github.com/hyperse-io/hps/pull/16) [`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - refactor: remove hps-srv-testing package and update related imports across multiple packages

- Updated dependencies [[`ef4a455`](https://github.com/hyperse-io/hps/commit/ef4a455099c954727da0f6aebcc8e495ef41fc67)]:
  - @hyperse/hps-srv-common@0.0.2-next.3

## 0.0.2-next.2

### Patch Changes

- [#14](https://github.com/hyperse-io/hps/pull/14) [`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - fix hps-srv-rspack-plugin-postcss import

- Updated dependencies [[`e4e364e`](https://github.com/hyperse-io/hps/commit/e4e364e5b142da028a8cd81fee0bce019906017d)]:
  - @hyperse/hps-srv-common@0.0.2-next.2

## 0.0.2-next.1

### Patch Changes

- [#11](https://github.com/hyperse-io/hps/pull/11) [`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40) Thanks [@tclxshunquan-wang](https://github.com/tclxshunquan-wang)! - feat: perfect hps cli

- Updated dependencies [[`7ed8413`](https://github.com/hyperse-io/hps/commit/7ed8413bdd1197749e34df32b72b4c242be00a40)]:
  - @hyperse/hps-srv-common@0.0.2-next.1
