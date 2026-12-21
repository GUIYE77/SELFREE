"use server";

import { z } from "zod";
import { after } from "next/server";
import { db, schema } from "@/lib/db";
import { getCountry, trackEvent } from "@/lib/data";
import { clientIp, newId, rateLimit, spamCheck } from "@/lib/security";
import { notifyCompanyApplication, notifyNewSubscriber, sendWelcome } from "@/lib/notifications";
import { addToNewsletterList } from "@/lib/newsletter";
import { isLocale, path, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";

// ── Solicitud de presupuesto ─────────────────────────────────────────
export type FormState = { ok: boolean; message?: string; ref?: string } | null;

const emptyToUndef = (v: FormDataEntryValue | null) => (v === null || v === "" ? undefined : v);

const normalizeUrl = (v: unknown) => {
  if (typeof v !== "string" || !v.trim()) return undefined;
  const s = v.trim();
  return /^https?:\/\//i.test(s) ? s : `https://${s}`;
};
const appSchema = z.object({
  companyName: z.string().trim().min(2).max(160),
  contactName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional(),
  website: z.string().trim().url().max(300).optional(),
  country: z.string().length(2),
  categories: z.array(z.string().max(40)).max(25),
  interest: z.enum(["listing", "featured"]),
  message: z.string().trim().max(3000).optional(),
});

export async function submitCompanyApplication(_: FormState, form: FormData): Promise<FormState> {
  const lang = (isLocale(form.get("lang") as string) ? form.get("lang") : "en") as Locale;
  const d = getDict(lang);
  if (!(await spamCheck(form))) return { ok: false, message: d.quote.errors.spam };
  if (!rateLimit(`app:${await clientIp()}`, 5, 60 * 60_000)) return { ok: false, message: d.quote.errors.rate };
  if (form.get("consent") !== "on") return { ok: false, message: d.quote.errors.consent };
  const parsed = appSchema.safeParse({
    companyName: form.get("companyName"),
    contactName: form.get("contactName"),
    email: form.get("email"),
    phone: emptyToUndef(form.get("phone")),
    website: normalizeUrl(emptyToUndef(form.get("site"))),
    country: form.get("country"),
    categories: form.getAll("categories"),
    interest: form.get("interest"),
    message: emptyToUndef(form.get("message")),
  });
  if (!parsed.success) return { ok: false, message: d.quote.errors.generic };
  db.insert(schema.companyApplications).values({ ...parsed.data, consentAt: new Date() }).run();
  const summary = { ...parsed.data, lang, countryName: getCountry(parsed.data.country)?.nameEs };
  after(() => notifyCompanyApplication(summary));
  trackEvent("company_application", { lang, country: parsed.data.country, meta: { interest: parsed.data.interest } });
  return { ok: true, message: d.forCompanies.success };
}

// ── Boletín / lista de espera ────────────────────────────────────────
export async function subscribe(_: FormState, form: FormData): Promise<FormState> {
  const lang = (isLocale(form.get("lang") as string) ? form.get("lang") : "en") as Locale;
  const d = getDict(lang);
  if (!(await spamCheck(form))) return { ok: false, message: d.quote.errors.spam };
  if (!rateLimit(`sub:${await clientIp()}`, 5, 60 * 60_000)) return { ok: false, message: d.quote.errors.rate };
  if (form.get("consent") !== "on") return { ok: false, message: d.quote.errors.consent };
  const email = z.string().trim().email().max(200).safeParse(form.get("email"));
  if (!email.success) return { ok: false, message: d.quote.errors.generic };
  const sub = { email: email.data.toLowerCase(), lang, interest: String(form.get("interest") ?? "newsletter").slice(0, 40), token: newId(16) };
  const res = db.insert(schema.subscribers).values({ ...sub, consentAt: new Date() }).onConflictDoNothing().run();
  // Solo la primera vez: aviso a Selfree, bienvenida al suscriptor y alta en la lista de Brevo.
  if (res.changes > 0) {
    after(async () => {
      await notifyNewSubscriber(sub);
      await sendWelcome(sub, path(lang, "blog"));
      await addToNewsletterList(sub.email, lang);
    });
  }
  trackEvent("subscribe", { lang });
  return { ok: true, message: d.newsletter.success };
}
