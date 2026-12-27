import { defineConfig } from 'vite';
import { menu } from '../backend/data/menu.js';

export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: process.env.VITE_STATIC_PREVIEW === 'true' ? [{
    name: 'static-menu',
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'menu.json',
        source: JSON.stringify(menu),
      });
    },
  }] : [],
  server: {
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
});
