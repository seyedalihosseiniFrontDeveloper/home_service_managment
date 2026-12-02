import { createI18n } from "vue-i18n";

import { getLocalLocale } from "@/i18n/localesUtils.js";
const messages = Object.fromEntries(
  Object.entries(import.meta.glob("./locales/*.json", { eager: true })).map(
    ([key, value]) => [key.replace(/.*\/(.+)\.json$/, "$1"), value.default]
  )
);
const i18n = createI18n({
  legacy: false,
  locale: getLocalLocale(),
  fallbackLocale: "fa",
  allowComposition: true,
  messages,
});

export default i18n;
