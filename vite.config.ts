import path from 'path';
import type { Plugin } from 'vite';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

/** Dev server serves index.dev.html so production index.html is not overwritten. */
function useDevHtml(): Plugin {
  return {
    name: 'use-dev-html',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use((req, _res, next) => {
        const url = req.url?.split('?')[0];
        if (url === '/' || url === '/index.html') {
          req.url = '/index.dev.html';
        }
        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), useDevHtml()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    // Keep index.html as the Apache production entry; build from index.dev.html
    rollupOptions: {
      input: path.resolve(__dirname, 'index.dev.html'),
    },
  },
});
