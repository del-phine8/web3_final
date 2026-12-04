import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  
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
