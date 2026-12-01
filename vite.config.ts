import path from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages menyajikan repo ini di https://aditaufiq.github.io/Portofolio/
export default defineConfig({
  base: '/Portofolio/',
  plugins: [react(), tailwindcss()],
  build: {
    // three.js (chunk galeri 3D) memang besar dan sudah di-lazy-load
    chunkSizeWarningLimit: 1000,
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
