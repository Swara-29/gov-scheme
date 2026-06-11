import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import api from "../lib/api";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import SchemeCard from "../components/SchemeCard";
import { INDIAN_STATES, CATEGORIES, OCCUPATIONS } from "../data/indianStates";

const Schemes = () => {
  const { t } = useTranslation();
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ q: "", state: "", category: "", occupation: "" });

  useEffect(() => {
    const fetchSchemes = async () => {
      setLoading(true);
      try {
        const params = Object.fromEntries(Object.entries(filters).filter(([, v]) => v));
        const { data } = await api.get("/schemes", { params });
        setSchemes(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    const debounce = setTimeout(fetchSchemes, 300);
    return () => clearTimeout(debounce);
  }, [filters]);

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-india-navy dark:text-white mb-2">{t("schemes.title")}</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">{t("schemes.subtitle")}</p>

      <div className="grid md:grid-cols-4 gap-4 mb-8">
        <input
          type="search"
          placeholder={t("schemes.searchPlaceholder")}
          value={filters.q}
          onChange={(e) => setFilters({ ...filters, q: e.target.value })}
          className="md:col-span-2 input-field"
        />
        <select value={filters.state} onChange={(e) => setFilters({ ...filters, state: e.target.value })} className="input-field">
          <option value="">{t("schemes.allStates")}</option>
          {INDIAN_STATES.map((s) => (
            <option key={s.value} value={s.value}>{t(`states.${s.key}`)}</option>
          ))}
        </select>
        <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} className="input-field">
          <option value="">{t("schemes.allCategories")}</option>
          {CATEGORIES.map((c) => (
            <option key={c.value} value={c.value}>{t(`categories.${c.key}`)}</option>
          ))}
        </select>
      </div>

      {loading ? (
        <LoadingSkeleton rows={4} />
      ) : schemes.length === 0 ? (
        <div className="text-center py-16 text-slate-500 dark:text-slate-400">{t("schemes.noResults")}</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schemes.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} showApply />
          ))}
        </div>
      )}
    </div>
  );
};

export default Schemes;
