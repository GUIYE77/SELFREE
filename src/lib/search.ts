/**
 * Site search over products, guides, companies and areas. The catalogue is small, so it is
 * searched in memory: accent- and case-insensitive, every word must appear, title hits rank first.
 */
import { listArticles, listCompanies, localizeProduct, type LocalizedProduct } from "./data";
import { db, schema } from "./db";
import { eq } from "drizzle-orm";
import { getDict } from "./i18n";
import { path, type Locale } from "./i18n/config";
import { AMAZON_PICKS } from "./amazon";

export const norm = (s: string) =>
  s
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase();

export type SearchHit =
  | { type: "product"; score: number; product: LocalizedProduct }
  | { type: "article" | "company" | "area" | "page"; score: number; title: string; desc: string; href: string; area?: "energy" | "water" | "food" | "housing" };

function score(words: string[], title: string, body: string) {
  const t = norm(title);
  const b = norm(body);
  let total = 0;
  for (const w of words) {
    if (t.includes(w)) total += t.split(/\W+/).some((x) => x.startsWith(w)) ? 6 : 4;
    else if (b.includes(w)) total += 1;
    else return 0; // every word must match somewhere
  }
  return total;
}

export function search(lang: Locale, query: string): SearchHit[] {
  const words = norm(query).split(/\s+/).filter((w) => w.length > 1);
  if (!words.length) return [];
  const d = getDict(lang);
  const hits: SearchHit[] = [];

  for (const raw of db.select().from(schema.products).where(eq(schema.products.active, true)).all()) {
    const p = localizeProduct(raw, lang);
    const picks = (AMAZON_PICKS[p.slug] ?? []).map((m) => `${m.name.es} ${m.name.en} ${m.name.de ?? ""} ${m.name.fr ?? ""}`).join(" ");
    const kindLabel = d.products.kinds[p.kind as keyof typeof d.products.kinds] ?? "";
    // Both languages in the body, so "solar panel" also finds the Spanish page and vice versa.
    const body = [p.desc, p.features.join(" "), kindLabel, raw.nameEs, raw.nameEn, raw.brand ?? "", picks, d.areas[p.area].title].join(" ");
    const s = score(words, p.name, body);
    if (s) hits.push({ type: "product", score: s + 2, product: p });
  }

  for (const a of listArticles({ lang })) {
    const s = score(words, a.title, `${a.excerpt} ${a.metaDescription} ${a.content}`);
    if (s) hits.push({ type: "article", score: s, title: a.title, desc: a.excerpt || a.metaDescription, href: path(lang, "blog", a.slug) });
  }

  for (const c of listCompanies()) {
    const desc = lang === "es" ? c.descEs : c.descEn;
    const services = (lang === "es" ? c.servicesEs : c.servicesEn).join(" ");
    const cats = c.categories.map((k) => d.companies.categories[k]).join(" ");
    const s = score(words, c.name, `${desc} ${services} ${cats} ${c.regions.join(" ")}`);
    if (s) hits.push({ type: "company", score: s, title: c.name, desc, href: path(lang, "companies", c.slug) });
  }

  for (const area of ["energy", "water", "food", "housing"] as const) {
    const a = d.areas[area];
    const s = score(words, a.title, `${a.short} ${a.desc}`);
    if (s) hits.push({ type: "area", score: s + 1, title: a.title, desc: a.desc, href: path(lang, `hub/${area}`), area });
  }

  const pages = [
    { title: d.nav.calculator, desc: d.search.pages.calculator, href: path(lang, "calculator") },
    { title: d.nav.companies, desc: d.search.pages.companies, href: path(lang, "companies") },
    { title: d.nav.forCompanies, desc: d.search.pages.forCompanies, href: path(lang, "for-companies") },
    { title: d.search.pages.methodologyTitle, desc: d.search.pages.methodology, href: path(lang, "methodology") },
  ];
  for (const pg of pages) {
    const s = score(words, pg.title, pg.desc);
    if (s) hits.push({ type: "page", score: s, ...pg });
  }

  return hits.sort((a, b) => b.score - a.score);
}
