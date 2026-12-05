import "dotenv/config";
import { z } from "zod";

const envSchema = z.object({
  PORT: z.coerce
    .number()
    .int()
    .min(1, "PORTは1以上で設定してください")
    .max(65535, "PORTは65535以下で設定してください")
    .default(4000),
  DB_HOST: z.string().min(1, "DB_HOSTは1文字以上入力してください"),
  DB_PORT: z.coerce
    .number()
    .int()
    .min(1, "DB_PORTは1以上で設定してください")
    .max(65535, "DB_PORTは65535以下で設定してください")
    .default(3306),
  DB_NAME: z.string().min(1, "DB_NAMEは1文字以上入力してください"),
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
