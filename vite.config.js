import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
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
    // Force using Rollup instead of Rolldown
    rollupOptions: {
      external: ['@rolldown/binding-win32-x64-msvc'],
    },
  },
  // Ensure esbuild is used
  optimizeDeps: {
    esbuildOptions: {
      target: 'es2020',
    },
  },
})
