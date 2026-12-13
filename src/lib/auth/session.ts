import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken, type Session } from "./token";
import { can, type Permission } from "./permissions";
import { db, schema } from "@/lib/db";

export async function getSession(): Promise<Session | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  return token ? verifySessionToken(token) : null;
}

/** Exige sesión y permiso. Úsalo al inicio de cada página y acción del panel. */
export async function requirePermission(p: Permission): Promise<Session> {
  const s = await getSession();
  if (!s) redirect("/admin/login");
  if (!can(s.role, p)) redirect("/admin?denied=1");
  return s;
}

export function audit(s: Session, action: string, entity: string, entityId?: string | number) {
  db.insert(schema.auditLog).values({ userId: s.uid, action, entity, entityId: entityId?.toString() }).run();
}
