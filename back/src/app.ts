import { Hono } from "hono";
import { db } from "./db/db.js";
import { sampleTable } from "./db/schema.js";

export function createApp() {
  const app = new Hono().basePath("/api");

  app.onError((err, c) => {
    console.error(err);
    return c.json(
      {
        message: "サーバーでエラーが発生しました",
      },
      500,
    );
  });

  return app.route("/health", createHealthApp()).route("/samples", createSampleApp());
}

function createHealthApp() {
  const app = new Hono();

  return app.get("/", (c) => {
    return c.json({
      status: "ok",
    });
  });
}

function createSampleApp() {
  const app = new Hono();

  return app.get("/", async (c) => {
    const samples = await db.select().from(sampleTable);
    return c.json({
      samples,
    });
  });
}

export type AppType = ReturnType<typeof createApp>;
