import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { isLocale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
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

export default async function CalculatorPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ r?: string }> }) {
  const { lang } = await params;
  const { r } = await searchParams;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);

  const countries: CountryOption[] = getCountries()
    .map((c) => ({
      code: c.code,
      name: lang === "es" ? c.nameEs : c.nameEn,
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
      <PageHero eyebrow={d.nav.calculator} title={d.calc.title} sub={d.calc.intro} />
      <div className="container-x py-12 sm:py-16">
        <Calculator lang={lang} countries={countries} products={products} params={getMethodParams()} initial={initial} />
      </div>
    </>
  );
}
