---
'@hyperse/hps-srv-mock': patch
---

test: run the suite directly against TypeScript sources

The `http-mock-serve` suite loads mock bundles through Node's native
`import()`, which bypasses Vite's resolver and resolved the package entry
`index.js` -> `./dist/index.js`. The CI test job only installs dependencies
and never builds, so the suite failed on a clean checkout with
`Cannot find module '.../hps-srv-mock/dist/index.js'`.

The Vitest config now selects the `source` export condition (both for Node
and for Vite's SSR resolver) and registers `@hyperse/ts-node` in the worker,
so the suites resolve `src/index.ts` and pass without a prior build.
