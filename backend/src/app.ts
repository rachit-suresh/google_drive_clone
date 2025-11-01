import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { swagger } from "@elysiajs/swagger";

import { authRoutes } from "./routes/auth.routes";
import { authMiddleware } from "./middleware/auth.middleware";

export const app = new Elysia()
  .use(cors())
  .use(
    swagger({
      documentation: {
        info: {
          title: "Google Drive Clone API",
          version: "2.0.0",
        },
      },
    })
  )

  .get("/health", () => ({
    status: "ok",
    timestamp: new Date().toISOString(),
  }))

  .group(
    "/api",
    (app) => app.use(authRoutes)
    // Add other routes here with authMiddleware
  );
