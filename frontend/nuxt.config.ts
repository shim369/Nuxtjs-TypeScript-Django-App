// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: true,
  runtimeConfig: {
    public: {
      // Django API の URL（例: https://api.example.com）。未設定や接続できないときは固定データを表示する
      apiBaseUrl: process.env.API_BASE_URL || ''
    }
  },
  app: {
    head: {
      htmlAttrs: {
        lang: 'ja'
      },
      meta: [
        { name: 'theme-color', content: '#0a0a0a' }
      ],
      script: [
        // スクロール出現アニメーション用。JS が無効なら .reveal 要素はそのまま表示される
        { innerHTML: "document.documentElement.classList.add('js')", tagPosition: 'head' }
      ]
    },
  },
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },
  googleFonts: {
    families: {
      'Instrument Serif': { wght: [400], ital: [400] },
      Inter: [300, 400, 500, 600],
      'JetBrains Mono': [400, 500],
      'Noto Sans JP': [400, 500, 700],
    },
    display: 'swap',
  },
  modules: [
    '@nuxtjs/google-fonts',
  ],
})
