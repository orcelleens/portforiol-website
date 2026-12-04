import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  server: {
    host: '0.0.0.0',
    port: 4500,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 4500,
    allowedHosts: true,
  },
  build: {
    outDir: 'dist',
    assetsInlineLimit: 0,
  },
});
