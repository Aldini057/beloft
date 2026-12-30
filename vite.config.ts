import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      injectRegister: false,
      includeAssets: ['icons/icon.svg', 'icons/apple-touch-icon.png', 'sw-push.js'],
      manifest: {
        name: 'Beloft — Estudios de Uñas, Pestañas y Cejas',
        short_name: 'Beloft',
        description:
          'Agenda citas al instante y administra tu estudio de uñas, pestañas, cejas y manicure.',
        theme_color: '#FDFBFA',
        background_color: '#FDFBFA',
        display: 'standalone',
        orientation: 'portrait',
        scope: '/',
        start_url: '/',
        lang: 'es-MX',
        icons: [
          {
            src: '/icons/icon-192.png',
            sizes: '192x192',
            type: 'image/png',
            purpose: 'any'
          },
          {
            src: '/icons/icon-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          },
          {
            src: '/icons/icon.svg',
            sizes: 'any',
            type: 'image/svg+xml'
          }
        ]
      },
      workbox: {
        skipWaiting: true,
        clientsClaim: true,
        cleanupOutdatedCaches: true,
        importScripts: ['/sw-push.js'],
        globPatterns: ['**/*.{ico,png,svg,woff2}'],
        navigateFallback: null,
        runtimeCaching: [
          {
            urlPattern: /^\/api\/public\/shops/i,
            handler: 'NetworkFirst',
            options: {
              cacheName: 'beloft-public-shops',
              networkTimeoutSeconds: 4,
              expiration: {
                maxEntries: 20,
                maxAgeSeconds: 60 * 60
              }
            }
          }
        ]
      }
    })
  ],
  build: {
    outDir: 'dist/public',
    emptyOutDir: true
  },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://127.0.0.1:8787',
      '/q': 'http://127.0.0.1:8787'
    }
  }
});
