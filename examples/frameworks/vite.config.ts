import { resolve } from 'node:path';
import { defineConfig } from 'vite';

// Three pages, one for each framework, built side by side.
export default defineConfig({
  define: {
    __VUE_OPTIONS_API__: 'true',
    __VUE_PROD_DEVTOOLS__: 'false',
    __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: 'false',
  },
  build: {
    rolldownOptions: {
      input: {
        react: resolve(import.meta.dirname, 'react.html'),
        vue: resolve(import.meta.dirname, 'vue.html'),
        angular: resolve(import.meta.dirname, 'angular.html'),
      },
    },
  },
});
