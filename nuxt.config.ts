// https://nuxt.com/docs/api/configuration/nuxt-config

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/i18n'
  ],
  // ← Add this section to fix the custom element warning
  /*vue: {
    compilerOptions: {
      isCustomElement: (tag: string) => {
        return tag === 'navbar' || tag.startsWith('nuxt-') || tag.includes('-')
      }
    }
  },*/
  // Use Vite plugin for Tailwind v4
  vite: {
    plugins: [
      (await import('@tailwindcss/vite')).default()
    ]
  },

  vue: {
    compilerOptions: {
      isCustomElement: (tag: string) => tag.startsWith('nuxt-') || tag.includes('-')
    }
  },
  
css: ['./app/assets/css/main.css'],
  /*css: ["~/assets/css/main.css"],

  vite: {
    plugins: [tailwindcss()],
  },*/


  i18n: {
    //lazy: true,                    // Load translation files only when needed
    langDir: 'locales',            // Folder where translation files will live
    defaultLocale: 'en',
    strategy: 'prefix',  // URLs: /en/about → /about (for default)

    locales: [
      {
        code: 'en',
        iso: 'en-US',
        name: 'English',
        dir: 'ltr',
        file: 'en.json'
      },
      {
        code: 'ar',
        iso: 'ar-EG',
        name: 'العربية',
        dir: 'rtl',                 // Important for Arabic
        file: 'ar.json'
      }
    ],

    // Optional: Detect browser language automatically
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root'   // or 'all'
    }
  },


})
