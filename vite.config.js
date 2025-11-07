// vite.config.js
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      devOptions: { enabled: true }, // habilita PWA en localhost
      registerType: "autoUpdate",
      injectRegister: "auto", // el plugin registra el SW, NO registres a mano
      includeAssets: [
        // --- WEB (favicon / icons) ---
        "web/favicon-16x16.png",
        "web/favicon-32x32.png",
        "web/favicon-48x48.png",
        "web/icon-72x72.png",
        "web/icon-96x96.png",
        "web/icon-128x128.png",
        "web/icon-144x144.png",
        "web/icon-152x152.png",
        "web/icon-192x192.png",
        "web/icon-256x256.png",
        "web/icon-384x384.png",
        "web/android-chrome-192x192.png",
        "web/android-chrome-512x512.png",
        "web/apple-touch-icon.png",

        // --- iOS ---
        "ios/Icon-App-20x20@1x.png",
        "ios/Icon-App-20x20@2x.png",
        "ios/Icon-App-20x20@3x.png",
        "ios/Icon-App-29x29@1x.png",
        "ios/Icon-App-29x29@2x.png",
        "ios/Icon-App-29x29@3x.png",
        "ios/Icon-App-40x40@1x.png",
        "ios/Icon-App-40x40@2x.png",
        "ios/Icon-App-60x60@2x.png",
        "ios/Icon-App-60x60@3x.png",
        "ios/Icon-App-76x76@1x.png",
        "ios/Icon-App-76x76@2x.png",
        "ios/Icon-App-83.5x83.5@2x.png",
        "ios/Icon-App-1024x1024@1x.png",

        // --- ANDROID (launcher mipmap) ---
        "android/mipmap-ldpi/ic_launcher.png",
        "android/mipmap-mdpi/ic_launcher.png",
        "android/mipmap-hdpi/ic_launcher.png",
        "android/mipmap-xhdpi/ic_launcher.png",
        "android/mipmap-xxhdpi/ic_launcher.png",
        "android/mipmap-xxxhdpi/ic_launcher.png",

        // Legacy (por si los usas en algún lado)
        "icons/icon-192.png",
        "icons/icon-512.png",
      ],

      manifest: {
        id: "/",
        name: "Bazar Online",
        short_name: "Bazar",
        description: "Catálogo, búsqueda y compras del Bazar Online.",
        start_url: "/",
        scope: "/",
        display: "standalone",
        orientation: "portrait",
        background_color: "#ffffff",
        theme_color: "#6f42c1", // morado del navbar

        icons: [
          {
            src: "/web/android-chrome-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/web/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
          { src: "/web/icon-192x192.png", sizes: "192x192", type: "image/png" },
          { src: "/web/icon-384x384.png", sizes: "384x384", type: "image/png" },
          { src: "/web/icon-512x512.png", sizes: "512x512", type: "image/png" },
          // Si tienes versiones maskable, agrégalas con purpose: "maskable"
        ],

        shortcuts: [
          {
            name: "Buscar productos",
            short_name: "Buscar",
            description: "Ir a la búsqueda",
            url: "/?from=shortcut",
            icons: [
              { src: "/web/icon-96x96.png", sizes: "96x96", type: "image/png" },
            ],
          },
          {
            name: "Compras",
            short_name: "Compras",
            description: "Ver compras registradas",
            url: "/sales",
            icons: [
              { src: "/web/icon-96x96.png", sizes: "96x96", type: "image/png" },
            ],
          },
        ],

        screenshots: [
          {
            src: "/web/android-chrome-512x512.png",
            sizes: "512x512",
            type: "image/png",
            form_factor: "narrow",
            label: "Catálogo móvil",
          },
        ],
      },

      workbox: {
        globPatterns: ["**/*.{js,css,html,ico,png,svg,webp}"],

        runtimeCaching: [
          // API /api/*
          {
            urlPattern: ({ url }) => url.pathname.startsWith("/api/"),
            handler: "NetworkFirst",
            options: {
              cacheName: "api-cache",
              networkTimeoutSeconds: 10,
              expiration: { maxEntries: 100, maxAgeSeconds: 60 * 60 * 24 }, // 1 día
              cacheableResponse: { statuses: [0, 200] },
            },
          },
          // Imágenes (thumbnails, gallery, etc.)
          {
            urlPattern: ({ request }) => request.destination === "image",
            handler: "CacheFirst",
            options: {
              cacheName: "image-cache",
              expiration: { maxEntries: 200, maxAgeSeconds: 60 * 60 * 24 * 7 }, // 1 semana
              cacheableResponse: { statuses: [0, 200] },
            },
          },
        ],
      },
    }),
  ],

  server: {
    proxy: { "/api": { target: "http://localhost:5134", changeOrigin: true } },
  },
});
