import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { removeFromNewsletterList } from "@/lib/newsletter";
import { SITE_URL } from "@/lib/seo";

const TEXT: Record<string, { done: string; body: string; back: string }> = {
  es: { done: "Te has dado de baja", body: "Ya no recibirás el boletín de Selfree. Hemos borrado tu email de la lista.", back: "Volver a Selfree" },
  en: { done: "You're unsubscribed", body: "You won't receive the Selfree newsletter any more. We've removed your email from the list.", back: "Back to Selfree" },
  de: { done: "Du bist abgemeldet", body: "Du erhältst den Selfree-Newsletter nicht mehr. Wir haben deine E-Mail aus der Liste gelöscht.", back: "Zurück zu Selfree" },
  fr: { done: "Vous êtes désinscrit", body: "Vous ne recevrez plus la newsletter Selfree. Nous avons supprimé votre e-mail de la liste.", back: "Retour à Selfree" },
};

/** Baja del boletín con un clic desde el enlace del correo. Borra el suscriptor (RGPD). */
export async function GET(req: NextRequest) {
  const token = req.nextUrl.searchParams.get("t") ?? "";
  const sub = token ? db.select().from(schema.subscribers).where(eq(schema.subscribers.token, token)).get() : undefined;
  if (sub) {
    db.delete(schema.subscribers).where(eq(schema.subscribers.id, sub.id)).run();
    await removeFromNewsletterList(sub.email, sub.lang);
  }
  const lang = sub?.lang && TEXT[sub.lang] ? sub.lang : (req.headers.get("accept-language") ?? "").toLowerCase().startsWith("es") ? "es" : "en";
  const t = TEXT[lang];
  const html = `<!DOCTYPE html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>${t.done} · Selfree</title></head>
<body style="margin:0;background:#F4F1E8;font-family:Barlow,'Segoe UI',Helvetica,Arial,sans-serif;color:#292E2B;">
<main style="max-width:480px;margin:12vh auto;padding:32px;background:#fff;border:1px solid #ddd5c2;border-radius:16px;">
<h1 style="font-family:'Young Serif',Georgia,serif;font-weight:400;color:#183D32;margin:0 0 12px;">${t.done}</h1>
<p style="font-size:16px;line-height:1.55;margin:0 0 24px;">${t.body}</p>
<a href="${SITE_URL}/${lang}" style="display:inline-block;background:#183D32;color:#F4F1E8;text-decoration:none;font-weight:700;padding:12px 20px;border-radius:10px;">${t.back}</a>
</main></body></html>`;
  return new NextResponse(html, { headers: { "content-type": "text/html; charset=utf-8", "cache-control": "no-store" } });
}
