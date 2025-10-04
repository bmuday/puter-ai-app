export default defineNuxtConfig({
  compatibilityDate: '2024-04-03',
  devtools: { enabled: true },

  app: {
    head: {
      title: 'Puter AI - Nuxt App',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'AI-powered app with Puter.js' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  ssr: false, // Disable SSR for Puter.js client-side features
})