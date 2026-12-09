import { defineConfig } from "drizzle-kit";
import { migrationEnv } from "./src/config/migration-env.js";

export default defineConfig({
  out: "./drizzle",
  schema: "./src/db/schema.ts",
  dialect: "mysql",
  dbCredentials: {
    host: migrationEnv.DB_HOST,
    port: migrationEnv.DB_PORT,
    user: migrationEnv.DB_MIGRATE_USER,
    password: migrationEnv.DB_MIGRATE_PASSWORD,
    database: migrationEnv.DB_NAME,
  },
});
