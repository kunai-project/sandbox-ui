import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueJsx from '@vitejs/plugin-vue-jsx'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  build: {
    outDir: process.env.OUTPUT_DIR || 'dist',
    emptyOutDir: true,
  },
  plugins: [
    vue({
      template: {
        compilerOptions: {
          // Vitrine web components (vt-upload, ...)
          isCustomElement: (tag) => tag.startsWith('vt-'),
        },
      },
    }),
    vueJsx(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:8000', // URL of Rust backend
        changeOrigin: true,
        secure: false,
      },
    },
  },
})
