import "dotenv/config";
import { z } from "zod";
import { dbEnvSchema } from "./db-env-schema.js";

const envSchema = dbEnvSchema.extend({
  PORT: z.coerce
    .number()
    .int()
    .min(1, "PORTは1以上で設定してください")
    .max(65535, "PORTは65535以下で設定してください")
    .default(4000),
  DB_USER: z.string().min(1, "DB_USERは1文字以上入力してください"),
  DB_PASSWORD: z.string().min(1, "DB_PASSWORDは1文字以上入力してください"),
});

const result = envSchema.safeParse(process.env);
if (!result.success) {
  const message = result.error.issues
    .map((issue) => `${issue.path.join(".")}: ${issue.message}`)
    .join("\n");

  console.error(message);
  process.exit(1);
}

export const env = result.data;
