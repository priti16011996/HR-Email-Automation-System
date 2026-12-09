import OpenAI from "openai";
import { env } from "../../config/env.js";

const client = env.OPENAI_API_KEY
  ? new OpenAI({
      apiKey: env.OPENAI_API_KEY,
      timeout: 30000,
      maxRetries: 1,
    })
  : null;

export const generateWithOpenAI = async (prompt) => {
  if (!client) {
    throw new Error("OpenAI API key is not configured");
  }

  if (!env.OPENAI_MODEL) {
    throw new Error("OpenAI model is not configured");
  }

  const response = await client.responses.create({
    model: env.OPENAI_MODEL,
    input: prompt,
  });

  if (!response.output_text) {
    throw new Error("OpenAI returned an empty response");
  }

  return response.output_text;
};
