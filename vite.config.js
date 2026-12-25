import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  build: {
    rollupOptions: {
      input: Object.fromEntries(['index', 'product', 'pricing', 'contact'].map(n => [n, resolve(import.meta.dirname, `${n}.html`)]))
    }
  }
});
