import type { MetadataRoute } from "next";
import { LOCALES, ROUTES, path, type Locale, type RouteKey } from "@/lib/i18n/config";
import { SITE_URL } from "@/lib/seo";
import { db, schema } from "@/lib/db";
import { eq } from "drizzle-orm";
import { TOOLS, TOOL_SLUGS } from "@/lib/tools/routes";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  const alt = (f: (l: Locale) => string) => ({ languages: Object.fromEntries(LOCALES.map((l) => [l, SITE_URL + f(l)])) });
  const push = (f: (l: Locale) => string, priority = 0.6) => {
    for (const l of LOCALES) out.push({ url: SITE_URL + f(l), alternates: alt(f), priority });
  };
  push((l) => `/${l}`, 1);
  for (const k of Object.keys(ROUTES) as RouteKey[]) if (k !== "search") push((l) => path(l, k), k === "calculator" ? 0.9 : 0.6);
  for (const t of TOOLS) push((l) => path(l, "calculator", TOOL_SLUGS[t][l]), 0.9);
  for (const p of db.select({ slug: schema.products.slug }).from(schema.products).where(eq(schema.products.active, true)).all()) push((l) => path(l, "products", p.slug), 0.5);
  for (const c of db.select({ slug: schema.companies.slug }).from(schema.companies).where(eq(schema.companies.active, true)).all()) push((l) => path(l, "companies", c.slug), 0.4);
  const arts = db.select().from(schema.articles).where(eq(schema.articles.status, "published")).all();
  for (const a of arts) {
    const tr = arts.filter((x) => x.translationKey === a.translationKey);
    out.push({
      url: SITE_URL + path(a.lang, "blog", a.slug),
      lastModified: a.updatedAt,
      alternates: { languages: Object.fromEntries(tr.map((x) => [x.lang, SITE_URL + path(x.lang, "blog", x.slug)])) },
      priority: 0.7,
    });
  }
  return out;
}
