import { readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig } from 'vite';

/** Every package of this repository by name to its sources, so that tests and the dev server need no build. */
export const sourceAliases = Object.fromEntries(
  readdirSync(resolve(import.meta.dirname, 'packages')).map((name) => [
    `@tachyon-charts/${name}`,
    resolve(import.meta.dirname, 'packages', name, 'src', 'index.ts'),
  ]),
);

// The compile-time flags of the Vue example: the options API on, the tools of production builds off.
export const vueFlags = {
  __VUE_OPTIONS_API__: 'true',
  __VUE_PROD_DEVTOOLS__: 'false',
  __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
};

// The dev server of the examples and the browser tests: serves them from the sources, without a build.
export default defineConfig({
  resolve: { alias: sourceAliases },
  logLevel: 'warn',
  define: vueFlags,
  // Cross-origin isolation, so that pages have SharedArrayBuffer for data that workers read.
  server: { headers: { 'Cross-Origin-Opener-Policy': 'same-origin', 'Cross-Origin-Embedder-Policy': 'require-corp' } },
});
