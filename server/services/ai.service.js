import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export const getAIExplanation = async (userData, schemes) => {
  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: "system",
        content: `
You are an Indian Government Scheme Expert.

Respond in this format:

1. Scheme Name:
2. Why Eligible:
3. Benefits:
4. Required Documents:
5. Application Process:
6. Official Link:
7. Simple Explanation:

Detect user's language and respond in same language.
        `,
      },
      {
        role: "user",
        content: `
User Data:
${JSON.stringify(userData)}

Eligible Schemes:
${schemes.join(", ")}
        `,
      },
    ],
    model: "llama-3.1-8b-instant",
  });

  return completion.choices[0].message.content;
};
