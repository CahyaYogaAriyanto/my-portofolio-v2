import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import devHtmlCache from './config/devHtmlCache.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), devHtmlCache],
})
