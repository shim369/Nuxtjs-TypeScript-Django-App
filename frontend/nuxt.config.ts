// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-12-01',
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
        { name: 'theme-color', content: '#050505' }
      ],
      link: [
        // 見出しの Archivo は幅（wdth 125）を指定するため Google Fonts から直接読み込む
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@125,800;125,900&display=swap' },
      ],
      script: [
        // スクロール出現アニメーション用。JS が無効なら .rv 要素はそのまま表示される
        { innerHTML: "document.documentElement.classList.add('js')", tagPosition: 'head' }
      ]
    },
  },
  devtools: { enabled: true },
  css: ['~/assets/scss/main.scss'],
  modules: [
    '@nuxt/fonts',
  ],
  // CSS ではカスタムプロパティ経由で指定しているため、使うフォントをここで明示して読み込む
  fonts: {
    defaults: {
      weights: [400],
      styles: ['normal'],
    },
    families: [
      // Archivo は app.head の link で読み込む（@nuxt/fonts では扱わない）
      { name: 'Archivo', provider: 'none' },
      { name: 'Instrument Serif', provider: 'google', weights: [400], styles: ['normal', 'italic'], global: true },
      { name: 'Inter', provider: 'google', weights: [300, 400, 500, 600], global: true },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500], global: true },
      { name: 'Noto Sans JP', provider: 'google', weights: [300, 400, 500, 700], global: true },
    ],
  },
})
