import i18n from "i18next";
import { initReactI18next } from "react-i18next";

i18n.use(initReactI18next).init({
  resources: {
    en: {
      translation: {
        title: "Check Your Eligibility",
        submit: "Check Eligibility",
      },
    },
    hi: {
      translation: {
        title: "अपनी पात्रता जांचें",
        submit: "पात्रता जांचें",
      },
    },
    mr: {
      translation: {
        title: "आपली पात्रता तपासा",
        submit: "पात्रता तपासा",
      },
    },
    ta: {
      translation: {
        title: "தகுதியை சரிபார்க்கவும்",
        submit: "தகுதி பார்க்க",
      },
    },
    te: {
      translation: {
        title: "అర్హతను తనిఖీ చేయండి",
        submit: "అర్హత తనిఖీ",
      },
    },
    bn: {
      translation: {
        title: "আপনার যোগ্যতা পরীক্ষা করুন",
        submit: "যোগ্যতা পরীক্ষা",
      },
    },
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
