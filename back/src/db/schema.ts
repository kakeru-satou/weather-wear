import { int, mysqlTable, varchar } from "drizzle-orm/mysql-core";

// ⑤-2 の動作確認用（マイグレーション → API → 画面に値が出るかを確かめるだけ）。
// ⑥-1 認証の PR で users を作るときに消す。
export const sampleTable = mysqlTable("samples", {
  id: int().primaryKey().autoincrement(),
  message: varchar({ length: 100 }).notNull(),
});

// ⑥-1 認証の PR で使う（④ の設計どおり）。⑤ では作らないのでコメントアウト。
// export const userTable = mysqlTable("users", {
//   id: int().primaryKey().autoincrement(),
//   name: varchar({ length: 50 }).notNull(),
//   email: varchar({ length: 254 }).notNull().unique(),
//   password_hash: varchar({ length: 255 }).notNull(),
// });
