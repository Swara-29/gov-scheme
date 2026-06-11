import React, { useState, useRef, useEffect } from "react";
import { useTranslation } from "react-i18next";
import api from "../lib/api";

const Chatbot = () => {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);
  const initialized = useRef(false);

  useEffect(() => {
    if (!initialized.current) {
      setMessages([{ role: "bot", text: t("chat.greeting") }]);
      initialized.current = true;
    }
  }, [t]);

  useEffect(() => {
    if (messages.length === 1 && messages[0].role === "bot") {
      setMessages([{ role: "bot", text: t("chat.greeting") }]);
    }
  }, [i18n.language, t]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages((m) => [...m, { role: "user", text: userMsg }]);
    setLoading(true);
    try {
      const { data } = await api.post("/chat", { message: userMsg });
      setMessages((m) => [...m, { role: "bot", text: data.reply }]);
    } catch {
      setMessages((m) => [...m, { role: "bot", text: t("chat.error") }]);
    } finally {
      setLoading(false);
    }
  };

  const langMap = { en: "en-IN", hi: "hi-IN", mr: "mr-IN", ta: "ta-IN", te: "te-IN", bn: "bn-IN" };

  const startListening = () => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;
    const recognition = new SpeechRecognition();
    recognition.lang = langMap[i18n.language?.split("-")[0]] || "en-IN";
    recognition.onresult = (e) => setInput(e.results[0][0].transcript);
    recognition.start();
  };

  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-br from-saffron to-india-green text-white rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center text-2xl border-2 border-white" aria-label="Chat">
        {open ? "✕" : "💬"}
      </button>
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-saffron/20 flex flex-col overflow-hidden">
          <div className="bg-gradient-to-r from-saffron to-india-green px-4 py-3 text-white">
            <h2 className="font-bold">{t("chat.title")}</h2>
            <p className="text-xs text-white/80">{t("chat.subtitle")}</p>
          </div>
          <div className="flex-1 h-72 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[85%] px-3 py-2 rounded-2xl text-sm ${msg.role === "user" ? "bg-saffron text-white rounded-br-sm" : "bg-saffron/10 text-slate-800 dark:text-slate-200 rounded-bl-sm"}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && <div className="flex gap-1 px-3"><span className="w-2 h-2 bg-saffron rounded-full animate-bounce" /><span className="w-2 h-2 bg-saffron rounded-full animate-bounce [animation-delay:0.1s]" /><span className="w-2 h-2 bg-saffron rounded-full animate-bounce [animation-delay:0.2s]" /></div>}
            <div ref={bottomRef} />
          </div>
          <div className="p-3 border-t border-saffron/20 flex gap-2">
            <button onClick={startListening} className="p-2 text-saffron" title="Voice">🎤</button>
            <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && sendMessage()} placeholder={t("chat.placeholder")} className="flex-1 px-3 py-2 text-sm bg-saffron/5 rounded-xl outline-none focus:ring-2 focus:ring-saffron" />
            <button onClick={sendMessage} disabled={loading} className="px-4 py-2 bg-gradient-to-r from-saffron to-india-green text-white rounded-xl text-sm font-semibold disabled:opacity-50">{t("chat.send")}</button>
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
