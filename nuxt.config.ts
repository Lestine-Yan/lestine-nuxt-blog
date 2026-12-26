// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  
app: {
    head: {
      title: "lestine个人站",
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: "msapplication-TileColor", content: "#fafaf8" },
        { name: "msapplication-TileImage", content: "/ms-icon-144x144.png" },  
        { name: "theme-color", content: "#fafaf8" },
      ],
      link: [
       { rel: "apple-touch-icon", sizes: "57x57", href: "/apple-icon-57x57.png" },
       { rel: "apple-touch-icon", sizes: "60x60", href: "/apple-icon-60x60.png" },
       { rel: "apple-touch-icon", sizes: "72x72", href: "/apple-icon-72x72.png" },
       { rel: "apple-touch-icon", sizes: "76x76", href: "/apple-icon-76x76.png" },
       { rel: "apple-touch-icon", sizes: "114x114", href: "/apple-icon-114x114.png" },
       { rel: "apple-touch-icon", sizes: "120x120", href: "/apple-icon-120x120.png" },
       { rel: "apple-touch-icon", sizes: "144x144", href: "/apple-icon-144x144.png" },
       { rel: "apple-touch-icon", sizes: "152x152", href: "/apple-icon-152x152.png" },
       { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-icon-180x180.png" },
       { rel: "icon", sizes: "192x192", href: "/android-icon-192x192.png" },
       { rel: "icon", sizes: "32x32", href: "/favicon-32x32.png" },
       { rel: "icon", sizes: "96x96", href: "/favicon-96x96.png" },
       { rel: "icon", sizes: "16x16", href: "/favicon-16x16.png" },
       { rel: "manifest", href: "/manifest.json" },
      ]
    }
  },

  css: ['~/assets/theme.css', '~/assets/fontstyle.css'],

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/mdc',
  ],

  // 代码块语法高亮（Shiki）。文章正文由 Margaret API 客户端拉取（server:false），
  // 故高亮在客户端进行：parseMarkdown -> rehype-highlight -> 客户端 #mdc-highlighter。
  // noApiRoute: 静态站点无 Nitro 运行时，跳过 /api/_mdc/highlight 直连客户端高亮器（避免 404 回退）；
  // shikiEngine: 'javascript' 纯 JS 正则引擎，免 oniguruma WASM，适配国内静态部署。
  // theme 仅决定 token 颜色；代码块底色由 ProsePre 自身控制（wrapperStyle 默认 false）。
  mdc: {
    highlight: {
      theme: 'github-dark',
      noApiRoute: true,
      shikiEngine: 'javascript',
    },
  },

  nitro: {
    preset: 'static',
  },

  // Margaret API 基础路径：相对 /api/v1（生产由 Nginx 反代，dev 由下方 routeRules.proxy 转发）
  // 可用 NUXT_PUBLIC_MARGARET_API_BASE 覆盖
  runtimeConfig: {
    public: {
      margaretApiBase: '/api/v1',
    },
  },

  // dev：/api/ 代理到 Margaret，目标地址走 MARGARET_API_TARGET 环境变量（见 .env，不提交仓库）；生产由 Nginx 反代
  routeRules: {
    // 杂谈已合并入随笔，旧链接重定向到 /learn
    '/talk': { redirect: '/learn' },
    '/talk/**': { redirect: '/learn' },
    ...(process.env.MARGARET_API_TARGET
      ? { '/api/**': { proxy: process.env.MARGARET_API_TARGET } }
      : {}),
  },

  ssr: true,

  $production: {
    devtools: { enabled: false },
  },
})
