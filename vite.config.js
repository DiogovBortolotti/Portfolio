import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// `base: './'` makes the built assets use relative paths so the site works
// under any Vercel subpath (e.g. /Portfolio/ when mounted under a project
// name) without breaking the GitHub API URLs.
export default defineConfig({
  base: './',
  plugins: [react()],
})
