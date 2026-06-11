import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import api from "../lib/api";
import SchemeCard from "../components/SchemeCard";
import { useToast } from "../context/ToastContext";

const VoiceSearchPage = () => {
  const { t, i18n } = useTranslation();
  const { showToast } = useToast();
  const [query, setQuery] = useState("");
  const [schemes, setSchemes] = useState([]);
  const [listening, setListening] = useState(false);
  const [loading, setLoading] = useState(false);

  const langMap = { en: "en-IN", hi: "hi-IN", mr: "mr-IN", ta: "ta-IN", te: "te-IN", bn: "bn-IN" };
  const speechLang = langMap[i18n.language?.split("-")[0]] || "en-IN";

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      showToast(t("voice.notSupported"), "error");
      return;
    }
    const recognition = new SpeechRecognition();
    recognition.lang = speechLang;
    recognition.interimResults = false;
    setListening(true);
    recognition.onresult = async (event) => {
      const transcript = event.results[0][0].transcript;
      setQuery(transcript);
      setListening(false);
      await searchSchemes(transcript);
    };
    recognition.onerror = () => setListening(false);
    recognition.onend = () => setListening(false);
    recognition.start();
  };

  const searchSchemes = async (q) => {
    if (!q.trim()) return;
    setLoading(true);
    try {
      const { data } = await api.get("/schemes", { params: { q } });
      setSchemes(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-india-navy dark:text-white mb-2">{t("voice.title")}</h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">{t("voice.subtitle")}</p>
      <div className="card text-center mb-8">
        <button
          onClick={startListening}
          disabled={listening}
          className={`w-24 h-24 rounded-full text-4xl mx-auto flex items-center justify-center transition-all ${
            listening ? "bg-red-500 animate-pulse text-white" : "bg-gradient-to-br from-saffron to-india-green text-white hover:scale-105 shadow-lg"
          }`}
        >
          🎤
        </button>
        <p className="mt-4 text-slate-600 dark:text-slate-400">{listening ? t("voice.listening") : t("voice.tapMic")}</p>
        {query && <p className="mt-2 text-lg font-medium text-india-navy dark:text-white">&ldquo;{query}&rdquo;</p>}
      </div>
      {loading && <p className="text-center text-slate-500">{t("voice.searching")}</p>}
      {schemes.length > 0 && (
        <div className="grid md:grid-cols-2 gap-6">
          {schemes.map((s) => <SchemeCard key={s.id} scheme={s} />)}
        </div>
      )}
    </div>
  );
};

export default VoiceSearchPage;
