import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Serve the existing video folder at the site root. Vite copies the assets
  // into dist during a production build, without duplicating them in the repo.
  publicDir: 'Ardentax Tutorials',
})
