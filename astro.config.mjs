// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://avantgardechan.com',
  server: { port: 5175 },
  devToolbar: { enabled: false },
  redirects: { '/about': '/' },
  vite: {
    plugins: [tailwindcss()],
  },
})
