import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { migrate } from "drizzle-orm/better-sqlite3/migrator";
import fs from "node:fs";
import path from "node:path";
import * as schema from "./schema";

const dbPath = process.env.DATABASE_PATH ?? path.join(process.cwd(), "data", "selfora.db");

function open() {
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const sqlite = new Database(dbPath);
  sqlite.pragma("journal_mode = WAL");
  sqlite.pragma("foreign_keys = ON");
  sqlite.pragma("busy_timeout = 5000");
  const db = drizzle(sqlite, { schema });
  // Aplica migraciones pendientes al arrancar (idempotente).
  const migrationsFolder = path.join(process.cwd(), "drizzle");
  if (fs.existsSync(migrationsFolder)) migrate(db, { migrationsFolder });
  return { db, sqlite };
}

const g = globalThis as unknown as { __selforaDb?: ReturnType<typeof open> };
const conn = g.__selforaDb ?? (g.__selforaDb = open());

export const db = conn.db;
export const sqlite = conn.sqlite;
export { schema };
