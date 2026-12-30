import { defineConfig } from 'vite';

// The site is served by GitHub Pages from /docs, so every URL has to be relative.
export default defineConfig({
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    target: 'es2022',
    assetsInlineLimit: 0,
    chunkSizeWarningLimit: 1500,
  },
});
