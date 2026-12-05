import { serve } from "@hono/node-server";
import { sql } from "drizzle-orm";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { db } from "./db/db.js";

const app = createApp();
const hostname = "127.0.0.1";
const port = env.PORT;

try {
  await db.execute(sql`SELECT 1`);
} catch (error) {
  console.error("DBとの接続に失敗しました", error);

  process.exit(1);
}

serve(
  {
    fetch: app.fetch,
    port,
    hostname,
  },
  (info) => {
    console.log(`Server is running on http://${hostname}:${info.port}`);
  },
);
