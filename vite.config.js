
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: '/web3_final/',

  plugins: [
    tailwindcss()
  ],

  devtools: {
    apply: 'serve',
  },

  build: {
    outDir: 'docs',

    rolldownOptions: {
      input: {
        accueil: 'index.html',
        jeu: 'jeu.html',
        contact: 'contact.html',
      },
    },
  },
})

