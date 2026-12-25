import { notFound } from "next/navigation";
import { headers } from "next/headers";
import { and, eq } from "drizzle-orm";
import { LOCALES, isLocale, path, type Locale } from "@/lib/i18n/config";
import { countryName } from "@/lib/i18n";
import { SITE_URL, pageMeta } from "@/lib/seo";
import { getCountries } from "@/lib/data";
import { db, schema } from "@/lib/db";
import { marketFor } from "@/lib/amazon";
import { Breadcrumbs, PageHero } from "@/components/ui";
import { TOOL_TEXT } from "@/lib/tools/text";
import { TOOL_GUIDE, TOOL_SLUGS, toolFromSlug } from "@/lib/tools/routes";
import { PLACES, TOOL_COUNTRIES, type ToolCountry } from "@/lib/tools/places";
import { CLIMATE } from "@/lib/tools/climate-data";
import { TOOL_PRICES } from "@/lib/tools/prices";
import SolarTool, { type ElecPrice } from "@/components/tools/SolarTool";
import EggsTool from "@/components/tools/EggsTool";
import WaterTool from "@/components/tools/WaterTool";
import SowingTool from "@/components/tools/SowingTool";
import { FROST } from "@/lib/tools/frost-data";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string; tool: string }> }) {
  const { lang, tool } = await params;
  if (!isLocale(lang)) return {};
  const id = toolFromSlug(lang, tool);
  if (!id) return {};
  const x = TOOL_TEXT[lang].tools[id];
  const paths = Object.fromEntries(LOCALES.map((l) => [l, path(l, "calculator", TOOL_SLUGS[id][l])])) as Record<Locale, string>;
  return pageMeta({ lang, title: x.title, description: x.meta, paths });
}

export default async function ToolPage({ params }: { params: Promise<{ lang: string; tool: string }> }) {
  const { lang, tool } = await params;
  if (!isLocale(lang)) notFound();
  const id = toolFromSlug(lang, tool);
  if (!id) notFound();
  const T = TOOL_TEXT[lang];

  const market = marketFor(await headers(), lang);
  const m = market === "UK" ? "GB" : market;
  const initialCountry: ToolCountry = (TOOL_COUNTRIES as readonly string[]).includes(m) ? (m as ToolCountry) : "US";

  const rows = getCountries(false);
  const countries = TOOL_COUNTRIES.map((code) => {
    const row = rows.find((r) => r.code === code);
    return { code, name: row ? countryName(row, lang) : code };
  });

  const elec: Record<string, ElecPrice> = {};
  for (const code of TOOL_COUNTRIES) {
    const row = rows.find((r) => r.code === code);
    const dp = row?.data?.electricityPricePerKwh;
    const regions: Record<string, number> = {};
    let rdp: typeof dp;
    for (const rg of row?.regions ?? []) {
      const v = rg.data?.electricityPricePerKwh;
      if (v?.value != null) {
        regions[rg.name] = v.value;
        regions[rg.code] = v.value;
        rdp ??= v;
      }
    }
    const meta = dp?.value != null ? dp : rdp;
    elec[code] = meta
      ? { value: dp?.value ?? null, regions, status: meta.status === "verified" ? "verified" : "estimate", source: meta.source ?? "", url: meta.sourceUrl ?? "", date: meta.updatedAt ?? "" }
      : null;
  }

  const art = db
    .select({ slug: schema.articles.slug, title: schema.articles.title })
    .from(schema.articles)
    .where(and(eq(schema.articles.translationKey, TOOL_GUIDE[id]), eq(schema.articles.lang, lang), eq(schema.articles.status, "published")))
    .get();
  const guide = art ? { href: path(lang, "blog", art.slug), title: art.title } : null;

  const common = { lang, countries, places: PLACES, climate: CLIMATE, prices: TOOL_PRICES, initialCountry, guide };
  const x = T.tools[id];

  return (
    <>
      <PageHero unfold title={x.title} sub={x.short} />
      <div className="container-x py-10 sm:py-14">
        <div className="mb-6">
          <Breadcrumbs items={[{ href: `/${lang}`, label: "Selfree" }, { href: path(lang, "calculator"), label: T.hubTitle }, { label: x.name }]} current={path(lang, "calculator", TOOL_SLUGS[id][lang])} />
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: x.title,
            description: x.meta,
            url: SITE_URL + path(lang, "calculator", TOOL_SLUGS[id][lang]),
            inLanguage: lang,
            applicationCategory: "UtilitiesApplication",
            operatingSystem: "Any",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: 0, priceCurrency: "EUR" },
            publisher: { "@type": "Organization", name: "Selfree", url: SITE_URL },
          }) }} />
        </div>
        {id === "solar" && <SolarTool {...common} elec={elec} />}
        {id === "eggs" && <EggsTool {...common} />}
        {id === "water" && <WaterTool {...common} />}
        {id === "sowing" && <SowingTool lang={lang} countries={countries} places={PLACES} frost={FROST} initialCountry={initialCountry} guide={guide} />}
      </div>
    </>
  );
}
