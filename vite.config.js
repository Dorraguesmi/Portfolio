import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // '/' is correct if this deploys to a user/org site (a repo literally
  // named yourusername.github.io, served at the domain root). If instead
  // this deploys as a *project* page (any other repo name, served at
  // yourusername.github.io/repo-name/), change this to '/repo-name/' —
  // otherwise the built CSS/JS asset links will 404.
  base: '/',
})
