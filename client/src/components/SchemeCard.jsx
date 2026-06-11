import React from "react";
import { useTranslation } from "react-i18next";
import ApplySchemeButton from "./ApplySchemeButton";

const SchemeCard = ({ scheme, showApply = false }) => {
  const { t } = useTranslation();

  return (
    <div className="card hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-t-4 border-t-saffron">
      <div className="flex items-start justify-between gap-2 mb-3">
        <h2 className="text-lg font-bold text-india-navy dark:text-white leading-snug">{scheme.name}</h2>
        {scheme.benefits?.length > 0 && (
          <span className="shrink-0 px-2 py-0.5 bg-india-green/10 text-india-green text-xs rounded-full">
            {scheme.benefits.length} {t("common.benefits")}
          </span>
        )}
      </div>
      <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">{scheme.description}</p>
      {scheme.benefits?.length > 0 && (
        <ul className="text-xs text-slate-500 mb-4 space-y-1">
          {scheme.benefits.slice(0, 2).map((b, i) => (
            <li key={i}>✓ {b}</li>
          ))}
        </ul>
      )}
      <div className="flex gap-2 mt-auto">
        <a
          href={scheme.link}
          target="_blank"
          rel="noreferrer"
          className="flex-1 text-center py-2 text-sm font-semibold text-india-navy border border-saffron/30 rounded-lg hover:bg-saffron/10"
        >
          {t("common.officialSite")} →
        </a>
        {showApply && (
          <ApplySchemeButton
            scheme={scheme}
            className="flex-1 py-2 text-sm font-semibold text-white btn-primary"
            labelKey="schemeCard.apply"
          />
        )}
      </div>
    </div>
  );
};

export default SchemeCard;
