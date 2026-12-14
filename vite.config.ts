import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Devtools only run with the dev server.
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
  build: {
    // Images are already optimised WebP; keep small ones as separate cacheable files.
    assetsInlineLimit: 2048,
  },
})
