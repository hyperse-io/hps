import { configDefaults, defineConfig } from 'vitest/config';

/**
 * The suites load mock bundles through Node's native `import()` (see
 * `src/esm-task/action-cache-manager.ts` and `@hyperse/config-loader`), which
 * bypasses Vite's resolver. Both hops would otherwise resolve the package
 * entry (`index.js` -> `./dist/index.js`), and the CI test job never builds.
 *
 * - `--conditions=source` selects the `source` export condition that every
 *   workspace package declares, resolving `@hyperse/*` to `src/index.ts`.
 * - `--import=@hyperse/ts-node/register` teaches Node to load those `.ts`
 *   files and their `./foo.js` specifiers.
 */
const NODE_ARGS = ['--conditions=source', '--import=@hyperse/ts-node/register'];

export default defineConfig({
  plugins: [],
  resolve: {
    tsconfigPaths: true,
    conditions: ['source'],
  },
  ssr: {
    // Vite resolves the dynamic `import()` inside `src/esm-task` itself, and its
    // SSR resolver keeps its own condition list. Without `source` it picks the
    // `import` condition and lands on the un-built `dist/index.js`.
    resolve: {
      conditions: ['source'],
    },
  },
  test: {
    globals: true,
    testTimeout: 5000 * 10000,
    // The serve pipeline suites bind real sockets and download schemas inside
    // `beforeAll`; give hooks a bounded timeout so a failure surfaces instead of
    // hanging the worker indefinitely.
    hookTimeout: 5000 * 10000,
    // Integration suites hold listening sockets, so never run files in parallel
    // within a single run.
    fileParallelism: false,
    execArgv: NODE_ARGS,
    exclude: [...configDefaults.exclude],
    include: ['**/?(*.){test,spec}.?(c|m)[jt]s?(x)'],
  },
});
