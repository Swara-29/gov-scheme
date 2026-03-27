import express from "express";
import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    console.log("Incoming message:", req.body);

    if (!req.body.message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a helpful Indian government scheme assistant. Give short and clear answers.",
        },
        {
          role: "user",
          content: req.body.message,
        },
      ],
      model: "llama-3.1-8b-instant",

    });

    res.json({
      reply: chatCompletion.choices[0].message.content,
    });
  } catch (error) {
    console.error("🔥 GROQ ERROR:", error.response?.data || error.message);
    res.status(500).json({
      error: error.response?.data || error.message,
    });
  }
});

export default router;
