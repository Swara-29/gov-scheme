import React from "react";
import { useTranslation } from "react-i18next";
import { useToast } from "../context/ToastContext";
import ApplySchemeButton from "./ApplySchemeButton";

const Results = ({ schemes }) => {
  const { t } = useTranslation();
  const { showToast } = useToast();

  if (!Array.isArray(schemes) || schemes.length === 0) {
    return (
      <div className="text-center py-12 card">
        <span className="text-4xl block mb-3">🔍</span>
        <p className="text-slate-600 dark:text-slate-400 text-lg">{t("results.empty")}</p>
      </div>
    );
  }

  const eligible = schemes.filter((s) => (s.score ?? 0) >= 60);
  const partial = schemes.filter((s) => (s.score ?? 0) < 60);

  const downloadPDF = async () => {
    try {
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import("jspdf"),
        import("html2canvas"),
      ]);
      const input = document.getElementById("resultsSection");
      if (!input) return;
      const canvas = await html2canvas(input);
      const pdf = new jsPDF();
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 10, 10, 180, 0);
      pdf.save("yojana-setu-eligibility-report.pdf");
      showToast(t("results.pdfSuccess", { defaultValue: "PDF downloaded successfully!" }), "success");
    } catch {
      showToast(t("results.pdfFail"), "error");
    }
  };

  const SchemeResultCard = ({ scheme }) => {
    const score = scheme.score ?? 0;
    const isEligible = score >= 60;

    return (
      <div className="card hover:shadow-xl transition-all border-l-4 border-l-saffron">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-india-navy dark:text-white">{scheme.name}</h3>
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold ${
              isEligible ? "bg-india-green/10 text-india-green" : "bg-saffron/10 text-saffron"
            }`}
          >
            {score}%
          </span>
        </div>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{scheme.description}</p>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2.5 mb-4">
          <div
            className={`h-2.5 rounded-full ${isEligible ? "bg-india-green" : "bg-saffron"}`}
            style={{ width: `${score}%` }}
          />
        </div>
        <div className="bg-saffron/5 p-4 rounded-xl mb-4">
          <h4 className="font-semibold text-sm mb-2">{t("results.breakdown")}</h4>
          <ul className="space-y-1">
            {(scheme.explanation ?? []).map((item, i) => (
              <li key={i} className="text-sm text-slate-600 dark:text-slate-400 flex gap-2">
                <span>{item.includes("not") || item.includes("exceeds") ? "✗" : "✓"}</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="flex gap-2">
          <a
            href={scheme.link || "#"}
            target="_blank"
            rel="noreferrer"
            className="flex-1 text-center py-2.5 text-sm font-semibold border border-saffron/30 rounded-lg hover:bg-saffron/10"
          >
            {t("common.officialSite")}
          </a>
          {isEligible && <ApplySchemeButton scheme={scheme} />}
        </div>
      </div>
    );
  };

  return (
    <div id="resultsSection" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-india-navy dark:text-white">{t("results.title")}</h2>
          <p className="text-slate-500 mt-1">
            {t("results.summary", { eligible: eligible.length, total: schemes.length })}
          </p>
        </div>
        <button type="button" onClick={downloadPDF} className="btn-secondary">
          {t("results.downloadPdf")}
        </button>
      </div>
      {eligible.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-india-green mb-4">
            ✅ {t("results.highlyEligible")} ({eligible.length})
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {eligible.map((s) => (
              <SchemeResultCard key={s.id ?? s.name} scheme={s} />
            ))}
          </div>
        </section>
      )}
      {partial.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold text-saffron mb-4">
            ⚠️ {t("results.partiallyEligible")} ({partial.length})
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {partial.map((s) => (
              <SchemeResultCard key={s.id ?? s.name} scheme={s} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};

export default Results;
