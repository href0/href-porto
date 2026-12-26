import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const workerProxyTarget = process.env.VITE_API_PROXY_TARGET ?? 'http://localhost:8787'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: workerProxyTarget,
        changeOrigin: true,
      },
    },
  },
})
