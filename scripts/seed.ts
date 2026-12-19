/**
 * Carga inicial idempotente: países (sin datos económicos), fichas genéricas de
 * producto, artículos iniciales y parámetros de método por defecto.
 * NO crea empresas: el directorio solo contiene empresas reales dadas de alta desde el panel.
 */
import { sql } from "drizzle-orm";
import { db, schema } from "../src/lib/db";
import { DEFAULT_METHOD_PARAMS } from "../src/lib/calc/params";
import { SEED_COUNTRIES } from "./seed-data/countries";
import { SEED_PRODUCTS } from "./seed-data/products";
import { ENERGY_PRICES } from "./seed-data/energy-prices";
import type { CountryData, DataPoint, Region } from "../src/lib/db/schema";
import { SEED_ARTICLES as BASE_ARTICLES, PREVIOUS_SEED_HASHES } from "./seed-data/articles";
import { FUNDAMENTAL_ARTICLES } from "./seed-data/articles-fundamentals";
import { DE_ARTICLES } from "./seed-data/articles-de";
import { FR_ARTICLES } from "./seed-data/articles-fr";
import { GREENHOUSE_ARTICLE, GREENHOUSE_DE, GREENHOUSE_FR } from "./seed-data/articles-greenhouse";
import { CROP_ARTICLES, CROP_DE, CROP_FR } from "./seed-data/crops";
import { PRACTICAL_ARTICLES, PRACTICAL_DE, PRACTICAL_FR } from "./seed-data/guides2";
import type { Body } from "./seed-data/articles";
const SEED_ARTICLES = [...BASE_ARTICLES, ...FUNDAMENTAL_ARTICLES, GREENHOUSE_ARTICLE, ...CROP_ARTICLES, ...PRACTICAL_ARTICLES];
import { createHash } from "node:crypto";

const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

let c = 0, p = 0, a = 0, u = 0;
for (const k of SEED_COUNTRIES) {
  const r = db.insert(schema.countries).values({
    code: k.code, nameEs: k.nameEs, nameEn: k.nameEn, currency: k.currency, units: k.units,
    data: {}, regions: (k.regions ?? []).map((name) => ({ code: slugify(name), name })),
  }).onConflictDoNothing().run();
  c += r.changes;
}
for (const s of SEED_PRODUCTS) {
  const r = db.insert(schema.products).values({
    slug: s.slug, area: s.area, kind: s.kind, featured: !!s.featured, isGeneric: true,
    nameEs: s.es.name, nameEn: s.en.name, descEs: s.es.desc, descEn: s.en.desc,
    featuresEs: s.es.features, featuresEn: s.en.features, prosEs: s.es.pros, prosEn: s.en.pros, consEs: s.es.cons, consEn: s.en.cons,
  }).onConflictDoNothing().run();
  p += r.changes;
}
// Precio de la luz por país y región: solo si falta o si sigue siendo el que cargó este seed (misma fuente).
const KEY = "electricityPricePerKwh";
const mayWrite = (cur: DataPoint | undefined, dp: Omit<DataPoint, "value">) => !cur || cur.status === "missing" || cur.value === null || cur.sourceUrl === dp.sourceUrl;
let e = 0;
for (const ep of ENERGY_PRICES) {
  const row = db.select().from(schema.countries).where(sql`${schema.countries.code} = ${ep.country}`).get();
  if (!row) continue;
  const data: CountryData = { ...row.data };
  if (ep.value !== undefined && ep.dp && mayWrite(data[KEY], ep.dp)) { data[KEY] = { value: ep.value, ...ep.dp }; e++; }
  const regions: Region[] = row.regions.map((rg) => {
    const v = ep.regions?.[rg.name];
    if (v === undefined || !ep.regionDp || !mayWrite(rg.data?.[KEY], ep.regionDp)) return rg;
    e++;
    return { ...rg, data: { ...(rg.data ?? {}), [KEY]: { value: v, ...ep.regionDp } } };
  });
  db.update(schema.countries).set({ data, regions }).where(sql`${schema.countries.code} = ${ep.country}`).run();
}
// Guías retiradas definitivamente: se borran de la base de datos en cada arranque.
const REMOVED_GUIDES = ["home-heating"];
for (const key of REMOVED_GUIDES) db.delete(schema.articles).where(sql`${schema.articles.translationKey} = ${key}`).run();
const EXTRA: Record<"de" | "fr", Record<string, Body>> = { de: { ...DE_ARTICLES, greenhouse: GREENHOUSE_DE, ...CROP_DE, ...PRACTICAL_DE }, fr: { ...FR_ARTICLES, greenhouse: GREENHOUSE_FR, ...CROP_FR, ...PRACTICAL_FR } };
for (const art of SEED_ARTICLES) {
  for (const lang of ["es", "en", "de", "fr"] as const) {
    const b = lang === "es" || lang === "en" ? art[lang] : EXTRA[lang][art.key];
    if (!b) continue;
    const r = db.insert(schema.articles).values({
      slug: b.slug, lang, translationKey: art.key, title: b.title, seoTitle: b.seoTitle, metaDescription: b.meta, excerpt: b.excerpt,
      category: art.category, content: b.content, sources: art.sources, relatedProductSlugs: art.related,
      status: "published", featured: !!art.featured, publishedAt: new Date(),
    }).onConflictDoNothing().run();
    a += r.changes;
    // Si el artículo ya existía con una versión anterior del texto inicial (sin editar en el panel), se actualiza.
    const row = db.select({ id: schema.articles.id, content: schema.articles.content }).from(schema.articles)
      .where(sql`${schema.articles.translationKey} = ${art.key} and ${schema.articles.lang} = ${lang}`).get();
    const hash = row ? createHash("sha256").update(row.content).digest("hex").slice(0, 16) : "";
    if (row && (PREVIOUS_SEED_HASHES[`${art.key}:${lang}`] ?? []).includes(hash)) {
      db.update(schema.articles).set({
        title: b.title, seoTitle: b.seoTitle, metaDescription: b.meta, excerpt: b.excerpt, content: b.content,
        sources: art.sources, relatedProductSlugs: art.related, updatedAt: new Date(),
      }).where(sql`${schema.articles.id} = ${row.id}`).run();
      u++;
    }
  }
}
// Cambio de marca: actualiza los títulos SEO de los artículos iniciales ya cargados.
db.update(schema.articles).set({ seoTitle: sql`replace(${schema.articles.seoTitle}, '| Selfora', '| Selfree')` }).where(sql`${schema.articles.seoTitle} like '%| Selfora'`).run();
db.insert(schema.settings).values({ key: "methodParams", value: DEFAULT_METHOD_PARAMS }).onConflictDoNothing().run();
console.log(`Seed OK · países +${c} · productos +${p} · artículos +${a} (actualizados ${u}) · precios de luz ${e}`);
