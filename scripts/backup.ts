/** Copia de seguridad en caliente de SQLite (API de backup online). Programar con cron, p. ej. diaria. */
import fs from "node:fs";
import path from "node:path";
import { sqlite } from "../src/lib/db";

const dir = process.env.BACKUP_DIR ?? path.join(process.cwd(), "backups");
const keep = Number(process.env.BACKUP_KEEP ?? 14);
fs.mkdirSync(dir, { recursive: true });
const file = path.join(dir, `selfora-${new Date().toISOString().replace(/[:.]/g, "-")}.db`);
await sqlite.backup(file);
const old = fs.readdirSync(dir).filter((f) => f.startsWith("selfora-") && f.endsWith(".db")).sort().reverse().slice(keep);
for (const f of old) fs.unlinkSync(path.join(dir, f));
console.log(`Backup: ${file} (se conservan ${keep})`);
