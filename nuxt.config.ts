
// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss'
  ],
  css: [
    '~/assets/main.css'
  ],
  app: {
    pageTransition: { name: 'page', mode: 'out-in' }
  },
  vite: {
    server: {
      allowedHosts: [
        '462b-175-136-139-98.ngrok-free.app'
      ]
    }
  },
  devServer: {
    port: 8080
  }
})
