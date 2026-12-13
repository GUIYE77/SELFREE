import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";

/**
 * Webhook de conversiones (postback S2S) para redes de afiliación.
 * GET/POST /api/affiliate/postback?token=…&network=awin&subid=sf123&amount=99.9&commission=5&currency=EUR&txid=ABC
 * `subid` = "sf{clickId}" que añadimos al redirigir desde /go/[id].
 */
async function handle(req: NextRequest) {
  const q = req.nextUrl.searchParams;
  const body = req.method === "POST" ? Object.fromEntries(new URLSearchParams(await req.text())) : {};
  const get = (k: string) => q.get(k) ?? (body as Record<string, string>)[k] ?? null;
  const token = process.env.AFFILIATE_POSTBACK_TOKEN;
  if (!token || get("token") !== token) return NextResponse.json({ ok: false }, { status: 401 });
  const clickId = Number(String(get("subid") ?? "").replace(/^sf/, "")) || null;
  const click = clickId ? db.select().from(schema.clicks).where(eq(schema.clicks.id, clickId)).get() : undefined;
  db.insert(schema.conversions).values({
    network: String(get("network") ?? "unknown").slice(0, 40),
    externalId: get("txid")?.slice(0, 100),
    clickId: click?.id ?? null,
    productId: click?.productId ?? null,
    amount: Number(get("amount")) || null,
    commission: Number(get("commission")) || null,
    currency: get("currency")?.slice(0, 3) ?? null,
  }).run();
  return NextResponse.json({ ok: true });
}
export const GET = handle;
export const POST = handle;
