import "server-only";
import crypto from "node:crypto";
import { headers } from "next/headers";

export async function clientIp() {
  const h = await headers();
  return h.get("x-forwarded-for")?.split(",")[0].trim() || h.get("x-real-ip") || "unknown";
}

/** Hash irreversible de la IP (RGPD: no se almacena la IP en claro). */
export function hashIp(ip: string) {
  return crypto.createHash("sha256").update((process.env.IP_HASH_SALT ?? "selfora") + ip).digest("hex").slice(0, 32);
}

const buckets = new Map<string, { count: number; reset: number }>();
/** Limitador en memoria (por instancia). En despliegues multi-instancia, sustituir por Redis. */
export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  b.count++;
  return b.count <= max;
}

/** Comprobaciones antispam comunes: campo trampa + tiempo mínimo de rellenado + Turnstile opcional. */
export async function spamCheck(form: FormData): Promise<boolean> {
  if ((form.get("website_hp") as string)?.length) return false;
  const started = Number(form.get("_ts"));
  if (!Number.isFinite(started) || Date.now() - started < 2500) return false;
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = form.get("cf-turnstile-response");
    if (typeof token !== "string") return false;
    const r = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      body: new URLSearchParams({ secret, response: token }),
    }).then((x) => x.json() as Promise<{ success: boolean }>).catch(() => ({ success: false }));
    return r.success;
  }
  return true;
}

export const newId = (bytes = 9) => crypto.randomBytes(bytes).toString("base64url");
