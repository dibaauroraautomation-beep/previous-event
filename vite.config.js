import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const apiPort = process.env.API_PORT || '3002'
const webPort = Number(process.env.WEB_PORT || 3008)

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: webPort,
    allowedHosts: ['brooklike-kaila-genuinely.ngrok-free.dev'],
    proxy: {
      '/api': {
        target: `http://127.0.0.1:${apiPort}`,
        changeOrigin: true
      },
      '/webhook': {
        target: 'http://127.0.0.1:5678',
        changeOrigin: true
      },
      '/admin': {
        target: `http://127.0.0.1:${apiPort}`,
        changeOrigin: true
      }
    }
  }
})
