import React, { useState } from "react";
import api from "../lib/api";
import Results from "../components/Results";
import Chatbot from "../components/Chatbot";
import Hero from "../components/Hero";
import LoadingSkeleton from "../components/ui/LoadingSkeleton";
import { useTranslation } from "react-i18next";
import { INDIAN_STATES, CATEGORIES, OCCUPATIONS, GENDERS } from "../data/indianStates";

const Home = () => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    income: "",
    category: "",
    occupation: "",
    state: "Maharashtra",
    gender: "All",
  });
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const ageNum = Number(formData.age);
    const incomeNum = Number(formData.income);

    if (!formData.category || !formData.occupation) {
      setError(t("home.errCategory"));
      return;
    }
    if (!formData.age || Number.isNaN(ageNum) || ageNum < 1) {
      setError(t("home.errAge"));
      return;
    }
    if (formData.income === "" || Number.isNaN(incomeNum) || incomeNum < 0) {
      setError(t("home.errIncome"));
      return;
    }

    setLoading(true);
    setSubmitted(true);
    try {
      const { data } = await api.post("/schemes/check", {
        name: formData.name,
        age: ageNum,
        income: incomeNum,
        category: formData.category,
        occupation: formData.occupation,
        state: formData.state,
        gender: formData.gender,
      });
      setSchemes(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.response?.data?.error || t("home.errServer"));
      setSubmitted(false);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto">
      <Hero />
      <section id="eligibility" className="card mb-10">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-india-navy dark:text-white">{t("home.title")}</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">{t("home.formSubtitle")}</p>
        </div>

        <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
          <input type="text" name="name" placeholder={t("home.fullName")} value={formData.name} onChange={handleChange} className="input-field" required />
          <input type="number" name="age" placeholder={t("home.age")} min="1" max="100" value={formData.age} onChange={handleChange} className="input-field" required />
          <input type="number" name="income" placeholder={t("home.income")} min="0" value={formData.income} onChange={handleChange} className="input-field" required />
          <select name="gender" value={formData.gender} onChange={handleChange} className="input-field">
            {GENDERS.map((g) => (
              <option key={g.value} value={g.value}>{t(`genders.${g.key}`)}</option>
            ))}
          </select>
          <select name="category" value={formData.category} onChange={handleChange} className="input-field" required>
            <option value="" disabled>{t("home.category")}</option>
            {CATEGORIES.map((c) => (
              <option key={c.value} value={c.value}>{t(`categories.${c.key}`)}</option>
            ))}
          </select>
          <select name="state" value={formData.state} onChange={handleChange} className="input-field">
            {INDIAN_STATES.map((s) => (
              <option key={s.value} value={s.value}>{t(`states.${s.key}`)}</option>
            ))}
          </select>
          <select name="occupation" value={formData.occupation} onChange={handleChange} className="input-field sm:col-span-2" required>
            <option value="" disabled>{t("home.occupation")}</option>
            {OCCUPATIONS.map((o) => (
              <option key={o.value} value={o.value}>{t(`occupations.${o.key}`)}</option>
            ))}
          </select>
          <button type="submit" disabled={loading} className="btn-primary sm:col-span-2">
            {loading ? t("home.checking") : t("home.submit")}
          </button>
        </form>
        {error && <p className="mt-4 text-red-600 dark:text-red-400 text-sm">{error}</p>}
      </section>

      {submitted && (
        <div className="mb-10">
          {loading ? <LoadingSkeleton rows={3} /> : <Results schemes={schemes} />}
        </div>
      )}
      <Chatbot />
    </div>
  );
};

export default Home;
