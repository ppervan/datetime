import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { staticPages } from './static-pages'

/** Where the app is published. The path part must match the GitHub repository name. */
const SITE = 'https://petra.pervan.org/datetime/'

export default defineConfig({
  base: new URL(SITE).pathname,
  plugins: [react(), staticPages(SITE)],
})
