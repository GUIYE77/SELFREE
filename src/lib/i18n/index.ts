import es from "./dictionaries/es";
import en from "./dictionaries/en";
import type { Locale } from "./config";
export type { Dictionary } from "./dictionaries/es";

const dicts = { es, en };
export const getDict = (lang: Locale) => dicts[lang];

/** Interpolación simple: t("Hola {name}", { name: "Ana" }). */
export function t(s: string, vars: Record<string, string | number> = {}) {
  return s.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? String(vars[k]) : `{${k}}`));
}

export function fmtMoney(n: number | null | undefined, currency: string, lang: Locale, digits = 0) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  try {
    return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", { style: "currency", currency, maximumFractionDigits: digits, minimumFractionDigits: 0 }).format(n);
  } catch {
    return `${fmtNum(n, lang, digits)} ${currency}`;
  }
}
export function fmtNum(n: number | null | undefined, lang: Locale, digits = 1) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", { maximumFractionDigits: digits }).format(n);
}
export function fmtPct(n: number | null | undefined, lang: Locale) {
  if (n === null || n === undefined || !Number.isFinite(n)) return "—";
  return new Intl.NumberFormat(lang === "es" ? "es-ES" : "en-US", { style: "percent", maximumFractionDigits: 0 }).format(n);
}
export function fmtDate(d: Date | number | string | null | undefined, lang: Locale) {
  if (!d) return "—";
  return new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", { dateStyle: "medium" }).format(new Date(d));
}
