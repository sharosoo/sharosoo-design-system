import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  root: 'gallery',
  // GitHub Pages serves the gallery under the repository's name.
  base: './',
  plugins: [react()],
  build: { outDir: '../dist', emptyOutDir: true },
});
