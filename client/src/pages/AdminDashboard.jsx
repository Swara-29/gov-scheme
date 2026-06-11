import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import api from "../lib/api";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";

const AdminDashboard = () => {
  const { t } = useTranslation();
  const [schemes, setSchemes] = useState([]);
  const [applications, setApplications] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [schemeName, setSchemeName] = useState("");
  const [schemeDesc, setSchemeDesc] = useState("");
  const [activeTab, setActiveTab] = useState("applications");

  const fetchAll = async () => {
    try {
      const [schemesRes, appsRes, usersRes] = await Promise.all([
        api.get("/admin/schemes"),
        api.get("/admin/applications"),
        api.get("/admin/users/pending"),
      ]);
      setSchemes(Array.isArray(schemesRes.data) ? schemesRes.data : []);
      setApplications(Array.isArray(appsRes.data) ? appsRes.data : []);
      setUsers(Array.isArray(usersRes.data) ? usersRes.data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleAddScheme = async (e) => {
    e.preventDefault();
    await api.post("/admin/schemes", { name: schemeName, description: schemeDesc });
    setSchemeName("");
    setSchemeDesc("");
    setShowForm(false);
    fetchAll();
  };

  const handleAppStatus = async (id, status) => {
    await api.patch(`/admin/applications/${id}`, { status });
    fetchAll();
  };

  if (loading) return <LoadingSkeleton rows={4} />;

  const tabs = [
    { id: "applications", label: `${t("admin.applications")} (${applications.length})` },
    { id: "schemes", label: `${t("admin.schemes")} (${schemes.length})` },
    { id: "users", label: `${t("admin.users")} (${users.length})` },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold text-india-navy dark:text-white mb-6">{t("admin.title")}</h1>
      <div className="flex gap-2 mb-6 flex-wrap">
        {tabs.map((tab) => (
          <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`px-4 py-2 rounded-xl text-sm font-medium transition ${activeTab === tab.id ? "bg-gradient-to-r from-saffron to-india-green text-white" : "bg-saffron/10 text-india-navy dark:text-slate-300"}`}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === "applications" && (
        <div className="card space-y-3">
          {applications.length === 0 ? <p className="text-slate-500">{t("admin.noApplications")}</p> : applications.map((app) => (
            <div key={app.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-saffron/5 rounded-xl">
              <div>
                <p className="font-semibold">{app.schemeName}</p>
                <p className="text-sm text-slate-500">{app.userName}</p>
              </div>
              <div className="flex gap-2">
                {app.status === "pending" && (
                  <>
                    <button onClick={() => handleAppStatus(app.id, "approved")} className="px-3 py-1 bg-india-green text-white rounded-lg text-sm">{t("common.approve")}</button>
                    <button onClick={() => handleAppStatus(app.id, "rejected")} className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm">{t("common.reject")}</button>
                  </>
                )}
                {app.status !== "pending" && <span className="px-3 py-1 rounded-lg text-sm capitalize">{t(`common.${app.status}`)}</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === "schemes" && (
        <div className="card">
          <button onClick={() => setShowForm(!showForm)} className="btn-primary mb-4">{showForm ? t("admin.cancel") : `+ ${t("admin.addScheme")}`}</button>
          {showForm && (
            <form onSubmit={handleAddScheme} className="space-y-3 mb-6">
              <input value={schemeName} onChange={(e) => setSchemeName(e.target.value)} placeholder={t("admin.schemeName")} className="input-field" required />
              <textarea value={schemeDesc} onChange={(e) => setSchemeDesc(e.target.value)} placeholder={t("admin.schemeDesc")} className="input-field" required />
              <button type="submit" className="btn-primary">{t("admin.saveScheme")}</button>
            </form>
          )}
          {schemes.map((s) => (
            <div key={s.id} className="p-3 border-b border-saffron/10 last:border-0">
              <p className="font-semibold">{s.name}</p>
              <p className="text-sm text-slate-500">{s.description}</p>
            </div>
          ))}
        </div>
      )}

      {activeTab === "users" && (
        <div className="card space-y-3">
          {users.length === 0 ? <p className="text-slate-500">{t("admin.noUsers")}</p> : users.map((u) => (
            <div key={u.id} className="flex justify-between items-center p-3 bg-saffron/5 rounded-xl">
              <span>{u.name} ({u.email})</span>
              <div className="flex gap-2">
                <button onClick={() => api.put(`/admin/users/approve/${u.id}`).then(fetchAll)} className="px-3 py-1 bg-india-green text-white rounded-lg text-sm">{t("common.approve")}</button>
                <button onClick={() => api.put(`/admin/users/reject/${u.id}`).then(fetchAll)} className="px-3 py-1 bg-red-500 text-white rounded-lg text-sm">{t("common.reject")}</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
