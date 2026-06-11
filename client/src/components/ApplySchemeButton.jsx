import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { areAllDocsVerified } from "../lib/documents";
import ApplySchemeModal from "./ApplySchemeModal";

const ApplySchemeButton = ({
  scheme,
  className = "flex-1 py-2.5 text-sm font-semibold text-white btn-primary",
  labelKey = "results.applyNow",
}) => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const { showToast } = useToast();
  const [modalOpen, setModalOpen] = useState(false);

  const trackRedirect = async () => {
    try {
      await api.post("/applications", {
        schemeId: scheme.id,
        schemeName: scheme.name,
        userId: user?.id || "guest",
        userName: user?.name || "Guest",
        userEmail: user?.email || "",
        note: "redirected_to_official_portal",
      });
    } catch {
      // tracking is optional; official apply still proceeds
    }
  };

  const openOfficialPortal = async (url) => {
    if (!url || url === "#") {
      showToast(t("apply.noOfficialLink"), "error");
      return;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    await trackRedirect();
    showToast(t("apply.redirecting", { name: scheme.name }), "info");
    setModalOpen(false);
  };

  const handleClick = () => {
    if (!areAllDocsVerified()) {
      setModalOpen(true);
      return;
    }
    setModalOpen(true);
  };

  return (
    <>
      <button type="button" onClick={handleClick} className={className}>
        {t(labelKey)} →
      </button>
      <ApplySchemeModal
        scheme={scheme}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        onProceedOfficial={openOfficialPortal}
      />
    </>
  );
};

export default ApplySchemeButton;
