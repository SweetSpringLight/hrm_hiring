// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: false, // Tắt SSR để tránh hydration mismatch
  modules: [
    '@pinia/nuxt',
    'pinia-plugin-persistedstate',
    '@ant-design-vue/nuxt'
  ],
  css: ['~/assets/css/main.css'],
})