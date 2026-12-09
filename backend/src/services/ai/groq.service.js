import Groq from "groq-sdk";
import { env } from "../../config/env.js";

const client = env.GROQ_API_KEY
  ? new Groq({
      apiKey: env.GROQ_API_KEY,
      timeout: 30000,
      maxRetries: 1,
    })
  : null;

export const generateWithGroq = async (prompt) => {
  if (!client) {
    throw new Error("Groq API key is not configured");
  }

  if (!env.GROQ_MODEL) {
    throw new Error("Groq model is not configured");
  }

  const response = await client.chat.completions.create({
    model: env.GROQ_MODEL,
    messages: [
      {
        role: "system",
        content:
          "You are a professional recruitment email assistant. Never invent candidate or recruiter information.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
    temperature: 0.4,
  });

  const content = response.choices[0]?.message?.content;

  if (!content) {
    throw new Error("Groq returned an empty response");
  }

  return content;
};
