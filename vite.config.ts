import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig(({ mode }) => ({
  base: './',
  plugins: [
    react(),
    tailwindcss(),
    ...(mode === 'desktop' ? [] : [VitePWA({
      injectRegister: false,
      registerType: 'autoUpdate',
      workbox: {
        cacheId: 'mathphys-lab',
        clientsClaim: true,
        skipWaiting: true,
        globPatterns: ['**/*.{html,js,css,woff,woff2,ttf,png,svg,webmanifest}'],
        cleanupOutdatedCaches: true,
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
      },
      manifest: {
        name: 'MathPhys Lab 数学物理方法学习实验室',
        short_name: 'MathPhys Lab',
        description: '离线学习数学物理方法的交互式中文教材',
        id: './',
        start_url: './',
        scope: './',
        lang: 'zh-CN',
        display: 'standalone',
        background_color: '#f7f7f3',
        theme_color: '#f7f7f3',
        icons: [
          { src: 'icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        ],
      },
    })]),
  ],
  build: {
    outDir: mode === 'desktop' ? 'dist-desktop' : 'dist',
    chunkSizeWarningLimit: 1200,
  },
}))
