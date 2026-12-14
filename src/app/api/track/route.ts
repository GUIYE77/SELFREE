import { NextResponse, type NextRequest } from "next/server";
import { db, schema } from "@/lib/db";
import { hashIp, rateLimit } from "@/lib/security";
import { isLocale } from "@/lib/i18n/config";
import { marketFor } from "@/lib/amazon";

const BOT = /bot|crawl|spider|slurp|preview|headless|lighthouse|monitor|curl|wget|python|axios|node-fetch/i;

/**
 * Page view counter (own analytics, no cookies). Called by <PageviewTracker /> with sendBeacon.
 * Stores path, language, shopping country, referring site, device type and a daily
 * non-reversible visitor hash: no IP, no identifier that persists across days.
 */
export async function POST(req: NextRequest) {
  const ua = req.headers.get("user-agent") ?? "";
  if (!ua || BOT.test(ua)) return new NextResponse(null, { status: 204 });
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!rateLimit(`pv:${ip}`, 120, 60_000)) return new NextResponse(null, { status: 204 });

  let body: { path?: unknown; referrer?: unknown } = {};
  try {
    body = JSON.parse(await req.text());
  } catch {
    return new NextResponse(null, { status: 204 });
  }
  const path = typeof body.path === "string" ? body.path.split("?")[0].slice(0, 200) : "";
  if (!path.startsWith("/") || path.startsWith("/admin")) return new NextResponse(null, { status: 204 });
  const first = path.split("/")[1];
  const lang = isLocale(first) ? first : "en";

  let referrer: string | null = null;
  if (typeof body.referrer === "string" && body.referrer) {
    try {
      const host = new URL(body.referrer).hostname.replace(/^www\./, "");
      if (host && host !== req.nextUrl.hostname.replace(/^www\./, "")) referrer = host.slice(0, 100);
    } catch {
      /* referrer inválido: se ignora */
    }
  }
  const device = /ipad|tablet/i.test(ua) ? "tablet" : /mobi|android|iphone/i.test(ua) ? "mobile" : "desktop";
  const day = new Date().toISOString().slice(0, 10);

  try {
    db.insert(schema.pageviews)
      .values({ path, lang, market: marketFor(req.headers, lang), referrer, device, visitorHash: hashIp(`${ip}|${ua}|${day}`) })
      .run();
  } catch {
    /* la analítica nunca debe romper nada */
  }
  return new NextResponse(null, { status: 204 });
}
