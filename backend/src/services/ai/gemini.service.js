import { GoogleGenAI } from "@google/genai";
import { env } from "../../config/env.js";

const client = env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: env.GEMINI_API_KEY,
    })
  : null;

export const generateWithGemini = async (prompt) => {
  if (!client) {
    throw new Error("Gemini API key is not configured");
  }

  if (!env.GEMINI_MODEL) {
    throw new Error("Gemini model is not configured");
  }

  const response = await client.interactions.create({
    model: env.GEMINI_MODEL,
    input: prompt,
  });

  if (!response.output_text) {
    throw new Error("Gemini returned an empty response");
  }

  return response.output_text;
};
