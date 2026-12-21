import "server-only";
import { PRODUCT_I18N } from "./content/products-i18n";
import { and, desc, eq, inArray, sql } from "drizzle-orm";
import { db, schema } from "./db";
import { DEFAULT_METHOD_PARAMS, type MethodParams } from "./calc/params";
import type { Locale } from "./i18n/config";

const { products, companies, articles, countries, settings, events } = schema;

export type Product = typeof products.$inferSelect;
export type Company = typeof companies.$inferSelect;
export type Article = typeof articles.$inferSelect;
export type Country = typeof countries.$inferSelect;

// ── Países y parámetros ──────────────────────────────────────────────
export function getCountries(onlyActive = true) {
  const rows = db.select().from(countries).all();
  return rows.filter((c) => !onlyActive || c.active);
}
export function getCountry(code: string) {
  return db.select().from(countries).where(eq(countries.code, code.toUpperCase())).get();
}
export function getSetting<T>(key: string): T | undefined {
  return db.select().from(settings).where(eq(settings.key, key)).get()?.value as T | undefined;
}
export function setSetting(key: string, value: unknown) {
  db.insert(settings)
    .values({ key, value, updatedAt: new Date() })
    .onConflictDoUpdate({ target: settings.key, set: { value, updatedAt: new Date() } })
    .run();
}
export function getMethodParams(): MethodParams {
  return { ...DEFAULT_METHOD_PARAMS, ...(getSetting<Partial<MethodParams>>("methodParams") ?? {}) };
}

// ── Productos ────────────────────────────────────────────────────────
export function listProducts(opts: { area?: string; kinds?: string[]; market?: string; featured?: boolean; limit?: number } = {}) {
  const conds = [eq(products.active, true)];
  if (opts.area) conds.push(eq(products.area, opts.area as Product["area"]));
  if (opts.kinds?.length) conds.push(inArray(products.kind, opts.kinds));
  if (opts.featured) conds.push(eq(products.featured, true));
  let rows = db
    .select()
    .from(products)
    .where(and(...conds))
    .orderBy(desc(products.featured), products.area, products.id)
    .all();
  if (opts.market) rows = rows.filter((p) => p.markets.length === 0 || p.markets.includes(opts.market!));
  return opts.limit ? rows.slice(0, opts.limit) : rows;
}
export function getProduct(slug: string) {
  return db.select().from(products).where(and(eq(products.slug, slug), eq(products.active, true))).get();
}
export function localizeProduct(p: Product, lang: Locale) {
  const t = lang === "de" || lang === "fr" ? PRODUCT_I18N[p.slug]?.[lang] : undefined;
  if (t) return { ...p, ...t };
  const L = lang === "es";
  return {
    ...p,
    name: L ? p.nameEs : p.nameEn,
    desc: L ? p.descEs : p.descEn,
    features: L ? p.featuresEs : p.featuresEn,
    pros: L ? p.prosEs : p.prosEn,
    cons: L ? p.consEs : p.consEn,
  };
}
export type LocalizedProduct = ReturnType<typeof localizeProduct>;

// ── Empresas ─────────────────────────────────────────────────────────
const TIER_RANK: Record<Company["sponsorTier"], number> = { main: 3, category: 2, featured: 1, none: 0 };
export function activeTier(c: Company): Company["sponsorTier"] {
  if (c.sponsorTier === "none") return "none";
  if (c.sponsorUntil && c.sponsorUntil.getTime() < Date.now()) return "none";
  return c.sponsorTier;
}
export function listCompanies(opts: { country?: string; region?: string; category?: string; acceptsQuotes?: boolean; sponsoredOnly?: boolean } = {}) {
  let rows = db.select().from(companies).where(eq(companies.active, true)).all();
  if (opts.country) rows = rows.filter((c) => c.countries.length === 0 || c.countries.includes(opts.country!));
  if (opts.region) rows = rows.filter((c) => c.regions.length === 0 || c.regions.some((r) => r.toLowerCase() === opts.region!.toLowerCase()));
  if (opts.category) rows = rows.filter((c) => c.categories.includes(opts.category as never));
  if (opts.acceptsQuotes) rows = rows.filter((c) => c.acceptsQuotes && !!c.email);
  if (opts.sponsoredOnly) rows = rows.filter((c) => activeTier(c) !== "none");
  return rows.sort((a, b) => TIER_RANK[activeTier(b)] - TIER_RANK[activeTier(a)] || Number(b.verified) - Number(a.verified) || a.name.localeCompare(b.name));
}
export function getCompany(slug: string) {
  return db.select().from(companies).where(and(eq(companies.slug, slug), eq(companies.active, true))).get();
}

/** Áreas de la calculadora → categorías del directorio. */
export const AREA_TO_COMPANY_CATEGORIES: Record<string, string[]> = {
  energy: ["solar_installers", "battery_manufacturers", "generators", "wind_hydro", "solar_thermal"],
  water: ["water_filtration", "water_harvesting", "storage_systems", "sanitation"],
  food: ["agriculture_tools", "greenhouses", "livestock", "beekeeping", "food_preservation"],
  housing: ["sustainable_building", "heating_cooking", "workshop_tools", "safety_emergency", "crafts_repair"],
};

// ── Artículos ────────────────────────────────────────────────────────
export function listArticles(opts: { lang: Locale; category?: string; featured?: boolean; limit?: number }) {
  const conds = [eq(articles.lang, opts.lang), eq(articles.status, "published")];
  if (opts.category) conds.push(eq(articles.category, opts.category));
  if (opts.featured) conds.push(eq(articles.featured, true));
  const q = db.select().from(articles).where(and(...conds)).orderBy(desc(articles.featured), desc(articles.publishedAt));
  return opts.limit ? q.limit(opts.limit).all() : q.all();
}
export function getArticle(lang: Locale, slug: string) {
  return db
    .select()
    .from(articles)
    .where(and(eq(articles.lang, lang), eq(articles.slug, slug), eq(articles.status, "published")))
    .get();
}
/** Slug of the same guide in another language (for language switches on a guide URL). */
export function articleSlugIn(slug: string, lang: Locale) {
  const src = db.select({ key: articles.translationKey }).from(articles).where(and(eq(articles.slug, slug), eq(articles.status, "published"))).get();
  if (!src) return null;
  return db.select({ slug: articles.slug }).from(articles).where(and(eq(articles.translationKey, src.key), eq(articles.lang, lang), eq(articles.status, "published"))).get()?.slug ?? null;
}
export function getArticleTranslations(translationKey: string) {
  return db
    .select({ lang: articles.lang, slug: articles.slug })
    .from(articles)
    .where(and(eq(articles.translationKey, translationKey), eq(articles.status, "published")))
    .all();
}

// ── Eventos (analítica propia, sin cookies) ──────────────────────────
export function trackEvent(type: string, data: { lang?: string; country?: string; meta?: Record<string, unknown> } = {}) {
  try {
    db.insert(events).values({ type, lang: data.lang, country: data.country, meta: data.meta }).run();
  } catch {
    /* la analítica nunca debe romper una petición */
  }
}

export function countSince(table: "events" | "clicks", days: number, type?: string) {
  const since = Date.now() - days * 86400_000;
  if (table === "clicks")
    return db.select({ n: sql<number>`count(*)` }).from(schema.clicks).where(sql`${schema.clicks.createdAt} >= ${since}`).get()?.n ?? 0;
  return (
    db
      .select({ n: sql<number>`count(*)` })
      .from(events)
      .where(and(sql`${events.createdAt} >= ${since}`, type ? eq(events.type, type) : undefined))
      .get()?.n ?? 0
  );
}
