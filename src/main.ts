import "@/styles/settings.scss";
import "vuetify/styles";

import { createApp } from "vue";
import { createPinia } from "pinia";
import App from "./App.vue";
import router from "./router/index";
import mitt from "mitt";
import { createVuetify } from "vuetify";
import { aliases, mdi } from "vuetify/iconsets/mdi";
import "@mdi/font/css/materialdesignicons.css";

const vuetify = createVuetify({
  display: {
    mobileBreakpoint: "sm",
    thresholds: {
      xs: 0,
      sm: 600,
      md: 768,
      lg: 1280,
      xl: 1920,
    },
  },
  icons: { defaultSet: "mdi", aliases, sets: { mdi } },
});

// creates the Vue application instance
const app = createApp(App);
const pinia = createPinia();

// register plugins
app.use(router);
app.use(pinia);
app.use(vuetify);

// registers your global dependency
const emitter = mitt();
app.provide("emitter", emitter);

// mounts the app to the DOM
app.mount("#app");
