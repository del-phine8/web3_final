import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
  base: './',
   plugins: [
    tailwindcss()
  ],

  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },

  build: {
    rolldownOptions: {
      input: {
        accueil: 'index.html',
        jeu: 'jeu.html',
        contact: 'contact.html',
      },
    },
  },
})
