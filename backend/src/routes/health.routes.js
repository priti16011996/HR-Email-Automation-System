import express from "express";
import mongoose from "mongoose";

const router = express.Router();

router.get("/", (req, res) => {
  const dbConnected = mongoose.connection.readyState === 1;

  res.status(dbConnected ? 200 : 503).json({
    success: dbConnected,
    message: dbConnected ? "Application is healthy" : "Database is unavailable",

    services: {
      api: "running",
      mongodb: dbConnected ? "connected" : "disconnected",
    },

    timestamp: new Date().toISOString(),
  });
});

export default router;
