import React from "react";

function VoiceSearch({ setInput }) {

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window)) {
      alert("Speech recognition not supported in this browser");
      return;
    }

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-IN";
    recognition.interimResults = false;
    recognition.continuous = false;

    recognition.start();

    recognition.onresult = (event) => {
      const transcript = event.results[0][0].transcript;
      setInput(transcript);
    };

    recognition.onerror = (event) => {
      console.error("Speech recognition error:", event.error);
    };
  };

  return (
    <button
      onClick={startListening}
      className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
    >
      🎤 Speak
    </button>
  );
}

export default VoiceSearch;
