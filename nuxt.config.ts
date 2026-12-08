export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      siteUrl: 'http://localhost:3000',
    },
  },
  routeRules: {
    '/': { swr: 60 },
    '/faq': { prerender: true },
    '/help': { swr: 60 },
    '/articles/**': { swr: 60 },
    '/login': { ssr: false },
    '/requests/**': { ssr: false },
    '/admin/**': { ssr: false },
  },
})
