import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/shelf-it-up/',
  build: {
    outDir: 'docs',
  },
  plugins: [react()],
})
