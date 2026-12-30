import { defineConfig } from 'vite';

// The site lives in a sub-folder of GitHub Pages (docs/ is copied to the gh-pages branch), so every URL has to be relative.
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
