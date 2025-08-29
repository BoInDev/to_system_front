import colors from "vuetify/es5/util/colors";
// import dotenv from ""


export default {
  // Disable server-side rendering: https://go.nuxtjs.dev/ssr-mode
  ssr: false,

  // Target: https://go.nuxtjs.dev/config-target
  target: "static",

  // Global page headers: https://go.nuxtjs.dev/config-head
  head: {
    titleTemplate: "%s - Test-project",
    title: "Test-project",
    htmlAttrs: {
      lang: "en",
    },
    meta: [
      { charset: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { hid: "description", name: "description", content: "" },
      { name: "format-detection", content: "telephone=no" },
    ],
    link: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Noto+Sans+Lao:wght@300;400;500;600;700&display=swap"
      }
    ],
  },

  // Global CSS: https://go.nuxtjs.dev/config-css
  css: [],


  // Plugins to run before rendering page: https://go.nuxtjs.dev/config-plugins
  plugins: ['~/plugins/axios.js'],

  // Auto import components: https://go.nuxtjs.dev/config-components
  components: true,

  // Modules for dev and build (recommended): https://go.nuxtjs.dev/config-modules
  buildModules: [
    // https://go.nuxtjs.dev/vuetify
    "@nuxtjs/vuetify",
  ],

  // Modules: https://go.nuxtjs.dev/config-modules
  modules: [
    // https://go.nuxtjs.dev/axios
    "@nuxtjs/axios", '@nuxtjs/proxy'
  ],

  // Axios module configuration: https://go.nuxtjs.dev/config-axios
  axios: {
    proxy: true
  },
  proxy: {
   "/api/": {
      target: process.env.BASE_URL_AUTHUSER,
      pathRewrite: { "^/api/": "/" },
      changeOrigin: true,
    },
    //  '/api/masterdata/': { // สร้าง path ใหม่สำหรับ masterdata
    //   target: 'http://localhost:7878',
    //   pathRewrite: { '^/api/masterdata/': '/masterdata/' }, // แปลง /api/masterdata/ เป็น /masterdata/
    //   changeOrigin: true,
    // },
  },

  // Vuetify module configuration: https://go.nuxtjs.dev/config-vuetify
  vuetify: {
    customVariables: ["~/assets/variables.scss"],
    treeShake: true,
    defaultAssets: {
      font: {
        family: 'Noto Sans Lao'
      }
    },
    theme: {
      dark: false,
      themes: {
        dark: {
          primary: "#0A5182",
          accent: colors.grey.darken3,
          secondary: colors.amber.darken3,
          info: colors.teal.lighten1,
          warning: colors.amber.base,
          error: colors.deepOrange.accent4,
          success: colors.green.accent3,
        },
      },
    },
  },
  router: {
    middleware: 'auth',
  },
  // Build Configuration: https://go.nuxtjs.dev/config-build
  build: {},
};
