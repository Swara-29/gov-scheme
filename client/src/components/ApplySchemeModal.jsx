import React from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  areAllDocsVerified,
  getRequiredDocs,
  isDocVerified,
} from "../lib/documents";

const DOC_LABELS = {
  aadhaar: "documents.aadhaar",
  pan: "documents.pan",
  income: "documents.income",
};

const ApplySchemeModal = ({ scheme, open, onClose, onProceedOfficial }) => {
  const { t } = useTranslation();
  const navigate = useNavigate();

  if (!open || !scheme) return null;

  const docsReady = areAllDocsVerified();
  const officialUrl = scheme.link || scheme.officialLink;

  const goVerifyDocuments = () => {
    onClose();
    const params = new URLSearchParams({
      scheme: scheme.id || "",
      name: scheme.name || "",
    });
    navigate(`/aadhaar?${params.toString()}`);
  };

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
      <button
        type="button"
        className="absolute inset-0 bg-black/50 border-0"
        onClick={onClose}
        aria-label={t("common.closeMenu")}
      />
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl max-w-md w-full p-6 border border-saffron/20">
        <h2 className="text-xl font-bold text-india-navy dark:text-white mb-1">
          {t("apply.title")}
        </h2>
        <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
          {scheme.name}
        </p>

        <div className="bg-saffron/5 rounded-xl p-4 mb-4">
          <p className="text-sm font-semibold text-india-navy dark:text-white mb-3">
            {t("apply.documentsRequired")}
          </p>
          <ul className="space-y-2">
            {getRequiredDocs().map((docId) => (
              <li key={docId} className="flex items-center gap-2 text-sm">
                <span className={isDocVerified(docId) ? "text-india-green" : "text-saffron"}>
                  {isDocVerified(docId) ? "✓" : "○"}
                </span>
                <span className={isDocVerified(docId) ? "text-india-green" : "text-slate-600 dark:text-slate-400"}>
                  {t(DOC_LABELS[docId])}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {!docsReady ? (
          <>
            <p className="text-sm text-saffron dark:text-saffron mb-4">
              {t("apply.verifyFirst")}
            </p>
            <button type="button" onClick={goVerifyDocuments} className="btn-primary w-full mb-2">
              {t("apply.goVerify")}
            </button>
            <button type="button" onClick={onClose} className="btn-secondary w-full">
              {t("common.cancel")}
            </button>
          </>
        ) : (
          <>
            <p className="text-sm text-india-green mb-4">{t("apply.docsReady")}</p>
            <p className="text-xs text-slate-500 mb-4">{t("apply.officialRedirect")}</p>
            <button
              type="button"
              onClick={() => onProceedOfficial(officialUrl)}
              disabled={!officialUrl || officialUrl === "#"}
              className="btn-primary w-full mb-2"
            >
              {t("apply.openOfficialPortal")} →
            </button>
            <button type="button" onClick={onClose} className="btn-secondary w-full">
              {t("common.cancel")}
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ApplySchemeModal;
