import React from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";

const navItems = [
  { to: "/", icon: "🏠", labelKey: "nav.home" },
  { to: "/schemes", icon: "📋", labelKey: "nav.schemes" },
  { to: "/applications", icon: "📂", labelKey: "nav.applications" },
  { to: "/aadhaar", icon: "🪪", labelKey: "nav.documents" },
  { to: "/voice", icon: "🎤", labelKey: "nav.voice" },
  { to: "/analytics", icon: "📈", labelKey: "nav.analytics" },
  { to: "/admin", icon: "⚙️", labelKey: "nav.admin" },
];

const Sidebar = ({ mobileOpen, onClose }) => {
  const { t } = useTranslation();

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
      isActive
        ? "bg-white/25 text-white font-semibold shadow-sm border border-white/20"
        : "text-white/90 hover:bg-white/15 hover:text-white"
    }`;

  const content = (
    <>
      <div className="flex items-center gap-3 mb-8 px-2 pt-2">
        <div className="w-10 h-10 bg-white/25 rounded-xl flex items-center justify-center text-xl shrink-0 border border-white/30">
          🇮🇳
        </div>
        <div className="min-w-0">
          <h2 className="text-lg font-bold text-white leading-tight drop-shadow-sm">{t("brand.name")}</h2>
          <p className="text-xs text-white/70">{t("brand.tagline")}</p>
        </div>
      </div>

      <nav className="flex flex-col gap-1 flex-1 overflow-y-auto">
        {navItems.map((item) => (
          <NavLink key={item.to} to={item.to} className={linkClass} onClick={onClose}>
            <span aria-hidden="true">{item.icon}</span>
            <span>{t(item.labelKey)}</span>
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto pt-6 border-t border-white/20 shrink-0">
        <NavLink to="/login" className={linkClass} onClick={onClose}>
          <span aria-hidden="true">🔐</span>
          <span>{t("nav.loginRegister")}</span>
        </NavLink>
      </div>
    </>
  );

  const sidebarBg = "bg-gradient-to-b from-saffron via-saffron/90 to-india-green";

  return (
    <>
      <aside className={`hidden lg:flex w-64 flex-col ${sidebarBg} p-6 min-h-screen sticky top-0 shadow-xl`}>
        {content}
      </aside>

      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-hidden={!mobileOpen}
        id="mobile-sidebar"
      >
        <button type="button" className="absolute inset-0 w-full h-full bg-black/50 border-0" onClick={onClose} aria-label={t("common.closeMenu")} tabIndex={mobileOpen ? 0 : -1} />
        <aside className={`relative w-[min(18rem,85vw)] h-full flex flex-col ${sidebarBg} p-6 shadow-2xl transition-transform duration-300 ease-out ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <button type="button" onClick={onClose} className="absolute top-4 right-4 flex items-center justify-center min-w-[44px] min-h-[44px] text-white text-xl rounded-xl hover:bg-white/15" aria-label={t("common.closeMenu")}>✕</button>
          {content}
        </aside>
      </div>
    </>
  );
};

export default Sidebar;
