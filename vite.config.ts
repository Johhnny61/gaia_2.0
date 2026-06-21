import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { contentPlugin } from './vite-plugin-content'

export default defineConfig({
  plugins: [react(), tailwindcss(), contentPlugin()],
  server: {
    proxy: {
      // Прокси к Telegram API — обходит CORS, сервер не нужен
      '/telegram': {
        target: 'https://api.telegram.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/telegram/, ''),
      },
    },
  },
})
