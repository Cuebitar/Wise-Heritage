// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: process.env.NODE_ENV !== 'production' },
  modules: ['@nuxtjs/tailwindcss'],
  css: ['~/assets/main.css'],

  runtimeConfig: {
    public: {
      firebaseApiKey: process.env.FIREBASE_API_KEY || '',
      firebaseAuthDomain: process.env.FIREBASE_AUTH_DOMAIN || '',
      firebaseProjectId: process.env.FIREBASE_PROJECT_ID || '',
      firebaseStorageBucket: process.env.FIREBASE_STORAGE_BUCKET || '',
      firebaseMessagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '',
      firebaseAppId: process.env.FIREBASE_APP_ID || '',
      firebaseUseEmulators: process.env.FIREBASE_USE_EMULATORS === 'true',
      firebaseAuthEmulatorHost: process.env.FIREBASE_AUTH_EMULATOR_HOST || '127.0.0.1',
      firebaseAuthEmulatorPort: Number(process.env.FIREBASE_AUTH_EMULATOR_PORT || 9099),
      firebaseFirestoreEmulatorHost: process.env.FIREBASE_FIRESTORE_EMULATOR_HOST || '127.0.0.1',
      firebaseFirestoreEmulatorPort: Number(process.env.FIREBASE_FIRESTORE_EMULATOR_PORT || 8080),
    },
  },

  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    head: {
      htmlAttrs: { lang: 'en' },
      titleTemplate: '%s | Wise Heritage',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#13364a' },
      ],
      link: [
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
      ],
    },
  },

  // Security headers applied globally
  routeRules: {
    '/**': {
      headers: {
        'X-Frame-Options': 'DENY',
        'X-Content-Type-Options': 'nosniff',
        'Referrer-Policy': 'strict-origin-when-cross-origin',
        'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
      },
    },
  },

  devServer: {
    port: 3000,
  },

  vite: {
    server: {
      allowedHosts: ['f162-2001-e68-542f-1f1c-3cd2-ee35-4351-90e0.ngrok-free.app'],
    },
  },
})
