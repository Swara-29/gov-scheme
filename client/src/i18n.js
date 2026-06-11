import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import en from "./locales/en.js";
import hi from "./locales/hi.js";
import mr from "./locales/mr.js";
import ta from "./locales/ta.js";
import te from "./locales/te.js";
import bn from "./locales/bn.js";

const savedLang = localStorage.getItem("language") || "en";

i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    hi: { translation: hi },
    mr: { translation: mr },
    ta: { translation: ta },
    te: { translation: te },
    bn: { translation: bn },
  },
  lng: savedLang,
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

document.documentElement.lang = savedLang;

export default i18n;
