import { env } from "../../config/env.js";

import { generateWithOpenAI } from "./openai.service.js";

import { generateWithGemini } from "./gemini.service.js";

const providers = {
  openai: generateWithOpenAI,
  gemini: generateWithGemini,
};

export const generateAIResponse = async (prompt) => {
  const primary = env.AI_PRIMARY_PROVIDER;

  const secondary = primary === "openai" ? "gemini" : "openai";

  const errors = [];

  // Primary provider
  try {
    const content = await providers[primary](prompt);

    return {
      content,
      provider: primary,
      fallbackUsed: false,
    };
  } catch (error) {
    errors.push({
      provider: primary,
      message: error.message,
    });

    console.error(`${primary} failed:`, error.message);
  }

  // Secondary provider
  if (env.AI_FALLBACK_ENABLED) {
    try {
      const content = await providers[secondary](prompt);

      return {
        content,
        provider: secondary,
        fallbackUsed: true,
      };
    } catch (error) {
      errors.push({
        provider: secondary,
        message: error.message,
      });

      console.error(`${secondary} failed:`, error.message);
    }
  }

  const error = new Error("All configured AI providers failed");

  error.details = errors;

  throw error;
};
