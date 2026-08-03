// FILE: frontend/vite.config.js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  server: {
    port: 5173,
    open: true,
    host: true,
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      // 👈 ADD THIS to handle react-is
      external: ['react-is'],
    },
  },
  optimizeDeps: {
    include: ['react-is'],
  },
})