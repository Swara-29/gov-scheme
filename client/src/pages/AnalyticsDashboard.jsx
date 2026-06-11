import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import api from "../lib/api";
import StatCard from "../components/ui/StatCard";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";

const AnalyticsDashboard = () => {
  const { t } = useTranslation();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/analytics");
        setStats(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
    const interval = setInterval(fetchStats, 10000);
    return () => clearInterval(interval);
  }, []);

  if (loading) return <LoadingSkeleton rows={3} />;

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-india-navy dark:text-white mb-2">{t("analytics.title")}</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">{t("analytics.subtitle")}</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <StatCard icon="👥" label={t("analytics.totalUsers")} value={stats?.totalUsers ?? "—"} color="orange" />
        <StatCard icon="🔍" label={t("analytics.eligibilityChecks")} value={stats?.schemeSearches ?? "—"} color="green" />
        <StatCard icon="⭐" label={t("analytics.popularScheme")} value={stats?.popularScheme?.split(" ").slice(0, 3).join(" ") ?? "—"} color="blue" />
      </div>
      {stats?.applicationsByStatus && (
        <div className="card">
          <h2 className="text-lg font-semibold text-india-navy dark:text-white mb-4">{t("analytics.statusBreakdown")}</h2>
          <div className="grid grid-cols-3 gap-4 text-center">
            {Object.entries(stats.applicationsByStatus).map(([status, count]) => (
              <div key={status} className="p-4 bg-saffron/5 dark:bg-slate-900/50 rounded-xl">
                <p className="text-2xl font-bold">{count}</p>
                <p className="text-sm text-slate-500 capitalize">{t(`common.${status}`)}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AnalyticsDashboard;
