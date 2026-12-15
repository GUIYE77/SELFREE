"use server";

import { z } from "zod";
import { after } from "next/server";
import { db, schema } from "@/lib/db";
import { calculate, type CalcInput, type CalcOutput } from "@/lib/calc/engine";
import { calcInputSchema } from "@/lib/calc/schema";
import { getCountry, getMethodParams, trackEvent } from "@/lib/data";
import { clientIp, newId, rateLimit, spamCheck } from "@/lib/security";
import { notifyCompanyApplication } from "@/lib/notifications";
import { isLocale, type Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";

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
