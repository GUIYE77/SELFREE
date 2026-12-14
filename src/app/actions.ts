"use server";

import { z } from "zod";
import { eq, inArray } from "drizzle-orm";
import { after } from "next/server";
import { db, schema } from "@/lib/db";
import { calculate, type CalcInput, type CalcOutput } from "@/lib/calc/engine";
import { calcInputSchema } from "@/lib/calc/schema";
import { getCountry, getMethodParams, trackEvent } from "@/lib/data";
import { clientIp, hashIp, newId, rateLimit, spamCheck } from "@/lib/security";
import { notifyCompanyApplication, notifyQuote, sendQuoteToCompany, type QuoteSummary } from "@/lib/notifications";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDict, t } from "@/lib/i18n";

// ── Calculadora ──────────────────────────────────────────────────────
export async function runCalculation(raw: unknown, lang: string): Promise<{ ok: true; id: string; output: CalcOutput } | { ok: false; error: string }> {
  const parsed = calcInputSchema.safeParse(raw);
  if (!parsed.success) return { ok: false, error: "invalid_input" };
  const input = parsed.data as CalcInput;
  const ip = await clientIp();
  if (!rateLimit(`calc:${ip}`, 60, 60_000)) return { ok: false, error: "rate" };

  const country = getCountry(input.country);
  if (!country) return { ok: false, error: "unknown_country" };
  const region = input.region ? country.regions.find((r) => r.code === input.region) : undefined;
  const output = calculate({ ...input, currency: country.currency }, country.data, region?.data, getMethodParams());

  const id = newId(8);
  db.insert(schema.calcResults).values({ id, lang: isLocale(lang) ? lang : "en", country: input.country, input, output }).run();
  trackEvent("calc_complete", { lang, country: input.country, meta: { goal: input.goal } });
  return { ok: true, id, output };
}

// ── Solicitud de presupuesto ─────────────────────────────────────────
export type FormState = { ok: boolean; message?: string; ref?: string } | null;

const quoteSchema = z.object({
  lang: z.enum(["es", "en"]),
  country: z.string().length(2),
  region: z.string().max(80).optional(),
  area: z.enum(["energy", "water", "food", "housing"]),
  housingType: z.string().max(40).optional(),
  energyKwhMonth: z.coerce.number().min(0).max(1e6).optional(),
  installation: z.string().max(500).optional(),
  budget: z.coerce.number().min(0).max(1e9).optional(),
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(200),
  phone: z.string().trim().max(40).optional(),
  message: z.string().trim().max(3000).optional(),
  calcResultId: z.string().max(40).optional(),
  companyIds: z.array(z.coerce.number().int().positive()).max(10),
  consent: z.literal("on"),
});

const emptyToUndef = (v: FormDataEntryValue | null) => (v === null || v === "" ? undefined : v);

export async function submitQuote(_: FormState, form: FormData): Promise<FormState> {
  const lang = (isLocale(form.get("lang") as string) ? form.get("lang") : "en") as Locale;
  const d = getDict(lang).quote;
  if (!(await spamCheck(form))) return { ok: false, message: d.errors.spam };
  const ip = await clientIp();
  if (!rateLimit(`quote:${ip}`, 5, 60 * 60_000)) return { ok: false, message: d.errors.rate };
  if (form.get("consent") !== "on") return { ok: false, message: d.errors.consent };

  const parsed = quoteSchema.safeParse({
    lang,
    country: form.get("country"),
    region: emptyToUndef(form.get("region")),
    area: form.get("area"),
    housingType: emptyToUndef(form.get("housingType")),
    energyKwhMonth: emptyToUndef(form.get("energyKwhMonth")),
    installation: emptyToUndef(form.get("installation")),
    budget: emptyToUndef(form.get("budget")),
    name: form.get("name"),
    email: form.get("email"),
    phone: emptyToUndef(form.get("phone")),
    message: emptyToUndef(form.get("message")),
    calcResultId: emptyToUndef(form.get("calcResultId")),
    companyIds: form.getAll("companyIds"),
    consent: form.get("consent"),
  });
  if (!parsed.success) return { ok: false, message: d.errors.generic };
  const q = parsed.data;

  // Solo empresas reales, activas, que aceptan solicitudes y sirven el país.
  const selected = q.companyIds.length
    ? db.select().from(schema.companies).where(inArray(schema.companies.id, q.companyIds)).all()
        .filter((c) => c.active && c.acceptsQuotes && !!c.email && (c.countries.length === 0 || c.countries.includes(q.country)))
    : [];

  const consentText = selected.length ? t(d.consent, { companies: selected.map((c) => c.name).join(", ") }) : d.consentNoCompanies;
  const country = getCountry(q.country);
  const publicId = "Q-" + newId(5).toUpperCase();

  const quote = db
    .insert(schema.quoteRequests)
    .values({
      publicId,
      lang,
      country: q.country,
      region: q.region,
      area: q.area,
      housingType: q.housingType,
      energyKwhMonth: q.energyKwhMonth,
      installation: q.installation,
      budget: q.budget,
      currency: country?.currency,
      name: q.name,
      email: q.email,
      phone: q.phone,
      message: q.message,
      consentShare: true,
      consentText,
      consentAt: new Date(),
      ipHash: hashIp(ip),
      calcResultId: q.calcResultId,
      status: "new",
    })
    .returning()
    .get();

  const summary: QuoteSummary = {
    publicId,
    adminId: quote.id,
    lang,
    country: q.country,
    countryName: country?.nameEs,
    region: country?.regions.find((r) => r.code === q.region)?.name ?? q.region,
    area: q.area,
    housingType: q.housingType,
    energyKwhMonth: q.energyKwhMonth,
    installation: q.installation,
    budget: q.budget,
    currency: country?.currency,
    name: q.name,
    email: q.email,
    phone: q.phone,
    message: q.message,
    companies: selected.map((c) => c.name),
    calcResultId: q.calcResultId,
  };
  const recipients = selected.map((c) => ({
    company: c,
    row: db.insert(schema.quoteRecipients).values({ quoteId: quote.id, companyId: c.id, status: "pending" }).returning().get(),
  }));
  // Los correos salen después de responder al usuario: el formulario no espera al servidor de correo.
  after(async () => {
    for (const { company, row } of recipients) {
      const sent = await sendQuoteToCompany(company.email!, company.name, summary);
      if (sent) db.update(schema.quoteRecipients).set({ status: "sent", sentAt: new Date() }).where(eq(schema.quoteRecipients.id, row.id)).run();
    }
    await notifyQuote(summary);
  });
  if (selected.length) db.update(schema.quoteRequests).set({ status: "forwarded" }).where(inArray(schema.quoteRequests.id, [quote.id])).run();

  trackEvent("quote_submit", { lang, country: q.country, meta: { area: q.area, recipients: selected.length } });
  return { ok: true, ref: publicId, message: t(selected.length ? d.success : d.successNoCompanies, { id: publicId }) };
}

// ── Solicitud de empresas ────────────────────────────────────────────
/** «www.empresa.com» → «https://www.empresa.com». */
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
  categories: z.array(z.string().max(40)).max(10),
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
  db.insert(schema.subscribers)
    .values({ email: email.data.toLowerCase(), lang, interest: String(form.get("interest") ?? "newsletter").slice(0, 40), consentAt: new Date(), token: newId(16) })
    .onConflictDoNothing()
    .run();
  trackEvent("subscribe", { lang });
  return { ok: true, message: d.newsletter.success };
}
