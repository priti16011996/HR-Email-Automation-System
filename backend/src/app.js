import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";

import authRoutes from "./routes/auth.routes.js";
import healthRoutes from "./routes/health.routes.js";

import { notFound, errorHandler } from "./middleware/error.middleware.js";

import { env } from "./config/env.js";

const app = express();

// Security headers
app.use(helmet());

// CORS
app.use(
  cors({
    origin: env.CLIENT_URL,
    credentials: true,
  }),
);

// Body parser
app.use(express.json({ limit: "1mb" }));
app.use(
  express.urlencoded({
    extended: true,
    limit: "1mb",
  }),
);

// General API rate limit
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 200,
  standardHeaders: "draft-8",
  legacyHeaders: false,
});

app.use("/api", apiLimiter);

// Health check
app.use("/api/health", healthRoutes);

// Authentication
app.use("/api/auth", authRoutes);

// Future routes
// app.use("/api/contacts", contactRoutes);
// app.use("/api/profiles", profileRoutes);
// app.use("/api/resumes", resumeRoutes);
// app.use("/api/campaigns", campaignRoutes);
// app.use("/api/ai", aiRoutes);

// Not found
app.use(notFound);

// Global error handler
app.use(errorHandler);

export default app;
