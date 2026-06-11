import React from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";
import LanguageSelector from "../components/LanguageSelector";

const Topbar = ({ onMenuClick, mobileOpen = false }) => {
  const { t } = useTranslation();
  const { dark, toggle } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();

  const actions = (
    <div className="flex items-center gap-2">
      <LanguageSelector className="input-field w-auto text-xs py-2 px-2 max-w-[110px]" />
      <button
        type="button"
        onClick={toggle}
        className="flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl hover:bg-saffron/10 text-lg transition-colors"
        aria-label={t("common.darkMode")}
      >
        {dark ? "☀️" : "🌙"}
      </button>
      {isAuthenticated ? (
        <div className="flex items-center gap-2">
          <span className="hidden sm:block text-sm text-slate-600 dark:text-slate-400 max-w-[100px] truncate">
            {t("common.welcome")}, {typeof user?.name === "string" ? user.name.split(" ")[0] : t("common.user")}
          </span>
          <button type="button" onClick={logout} className="text-sm px-3 py-2 rounded-lg border border-saffron/30 text-india-navy dark:text-slate-300 hover:bg-saffron/10 min-h-[44px]">
            {t("common.signOut")}
          </button>
        </div>
      ) : (
        <Link to="/login" className="text-sm px-3 py-2 rounded-lg bg-gradient-to-r from-saffron to-india-green text-white font-medium hover:opacity-90 min-h-[44px] flex items-center">
          {t("common.signIn")}
        </Link>
      )}
    </div>
  );

  return (
    <header className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-lg border-b border-saffron/20 px-4 py-3 sticky top-0 z-40">
      <div className="flex lg:hidden items-center justify-between gap-2">
        <button
          type="button"
          onClick={onMenuClick}
          className="flex items-center justify-center min-w-[44px] min-h-[44px] rounded-xl hover:bg-saffron/10 text-india-navy dark:text-slate-300 transition-colors shrink-0"
          aria-label={mobileOpen ? t("common.closeMenu") : t("common.openMenu")}
          aria-expanded={mobileOpen}
          aria-controls="mobile-sidebar"
        >
          <span className="text-xl leading-none">{mobileOpen ? "✕" : "☰"}</span>
        </button>
        <Link to="/" className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-saffron to-india-green truncate flex-1 text-center">
          {t("brand.name")}
        </Link>
        {actions}
      </div>
      <div className="hidden lg:flex items-center justify-between">
        <Link to="/" className="text-xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-saffron to-india-green">
          {t("brand.name")}
        </Link>
        {actions}
      </div>
    </header>
  );
};

export default Topbar;
