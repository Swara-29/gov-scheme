let conversationHistory = [
  {
    role: "system",
    content:
      "You are an AI Government Scheme Assistant. Always give structured responses and respond in user's language.",
  },
];

export const chatWithAI = async (req, res) => {
  conversationHistory.push({
    role: "user",
    content: req.body.message,
  });

  const completion = await groq.chat.completions.create({
    messages: conversationHistory,
    model: "llama-3.1-8b-instant",
  });

  const reply = completion.choices[0].message.content;

  conversationHistory.push({
    role: "assistant",
    content: reply,
  });

  res.json({ reply });
};
