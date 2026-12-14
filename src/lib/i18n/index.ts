import es from "./dictionaries/es";
import en from "./dictionaries/en";
import de from "./dictionaries/de";
import fr from "./dictionaries/fr";
import { INTL_LOCALE, type Locale } from "./config";
export type { Dictionary } from "./dictionaries/es";

const dicts = { es, en, de, fr };
export const getDict = (lang: Locale) => dicts[lang];

/** Interpolación simple: t("Hola {name}", { name: "Ana" }). */
export function t(s: string, vars: Record<string, string | number> = {}) {
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export function fmtMoney(n: number | null | undefined, currency: string, lang: Locale, digits = 0) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  try {
    return new Intl.NumberFormat(INTL_LOCALE[lang], { style: "currency", currency, maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(n);
  } catch {
    return `${fmtNum(n, lang, digits)} ${currency}`;
  }
}
export function fmtNum(n: number | null | undefined, lang: Locale, digits = 1) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  return new Intl.NumberFormat(INTL_LOCALE[lang], { maximumFractionDigits: digits }).format(n);
}
export function fmtPct(n: number | null | undefined, lang: Locale) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  return new Intl.NumberFormat(INTL_LOCALE[lang], { style: "percent", maximumFractionDigits: 0 }).format(n);
}
export function fmtDate(d: Date | number | string | null | undefined, lang: Locale) {
  if (!d) return "—";
  return new Intl.DateTimeFormat(lang === "en" ? "en-GB" : INTL_LOCALE[lang], { dateStyle: "medium" }).format(new Date(d));
}

/** Country name in the site language: stored names for es/en, Intl for the rest. */
export function countryName(c: { code: string; nameEs: string; nameEn: string }, lang: Locale) {
  if (lang === "es") return c.nameEs;
  if (lang === "en") return c.nameEn;
  try {
    return new Intl.DisplayNames([INTL_LOCALE[lang]], { type: "region" }).of(c.code) ?? c.nameEn;
  } catch {
    return c.nameEn;
  }
}
