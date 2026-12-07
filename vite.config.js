import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Ruta relativa: funciona en GitHub Pages con cualquier nombre de repositorio.
export default defineConfig({
  plugins: [react()],
  base: './',
})
