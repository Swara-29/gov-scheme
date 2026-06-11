import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const { t } = useTranslation();
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || t("register.failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-2xl font-bold text-india-navy dark:text-white mb-2">{t("register.title")}</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">{t("register.subtitle")}</p>
        {error && <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-700 rounded-lg text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" placeholder={t("register.name")} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" required />
          <input type="email" placeholder={t("register.email")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" required />
          <input type="password" placeholder={t("register.password")} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field" minLength={6} required />
          <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? t("register.creating") : t("register.submit")}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          {t("register.hasAccount")}{" "}
          <Link to="/login" className="text-saffron font-semibold hover:underline">{t("register.signIn")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
