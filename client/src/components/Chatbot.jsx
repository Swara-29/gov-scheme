import React, { useState } from "react";
import axios from "axios";

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    const res = await axios.post(
      "http://localhost:5000/api/chat",
      { message }
    );
    setReply(res.data.reply);
    setMessage("");
  };

 const startListening = () => {
  const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

  const recognition = new SpeechRecognition();
  recognition.lang = "en-IN";
  recognition.onresult = (event) => {
    setMessage(event.results[0][0].transcript);
  };
  recognition.start();
};

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom right-6 bg-purple-600 text-white px-5 py-3 rounded-full shadow-lg hover:bg-purple-700"
      >
        💬 Chat with Us
      </button>

      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 w-80 bg-white rounded-xl shadow-2xl p-4">
          <h2 className="font-bold text-purple-600 mb-2">
            AI Scheme Assistant 🤖
          </h2>

          <div className="h-32 overflow-y-auto bg-gray-100 p-2 rounded mb-2">
            {reply && <p>{reply}</p>}
          </div>

          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Ask your question..."
            className="border w-full p-2 rounded"
          />

          <button
            onClick={sendMessage}
            className="bg-purple-600 text-white w-full mt-2 py-2 rounded"
          >
            Send
          </button>
          <button
  onClick={startListening}
  className="bg-blue-500 text-white px-3 py-1 rounded mt-2"
>
  🎤 Speak
</button>


        </div>
      )}
    </>
  );
};

export default Chatbot;
