import dotenv from "dotenv";
import Joi from "joi";

dotenv.config();

const envSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid("development", "production", "test")
    .default("development"),

  PORT: Joi.number().default(5000),

  MONGODB_URI: Joi.string().required(),

  CLIENT_URL: Joi.string().uri().required(),

  JWT_SECRET: Joi.string().min(32).required(),

  JWT_EXPIRES_IN: Joi.string().default("7d"),

  GROQ_API_KEY: Joi.string().allow("").default(""),
  GROQ_MODEL: Joi.string().allow("").default(""),

  OPENAI_API_KEY: Joi.string().allow("").default(""),
  OPENAI_MODEL: Joi.string().allow("").default(""),

  GEMINI_API_KEY: Joi.string().allow("").default(""),
  GEMINI_MODEL: Joi.string().allow("").default(""),

  AI_PRIMARY_PROVIDER: Joi.string()
    .valid("groq", "openai", "gemini")
    .default("groq"),
  AI_FALLBACK_ENABLED: Joi.boolean().default(true),

  REDIS_URL: Joi.string().default("redis://127.0.0.1:6379"),
}).unknown();

const { error, value } = envSchema.validate(process.env, {
  abortEarly: false,
  convert: true,
});

if (error) {
  throw new Error(`Environment configuration error: ${error.message}`);
}

export const env = value;
