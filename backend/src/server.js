import app from "./app.js";
import { env } from "./config/env.js";
import {
  connectDatabase,
  disconnectDatabase,
} from "./config/database.js";

let server;
let isShuttingDown = false;

// Graceful shutdown
const shutdown = async (signal) => {
  if (isShuttingDown) return;

  isShuttingDown = true;
  console.log(`${signal} received. Shutting down application...`);

  try {
    // Close HTTP server first
    if (server?.listening) {
      await new Promise((resolve, reject) => {
        server.close((error) => {
          if (error) reject(error);
          else resolve();
        });
      });

      console.log("HTTP server closed.");
    }

    // Disconnect database
    await disconnectDatabase();

    console.log("Application shutdown completed.");
    process.exitCode = 0;
  } catch (error) {
    console.error("Error during shutdown:", error);
    process.exitCode = 1;
  }
};

// Start application
const startServer = async () => {
  try {
    // Database must connect before HTTP server starts
    await connectDatabase();

    if (isShuttingDown) {
      await disconnectDatabase();
      return;
    }

    server = app.listen(env.PORT, () => {
      console.log(
        `ShopSphere API running on http://localhost:${env.PORT}`
      );
      console.log(`Environment: ${env.NODE_ENV}`);
    });

    server.on("error", async (error) => {
      console.error("HTTP server error:", error);
      await shutdown("SERVER_ERROR");
    });
  } catch (error) {
    console.error("Application startup failed:", error);
    process.exitCode = 1;

    try {
      await disconnectDatabase();
    } catch (disconnectError) {
      console.error("Database cleanup failed:", disconnectError);
    }
  }
};

// Process termination signals
process.on("SIGTERM", () => shutdown("SIGTERM"));
process.on("SIGINT", () => shutdown("SIGINT"));

// Start application
startServer();
