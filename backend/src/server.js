import app from "./app.js";

import { connectDB } from "./config/db.js";

import { env } from "./config/env.js";

const startServer = async () => {
  try {
    await connectDB();

    const server = app.listen(env.PORT, () => {
      console.log(`Server running on port ${env.PORT}`);

      console.log(`Environment: ${env.NODE_ENV}`);
    });

    const shutdown = (signal) => {
      console.log(`${signal} received. Closing server...`);

      server.close(async () => {
        const mongoose = await import("mongoose");

        await mongoose.default.disconnect();

        process.exit(0);
      });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
  } catch (error) {
    console.error("Application startup failed:", error);

    process.exit(1);
  }
};

startServer();
