import { createApp } from "vue";

import App from "./App.vue";
import core from "./core.config";

import "./assets/styles/index.scss";

import router from "./router";
import store from "@/store";

import { Quasar, Notify, Dialog, Loading } from "quasar";

import "@quasar/extras/material-icons/material-icons.css";
import "@quasar/extras/material-icons-outlined/material-icons-outlined.css";
import "@quasar/extras/eva-icons/eva-icons.css";
import "@quasar/extras/bootstrap-icons/bootstrap-icons.css";

import "quasar/src/css/index.sass";

import langFa from "quasar/lang/fa-IR";

import { initializeStorage } from "./services/localStorage/index";

const app = createApp(App);

app.use(store);
app.use(core);

app.use(Quasar, {
  lang: langFa,

  plugins: {
    Notify,
    Dialog,
    Loading,
  },

  config: {
    notify: {
      position: "top-right",
      timeout: 3000,
      actions: [
        {
          icon: "close",
          color: "white",
        },
      ],
    },
  },

  cssAddon: true,
});

async function bootstrap() {
  try {
    console.log("1. Starting application...");

    initializeStorage();

    console.log("2. LocalStorage initialized");

    try {
      await store.dispatch("auth/INITIALIZE_AUTH");
      console.log("3. Authentication initialized");
    } catch (error) {
      console.error("Authentication initialization error:", error);
    }

    try {
      await store.dispatch("requests/INITIALIZE_REQUESTS");
      console.log("4. Requests initialized");
    } catch (error) {
      console.error("Requests initialization error:", error);
    }

    app.use(router);

    console.log("5. Router installed");

    await router.isReady();

    console.log("6. Router ready");
  } catch (error) {
    console.error("Bootstrap error:", error);
  } finally {
    if (!app._container) {
      app.mount("#app");
      console.log("7. Application mounted");
    }
  }
}

bootstrap();
