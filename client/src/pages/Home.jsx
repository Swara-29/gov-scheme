import React, { useState } from "react";
import axios from "axios";
import Results from "../components/Results";
import Chatbot from "../components/Chatbot";
import { useTranslation } from "react-i18next";
import i18n from "../i18n";

const Home = () => {
  const { t } = useTranslation();

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    income: "",
    category: "",
    occupation: "",
  });

  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSubmitted(true);

    try {
      const res = await axios.post(
        "http://localhost:5000/api/schemes/check",
        {
          ...formData,
          age: Number(formData.age),
          income: Number(formData.income),
        }
      );

      setSchemes(res.data);
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white/90 backdrop-blur-lg p-8 rounded-2xl shadow-2xl">
      <div className="bg-white p-8 rounded-xl shadow-lg">

        {/* Language Selector */}
        <select
          onChange={(e) => i18n.changeLanguage(e.target.value)}
          className="mb-4 p-2 rounded border"
        >
          <option value="en">English</option>
          <option value="hi">Hindi</option>
          <option value="mr">Marathi</option>
          <option value="ta">Tamil</option>
          <option value="te">Telugu</option>
          <option value="bn">Bengali</option>
        </select>

        <h1 className="text-3xl font-bold text-center text-purple-600 mb-6">
          {t("title")}
        </h1>

        {/* Form */}
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <input
            type="number"
            name="income"
            placeholder="Annual Income"
            onChange={handleChange}
            className="border p-3 rounded"
            required
          />

          <select
            name="category"
            onChange={handleChange}
            className="border p-3 rounded"
            required
          >
            <option value="">Select Category</option>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>

          <select
            name="occupation"
            onChange={handleChange}
            className="border p-3 rounded col-span-2"
            required
          >
            <option value="">Select Occupation</option>
            <option value="Student">Student</option>
            <option value="Farmer">Farmer</option>
            <option value="Business">Business</option>
          </select>

          <button
            type="submit"
            disabled={loading}
            className="col-span-2 bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition"
          >
            {loading ? "Checking..." : t("submit")}
          </button>
        </form>
      </div>

      {/* Results Section */}
      {submitted && (
        <div className="mt-10">
          {schemes.length > 0 ? (
            <Results schemes={schemes} />
          ) : (
            !loading && (
              <div className="text-center text-red-500 text-lg">
                No eligible schemes found.
              </div>
            )
          )}
        </div>
      )}

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
};

export default Home;
