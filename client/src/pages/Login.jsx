import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { t } = useTranslation();
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || t("login.failed"));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto">
      <div className="card">
        <h1 className="text-2xl font-bold text-india-navy dark:text-white mb-2">{t("login.title")}</h1>
        <p className="text-slate-500 dark:text-slate-400 mb-6">{t("login.subtitle")}</p>
        {error && <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/30 text-red-700 dark:text-red-300 rounded-lg text-sm">{error}</div>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="email" placeholder={t("login.email")} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" required />
          <input type="password" placeholder={t("login.password")} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="input-field" required />
          <button type="submit" disabled={loading} className="btn-primary w-full">{loading ? t("login.signingIn") : t("login.submit")}</button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          {t("login.noAccount")}{" "}
          <Link to="/register" className="text-saffron font-semibold hover:underline">{t("login.register")}</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
