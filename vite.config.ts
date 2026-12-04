import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Si el sitio se sirve en felifialayre.github.io -> base '/'.
// Si se sirve en felifialayre.github.io/portfolio -> base '/portfolio/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
