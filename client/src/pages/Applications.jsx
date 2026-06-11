import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import api from "../lib/api";
import { useAuth } from "../context/AuthContext";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";

const Applications = () => {
  const { t } = useTranslation();
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApps = async () => {
      try {
        const params = user?.id ? { userId: user.id } : {};
        const { data } = await api.get("/applications", { params });
        setApplications(Array.isArray(data) ? data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchApps();
  }, [user]);

  if (loading) return <LoadingSkeleton rows={3} />;

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-india-navy dark:text-white mb-2">{t("applications.title")}</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">{t("applications.subtitle")}</p>

      {applications.length === 0 ? (
        <div className="text-center py-16 card">
          <span className="text-5xl block mb-4">📋</span>
          <p className="text-slate-600 dark:text-slate-400 mb-4">{t("applications.empty")}</p>
          <Link to="/schemes" className="btn-primary inline-block">{t("common.browseSchemes")}</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {applications.map((app) => (
            <div key={app.id} className="card flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-lg text-slate-800 dark:text-white">{app.schemeName}</h3>
                <p className="text-sm text-slate-500">{t("applications.appliedOn")} {new Date(app.createdAt).toLocaleDateString()}</p>
              </div>
              <span className="px-4 py-1.5 rounded-full text-sm font-semibold capitalize bg-saffron/10 text-saffron dark:bg-saffron/20">
                {t(`common.${app.status}`, { defaultValue: app.status })}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Applications;
