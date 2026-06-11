import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import TricolorBar from "../components/TricolorBar";

const MainLayout = () => {
  const { t } = useTranslation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeMenu = () => setMobileOpen(false);
  const toggleMenu = () => setMobileOpen((open) => !open);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    const onKeyDown = (e) => { if (e.key === "Escape") closeMenu(); };
    if (mobileOpen) window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <div className="flex min-h-screen transition-colors">
      <Sidebar mobileOpen={mobileOpen} onClose={closeMenu} />
      <div className="flex-1 flex flex-col min-w-0">
        <TricolorBar />
        <Topbar mobileOpen={mobileOpen} onMenuClick={toggleMenu} />
        <main className="flex-1 p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
        <TricolorBar />
        <footer className="text-center py-4 text-xs text-slate-500 dark:text-slate-400 border-t border-saffron/20 bg-white/50 dark:bg-slate-900/50">
          {t("brand.footer")}
        </footer>
      </div>
    </div>
  );
};

export default MainLayout;
