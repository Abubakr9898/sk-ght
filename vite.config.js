import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// The live site is at /sk-ght/ on GitHub Pages. For the shop's own domain, build with BASE_PATH=/ and SITE_ORIGIN=https://the-domain.
export default defineConfig(({ command, isPreview }) => ({
  plugins: [react()],
  base: command === 'serve' && !isPreview ? '/' : process.env.BASE_PATH || '/sk-ght/',
}))
