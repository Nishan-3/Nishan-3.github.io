import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
  build: {
    rolldownOptions: {
      // Two static pages, so GitHub Pages serves /pricelens/ without a router.
      input: { main: 'index.html', pricelens: 'pricelens/index.html' },
    },
  },
})
