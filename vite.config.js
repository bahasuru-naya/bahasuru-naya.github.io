import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/',
  plugins: [react()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/react/') || id.includes('node_modules/react-dom/') || id.includes('node_modules/scheduler/')) {
            return 'vendor-react'
          }
          if (id.includes('node_modules/gsap/') || id.includes('node_modules/lenis/')) {
            return 'vendor-motion'
          }
          if (id.includes('node_modules/three/build/three.core')) {
            return 'vendor-three-core'
          }
          if (id.includes('node_modules/three/')) {
            return 'vendor-three'
          }
        },
      },
    },
  },
})
