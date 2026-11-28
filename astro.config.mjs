// @ts-check
import { defineConfig } from 'astro/config'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  site: 'https://avantgardechan.com',
  // Tailscale Serve 経由で、tailnet 内の端末から開発サーバーを開けるようにする
  server: { port: 5175, allowedHosts: ['.ts.net'] },
  devToolbar: { enabled: false },
  redirects: { '/about': '/' },
  vite: {
    plugins: [tailwindcss()],
  },
})
