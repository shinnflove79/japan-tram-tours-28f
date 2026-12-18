import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

const previewBuild = process.env.CF_PAGES === '1' && process.env.CF_PAGES_BRANCH !== 'main'

// https://vite.dev/config/
export default defineConfig({
  base: '/',
  ...(previewBuild ? { preview: { headers: { 'X-Robots-Tag': 'noindex, follow' } } } : {}),
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },
})
