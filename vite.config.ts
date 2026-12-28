import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id: string) {
          if (id.includes('node_modules/three')) return 'three-vendor'
          if (id.includes('node_modules/gsap') || id.includes('node_modules/motion')) {
            return 'motion-vendor'
          }
          if (id.includes('node_modules/react-router')) return 'router-vendor'
          return undefined
        },
      },
    },
  },
})
