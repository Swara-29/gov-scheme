import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import TricolorBar from "./TricolorBar";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="relative overflow-hidden rounded-3xl shadow-2xl mb-10 border border-saffron/20">
      <TricolorBar className="rounded-t-3xl" />
      <div className="bg-gradient-to-br from-saffron/95 via-white to-india-green/90 dark:from-saffron/80 dark:via-slate-800 dark:to-india-green/80 p-8 md:p-12">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-block px-3 py-1 bg-india-navy/10 text-india-navy dark:text-saffron rounded-full text-sm font-medium mb-4 border border-india-navy/20">
            🇮🇳 {t("brand.badge")}
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-4 text-india-navy dark:text-white">
            {t("home.heroTitle")}
          </h1>
          <p className="text-lg text-slate-700 dark:text-slate-200 mb-8 leading-relaxed">
            {t("home.heroSubtitle")}
          </p>
          <div className="flex flex-wrap gap-4">
            <a href="#eligibility" className="px-6 py-3 bg-gradient-to-r from-saffron to-india-green text-white font-semibold rounded-xl hover:opacity-90 transition shadow-lg">
              {t("home.checkNow")}
            </a>
            <Link to="/schemes" className="px-6 py-3 border-2 border-india-navy/30 text-india-navy dark:text-white dark:border-white/50 font-semibold rounded-xl hover:bg-white/30 transition">
              {t("common.browseSchemes")}
            </Link>
          </div>
          <div className="flex gap-8 mt-10 text-sm text-india-navy dark:text-slate-200">
            <div><p className="text-2xl font-bold">10+</p><p className="opacity-80">{t("common.schemes")}</p></div>
            <div><p className="text-2xl font-bold">6</p><p className="opacity-80">{t("common.languages")}</p></div>
            <div><p className="text-2xl font-bold">AI</p><p className="opacity-80">{t("common.powered")}</p></div>
          </div>
        </div>
      </div>
      <TricolorBar className="rounded-b-3xl" />
    </section>
  );
};

export default Hero;
