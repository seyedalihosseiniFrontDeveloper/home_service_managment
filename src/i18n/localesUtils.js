import { setLocale } from "@vee-validate/i18n";
import Translate from "@/constants/Translate";

const LOCALE_KEY = "locale";

export const setI18nLanguageInServices = () => {
  let currentLanguage = localStorage.getItem(LOCALE_KEY);

  setLocale(currentLanguage);

  const dir = currentLanguage === "en" ? "ltr" : "rtl";

  window.document.querySelector("html").setAttribute("dir", dir);
  window.document.querySelector("html").setAttribute("lang", currentLanguage);
};

export const setLocalLocale = (locale) => {
  if (!Translate.SUPPORTED_LANGUAGES.includes(locale)) {
    throw new Error(`The ${locale} not supported yet.`);
  }

  setI18nLanguageInServices();

  window.localStorage.setItem(LOCALE_KEY, locale);

  return locale;
};

export const getLocalLocale = () => {
  let locale = window.localStorage.getItem(LOCALE_KEY);

  if (!(locale && Translate.SUPPORTED_LANGUAGES.includes(locale))) {
    setLocalLocale(Translate.DEFAULT_LANGUAGE);

    // locale = navigator.language.split('-')[0] || Trans.DEFAULT_LANGUAGE
    locale = Translate.DEFAULT_LANGUAGE;
  }
  return locale;
};
