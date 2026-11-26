import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'node:path';

export default defineConfig({
  plugins: [react()],
  server: { port: 5174 },
  // allow temporary public preview tunnels (Cloudflare quick tunnels)
  preview: { port: 4173, allowedHosts: ['.trycloudflare.com'] },
  build: {
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, 'index.html'),
        work: resolve(import.meta.dirname, 'work.html'),
        privacy: resolve(import.meta.dirname, 'privacy.html'),
        cookies: resolve(import.meta.dirname, 'cookies.html'),
        notfound: resolve(import.meta.dirname, '404.html'),
      },
    },
  },
});
