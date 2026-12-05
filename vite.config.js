import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base so the build works on GitHub Pages (/sk-ght/) and on any custom domain.
export default defineConfig({
  plugins: [react()],
  base: './',
})
