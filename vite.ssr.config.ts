import { defineConfig } from 'vite';

export default defineConfig({
  publicDir: false,
  build: {
    ssr: 'src/render/pages.ts',
    outDir: 'dist-ssr',
    emptyOutDir: true,
    sourcemap: false,
  },
});
