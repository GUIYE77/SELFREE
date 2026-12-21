import "server-only";
import { and, eq, notInArray } from "drizzle-orm";
import { db, schema } from "./db";
import { renderEmail } from "./email-template";
import { sendEmail } from "./email";
import { path, isLocale, type Locale } from "./i18n/config";
import { NOTIFY_EMAIL } from "./notifications";
import { guideForPeriod } from "./newsletter-plan";
import { SITE_URL } from "./seo";

const HEAD: Record<Locale, (month: string) => string> = {
  es: (m) => `Tu guía de ${m}`,
  en: (m) => `Your ${m} guide`,
  de: (m) => `Dein Ratgeber für ${m}`,
  fr: (m) => `Votre guide de ${m}`,
};

const T: Record<Locale, { kicker: string; intro: string; cta: string; footer: string; unsub: string; tagline: string; more: string }> = {
  es: { kicker: "Boletín de Selfree", intro: "Esta es la guía que te recomendamos para esta época del año. Práctica, paso a paso y pensada para hacerla en casa.", cta: "Leer la guía", footer: "Recibes este correo porque te suscribiste al boletín en selfreelife.com.", unsub: "Darme de baja", tagline: "Vive libre. Sé autosuficiente.", more: "Ver todas las guías" },
  en: { kicker: "Selfree newsletter", intro: "This is the guide we recommend for this time of year. Practical, step by step and made to do at home.", cta: "Read the guide", footer: "You're receiving this because you subscribed to the newsletter at selfreelife.com.", unsub: "Unsubscribe", tagline: "Live freely. Be self-sufficient.", more: "See all guides" },
  de: { kicker: "Selfree-Newsletter", intro: "Das ist der Ratgeber, den wir dir für diese Jahreszeit empfehlen. Praktisch, Schritt für Schritt und für zu Hause gemacht.", cta: "Ratgeber lesen", footer: "Du erhältst diese E-Mail, weil du den Newsletter auf selfreelife.com abonniert hast.", unsub: "Abmelden", tagline: "Frei leben. Selbst versorgen.", more: "Alle Ratgeber" },
  fr: { kicker: "Newsletter Selfree", intro: "Voici le guide que nous vous recommandons pour cette période de l'année. Pratique, pas à pas et pensé pour la maison.", cta: "Lire le guide", footer: "Vous recevez cet e-mail car vous vous êtes inscrit à la newsletter sur selfreelife.com.", unsub: "Se désinscrire", tagline: "Vivre libre. Être autonome.", more: "Voir tous les guides" },
};

/** Periodo actual (AAAA-MM) en hora de España. */
export function currentPeriod(d = new Date()) {
  const p = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit" }).formatToParts(d);
  return `${p.find((x) => x.type === "year")!.value}-${p.find((x) => x.type === "month")!.value}`;
}

function guideFor(key: string, lang: Locale) {
  const pick = (l: string) =>
    db.select().from(schema.articles).where(and(eq(schema.articles.translationKey, key), eq(schema.articles.lang, l as Locale), eq(schema.articles.status, "published"))).get();
  const a = pick(lang) ?? pick("en");
  return a ? { a, lang: a.lang as Locale } : null;
}

/** Monta el correo del mes para un idioma. */
export function buildMonthly(period: string, langIn: string, token?: string) {
  const lang: Locale = isLocale(langIn) ? langIn : "en";
  const g = guideFor(guideForPeriod(period), lang);
  if (!g) return null;
  const t = T[g.lang] ?? T.en;
  const [y, m] = period.split("-").map(Number);
  const month = new Intl.DateTimeFormat(g.lang, { month: "long", timeZone: "UTC" }).format(new Date(Date.UTC(y, m - 1, 15)));
  const Month = month.charAt(0).toUpperCase() + month.slice(1);
  const href = `${SITE_URL}${path(g.lang, "blog", g.a.slug)}?utm_source=newsletter&utm_medium=email&utm_campaign=${period}`;
  const unsubHref = token ? `${SITE_URL}/api/unsubscribe?t=${encodeURIComponent(token)}` : `${SITE_URL}/api/unsubscribe`;
  const { html, text } = renderEmail({
    lang: g.lang,
    preheader: g.a.excerpt || g.a.metaDescription,
    kicker: t.kicker,
    title: HEAD[g.lang](g.lang === "en" || g.lang === "de" ? Month : month),
    intro: t.intro,
    sections: [],
    cards: [{ title: g.a.title, text: g.a.excerpt || g.a.metaDescription, href, cta: t.cta }],
    action: { label: t.more, href: `${SITE_URL}${path(g.lang, "blog")}?utm_source=newsletter&utm_medium=email&utm_campaign=${period}` },
    footer: t.footer,
    tagline: t.tagline,
    unsubscribe: { label: t.unsub, href: unsubHref },
  });
  return { subject: `${Month}${g.lang === "fr" ? " : " : ": "}${g.a.title}`, html, text, unsubHref };
}

/**
 * Envía el boletín del mes a los suscriptores que aún no lo han recibido.
 * `limit` respeta el límite diario del proveedor (Brevo gratis: 300/día); se puede llamar varios días seguidos.
 */
export async function sendMonthlyNewsletter(period: string, limit = 250) {
  const done = db.select({ id: schema.newsletterDeliveries.subscriberId }).from(schema.newsletterDeliveries).where(eq(schema.newsletterDeliveries.period, period)).all().map((r) => r.id);
  const pending = db
    .select()
    .from(schema.subscribers)
    .where(done.length ? notInArray(schema.subscribers.id, done) : undefined)
    .limit(limit)
    .all();
  let sent = 0, failed = 0;
  for (const s of pending) {
    const mail = buildMonthly(period, s.lang, s.token);
    if (!mail) continue;
    const ok = await sendEmail(s.email, mail.subject, mail.text, NOTIFY_EMAIL, mail.html, {
      "List-Unsubscribe": `<${mail.unsubHref}>`,
    });
    // Solo se apunta si salió bien: los fallos (p. ej. límite diario) se reintentan en la siguiente ejecución.
    if (ok) {
      db.insert(schema.newsletterDeliveries).values({ period, subscriberId: s.id, ok }).onConflictDoNothing().run();
      sent++;
    } else failed++;
  }
  const remaining = Math.max(0, db.select({ id: schema.subscribers.id }).from(schema.subscribers).all().length - done.length - sent);
  return { period, guide: guideForPeriod(period), sent, failed, remaining };
}
