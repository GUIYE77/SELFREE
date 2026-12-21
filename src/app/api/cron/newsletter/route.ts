import { NextResponse, type NextRequest } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { buildMonthly, currentPeriod, sendMonthlyNewsletter } from "@/lib/newsletter-send";
import { sendEmail } from "@/lib/email";

export const dynamic = "force-dynamic";

function authorized(req: NextRequest) {
  const secret = process.env.CRON_SECRET ?? "";
  const got = (req.headers.get("authorization") ?? "").replace(/^Bearer\s+/i, "");
  if (secret.length < 16 || got.length !== secret.length) return false;
  return timingSafeEqual(Buffer.from(got), Buffer.from(secret));
}

/**
 * Boletín mensual. Protegido con CRON_SECRET (cabecera Authorization: Bearer …).
 *  - POST                       → envía el boletín del mes actual a quien aún no lo tenga.
 *  - POST ?test=email&lang=es   → manda solo una prueba a ese email (no cuenta como enviado).
 *  - GET  ?lang=es              → vista previa en HTML, sin enviar.
 *  - ?period=AAAA-MM            → otro mes (para previsualizar o reenviar).
 */
export async function GET(req: NextRequest) {
  if (!authorized(req)) return new NextResponse("Unauthorized", { status: 401 });
  const sp = req.nextUrl.searchParams;
  const mail = buildMonthly(sp.get("period") ?? currentPeriod(), sp.get("lang") ?? "es");
  if (!mail) return new NextResponse("Guide not found", { status: 404 });
  return new NextResponse(mail.html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}

export async function POST(req: NextRequest) {
  if (!authorized(req)) return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  const sp = req.nextUrl.searchParams;
  const period = sp.get("period") ?? currentPeriod();
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(period)) return NextResponse.json({ error: "bad period" }, { status: 400 });
  const test = sp.get("test");
  if (test) {
    const mail = buildMonthly(period, sp.get("lang") ?? "es");
    if (!mail) return NextResponse.json({ error: "guide not found" }, { status: 404 });
    const ok = await sendEmail(test, `[Prueba] ${mail.subject}`, mail.text, undefined, mail.html);
    return NextResponse.json({ test, ok });
  }
  const limit = Math.min(Math.max(Number(sp.get("limit") ?? 250) || 250, 1), 1000);
  return NextResponse.json(await sendMonthlyNewsletter(period, limit));
}
