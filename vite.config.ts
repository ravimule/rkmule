import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// A relative base keeps the built site portable to either a user or project GitHub Pages URL.
export default defineConfig({
  root: 'app',
  base: './',
  publicDir: '../public',
  build: { outDir: '../dist', emptyOutDir: true },
  plugins: [react()],
})
