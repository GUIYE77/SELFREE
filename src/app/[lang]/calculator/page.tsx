import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { isLocale } from "@/lib/i18n/config";
import { countryName, getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getCountries, getMethodParams, listProducts, localizeProduct } from "@/lib/data";
import { db, schema } from "@/lib/db";
import { PageHero } from "@/components/ui";
import Calculator, { type CountryOption } from "./Calculator";
import type { CalcInput, CalcOutput } from "@/lib/calc/engine";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "calculator", title: d.calc.title, description: d.home.calcSubtitle });
}

export default async function CalculatorPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ r?: string; country?: string; adults?: string; children?: string }> }) {
  const { lang } = await params;
  const sp = await searchParams;
  const r = sp.r;
  const int = (v: string | undefined, min: number, max: number) => {
    const n = Number.parseInt(v ?? "", 10);
    return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : undefined;
  };
  const prefill = {
    country: sp.country && /^[A-Za-z]{2}$/.test(sp.country) ? sp.country.toUpperCase() : undefined,
    adults: int(sp.adults, 1, 12),
    children: int(sp.children, 0, 12),
  };
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);

  const countries: CountryOption[] = getCountries()
    .map((c) => ({
      code: c.code,
      name: countryName(c, lang),
      currency: c.currency,
      units: c.units,
      data: c.data,
      regions: c.regions.map((rg) => ({ code: rg.code, name: rg.name, data: rg.data ?? {} })),
    }))
    .sort((a, b) => a.name.localeCompare(b.name, lang));

  const products = listProducts().map((p) => {
    const l = localizeProduct(p, lang);
    return { id: l.id, slug: l.slug, area: l.area, kind: l.kind, name: l.name, desc: l.desc, imageUrl: l.imageUrl, price: l.price, currency: l.currency, priceSource: l.priceSource, priceUpdatedAt: l.priceUpdatedAt?.toISOString() ?? null, markets: l.markets };
  });

  let initial: { id: string; input: CalcInput; output: CalcOutput } | null = null;
  if (r && /^[\w-]{6,20}$/.test(r)) {
    const row = db.select().from(schema.calcResults).where(eq(schema.calcResults.id, r)).get();
    if (row) initial = { id: row.id, input: row.input as CalcInput, output: row.output as CalcOutput };
  }

  return (
    <>
      <PageHero unfold eyebrow={d.nav.calculator} title={d.calc.title} sub={d.calc.intro} />
      <div className="container-x py-12 sm:py-16">
        <Calculator lang={lang} countries={countries} products={products} params={getMethodParams()} initial={initial} prefill={prefill} />
      </div>
    </>
  );
}
