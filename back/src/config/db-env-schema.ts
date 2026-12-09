import { z } from "zod";

export const dbEnvSchema = z.object({
  DB_HOST: z.string().min(1, "DB_HOSTは1文字以上入力してください"),
  DB_PORT: z.coerce
    .number()
    .int()
    .min(1, "DB_PORTは1以上で設定してください")
    .max(65535, "DB_PORTは65535以下で設定してください")
    .default(3306),
  DB_NAME: z.string().min(1, "DB_NAMEは1文字以上入力してください"),
});
