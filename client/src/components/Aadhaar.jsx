import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import {
  markDocVerified,
  isDocVerified,
  getVerificationProgress,
  getRequiredDocs,
} from "../lib/documents";

const DOC_TYPES = [
  { id: "aadhaar", labelKey: "documents.aadhaar", icon: "🪪" },
  { id: "pan", labelKey: "documents.pan", icon: "💳" },
  { id: "income", labelKey: "documents.income", icon: "📄" },
];

const Aadhaar = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [searchParams] = useSearchParams();
  const pendingSchemeId = searchParams.get("scheme");
  const pendingSchemeName = searchParams.get("name");

  const [activeDoc, setActiveDoc] = useState("aadhaar");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(getVerificationProgress());

  const refreshProgress = () => setProgress(getVerificationProgress());

  useEffect(() => {
    refreshProgress();
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    setFile(selected);
    setStatus("");
    setPreview(selected?.type.startsWith("image/") ? URL.createObjectURL(selected) : null);
  };

  const handleVerify = async () => {
    if (!file) return setStatus(t("documents.uploadFirst"));
    setLoading(true);
    setStatus("");
    await new Promise((r) => setTimeout(r, 1500));
    markDocVerified(activeDoc);
    refreshProgress();
    const label = t(DOC_TYPES.find((d) => d.id === activeDoc)?.labelKey);
    setStatus(`✅ ${label} ${t("documents.verified")}`);
    setFile(null);
    setPreview(null);
    setLoading(false);
  };

  const handleContinueApply = async () => {
    if (!pendingSchemeId) return;
    try {
      const { data: scheme } = await api.get(`/schemes/${pendingSchemeId}`);
      const url = scheme.link || scheme.officialLink;
      if (!url || url === "#") {
        showToast(t("apply.noOfficialLink"), "error");
        return;
      }
      window.open(url, "_blank", "noopener,noreferrer");
      await api.post("/applications", {
        schemeId: scheme.id,
        schemeName: scheme.name,
        userId: user?.id || "guest",
        userName: user?.name || "Guest",
        userEmail: user?.email || "",
      });
      showToast(t("apply.redirecting", { name: scheme.name }), "info");
    } catch {
      showToast(t("results.applyFail"), "error");
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold text-india-navy dark:text-white mb-2">
        {t("documents.title")}
      </h1>
      <p className="text-slate-600 dark:text-slate-400 mb-4">{t("documents.subtitle")}</p>

      {pendingSchemeName && (
        <div className="card mb-6 border-l-4 border-l-saffron bg-saffron/5">
          <p className="text-sm font-semibold text-india-navy dark:text-white">
            {t("apply.pendingScheme", { name: pendingSchemeName })}
          </p>
          <p className="text-xs text-slate-500 mt-1">{t("apply.verifyToContinue")}</p>
        </div>
      )}

      <div className="card mb-6">
        <div className="flex items-center justify-between mb-3">
          <p className="font-semibold text-india-navy dark:text-white">{t("apply.verificationProgress")}</p>
          <span className="text-sm text-saffron font-medium">
            {progress.verified}/{progress.total}
          </span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2 mb-3">
          <div
            className="h-2 rounded-full bg-gradient-to-r from-saffron to-india-green transition-all"
            style={{ width: `${(progress.verified / progress.total) * 100}%` }}
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {getRequiredDocs().map((docId) => {
            const doc = DOC_TYPES.find((d) => d.id === docId);
            const done = isDocVerified(docId);
            return (
              <span
                key={docId}
                className={`text-xs px-3 py-1 rounded-full ${
                  done ? "bg-india-green/10 text-india-green" : "bg-saffron/10 text-saffron"
                }`}
              >
                {done ? "✓" : "○"} {doc ? t(doc.labelKey) : docId}
              </span>
            );
          })}
        </div>
        {progress.complete && pendingSchemeName && (
          <button type="button" onClick={handleContinueApply} className="btn-primary w-full mt-4">
            {t("apply.continueToApply")} →
          </button>
        )}
      </div>

      <div className="flex gap-2 mb-6 flex-wrap">
        {DOC_TYPES.map((doc) => (
          <button
            key={doc.id}
            type="button"
            onClick={() => {
              setActiveDoc(doc.id);
              setFile(null);
              setPreview(null);
              setStatus("");
            }}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition ${
              activeDoc === doc.id
                ? "bg-gradient-to-r from-saffron to-india-green text-white"
                : "bg-saffron/10 text-india-navy dark:text-slate-300"
            }`}
          >
            {doc.icon} {t(doc.labelKey)}
            {isDocVerified(doc.id) && <span className="text-xs">✓</span>}
          </button>
        ))}
      </div>

      <div className="card">
        <div
          className="border-2 border-dashed border-saffron/30 rounded-2xl p-8 text-center mb-4 hover:border-saffron cursor-pointer"
          onClick={() => document.getElementById("doc-upload").click()}
        >
          {preview ? (
            <img src={preview} alt="Preview" className="max-h-48 mx-auto rounded-lg" />
          ) : (
            <>
              <span className="text-4xl block mb-3">📤</span>
              <p className="text-slate-600 dark:text-slate-400">{t("documents.uploadHint")}</p>
              <p className="text-xs text-slate-400 mt-1">{t("documents.uploadTypes")}</p>
            </>
          )}
          <input
            id="doc-upload"
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
        {file && (
          <p className="text-sm text-slate-500 mb-4">
            {t("documents.selected")}: <span className="font-medium">{file.name}</span>
          </p>
        )}
        <button
          type="button"
          onClick={handleVerify}
          disabled={loading || !file}
          className="btn-primary w-full"
        >
          {loading ? t("documents.verifying") : t("documents.verify")}
        </button>
        {status && (
          <div
            className={`mt-4 p-4 rounded-xl text-center font-medium ${
              status.includes("✅")
                ? "bg-india-green/10 text-india-green"
                : "bg-saffron/10 text-saffron"
            }`}
          >
            {status}
          </div>
        )}
      </div>
    </div>
  );
};

export default Aadhaar;
