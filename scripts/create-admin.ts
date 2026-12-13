/** Uso: npm run admin:create -- email@dominio.com "Nombre" [admin|editor|sales]  (la contraseña se pide por ADMIN_PASSWORD o se genera) */
import bcrypt from "bcryptjs";
import crypto from "node:crypto";
import { db, schema } from "../src/lib/db";

const [email, name = "Admin", role = "admin"] = process.argv.slice(2);
if (!email || !["admin", "editor", "sales"].includes(role)) {
  console.error('Uso: npm run admin:create -- email "Nombre" [admin|editor|sales]');
  process.exit(1);
}
const password = process.env.ADMIN_PASSWORD ?? crypto.randomBytes(12).toString("base64url");
if (password.length < 12) { console.error("La contraseña debe tener al menos 12 caracteres"); process.exit(1); }
const passwordHash = bcrypt.hashSync(password, 12);
db.insert(schema.users).values({ email: email.toLowerCase(), name, role: role as "admin", passwordHash })
  .onConflictDoUpdate({ target: schema.users.email, set: { passwordHash, role: role as "admin", name, active: true } }).run();
console.log(`Usuario ${email} (${role}) listo.${process.env.ADMIN_PASSWORD ? "" : ` Contraseña generada: ${password}`}`);
