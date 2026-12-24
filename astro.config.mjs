import sitemap from '@astrojs/sitemap'
import react from '@astrojs/react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'

export default defineConfig({
  site: 'https://kerimdesign.ru',
  integrations: [sitemap(), react()],
  vite: {
    plugins: [tailwindcss()],
  },
  build: {
    format: 'directory',
  },
})
