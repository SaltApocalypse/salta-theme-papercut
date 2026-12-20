import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  root: 'gallery',
  base: './',
  plugins: [tailwindcss()],
  server: { host: '127.0.0.1', port: 5177, strictPort: true },
  build: { outDir: '../gallery-dist', emptyOutDir: true },
})
