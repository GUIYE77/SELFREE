/**
 * Arranque en producción: si existen ADMIN_EMAIL y ADMIN_PASSWORD y ese usuario aún no existe,
 * lo crea como administrador. Nunca sobrescribe un usuario existente (si cambias la contraseña
 * desde el panel, un reinicio no la revierte).
 */
import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db, schema } from "../src/lib/db";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;
if (!email || !password) {
  console.log("bootstrap-admin: ADMIN_EMAIL/ADMIN_PASSWORD no definidos; se omite.");
} else if (password.length < 12) {
  console.error("bootstrap-admin: ADMIN_PASSWORD debe tener al menos 12 caracteres; se omite.");
} else if (db.select().from(schema.users).where(eq(schema.users.email, email)).get()) {
  console.log(`bootstrap-admin: ${email} ya existe; no se modifica.`);
} else {
  db.insert(schema.users).values({ email, name: process.env.ADMIN_NAME ?? "Admin", role: "admin", passwordHash: bcrypt.hashSync(password, 12) }).run();
  console.log(`bootstrap-admin: administrador ${email} creado.`);
}
