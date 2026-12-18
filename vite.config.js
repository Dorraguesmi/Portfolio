import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Served as a GitHub project page at dorraguesmi.github.io/Portfolio/, so
  // this must match the repo name exactly (case included). Use '/' if the site
  // ever moves to a domain root.
  base: '/Portfolio/',
})
