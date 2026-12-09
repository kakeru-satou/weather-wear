import "dotenv/config";
import { z } from "zod";
import { dbEnvSchema } from "./db-env-schema.js";

const migrationEnvSchema = dbEnvSchema.extend({
  DB_MIGRATE_USER: z.string().min(1, "DB_MIGRATE_USERは1文字以上入力してください"),
  DB_MIGRATE_PASSWORD: z.string().min(1, "DB_MIGRATE_PASSWORDは1文字以上入力してください"),
});

const result = migrationEnvSchema.safeParse(process.env);
if (!result.success) {
  const message = result.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("\n");

  console.error(message);
  process.exit(1);
}

export const migrationEnv = result.data;
