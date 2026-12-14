import { notFound } from "next/navigation";
import { LOCALE_META, isLocale, path } from "@/lib/i18n/config";
import { countryName, getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { AREA_TO_COMPANY_CATEGORIES, getCountries, listCompanies } from "@/lib/data";
import { PageHero } from "@/components/ui";
import QuoteForm from "./QuoteForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "quote", title: d.quote.title, description: d.quote.subtitle, noindex: true });
}

export default async function QuotePage({
  params,
  searchParams,
}: {
  params: Promise<{ lang: string }>;
  searchParams: Promise<{ area?: string; country?: string; region?: string; kwh?: string; calc?: string; company?: string }>;
}) {
  const { lang } = await params;
  const sp = await searchParams;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const countries = getCountries().map((c) => ({ code: c.code, name: countryName(c, lang), currency: c.currency, regions: c.regions.map((r) => ({ code: r.code, name: r.name })) })).sort((a, b) => a.name.localeCompare(b.name, lang));
  const companies = listCompanies({ acceptsQuotes: true }).map((c) => ({ id: c.id, name: c.name, countries: c.countries, regions: c.regions, categories: c.categories as string[] }));
  const preCompany = companies.find((c) => String(c.id) === sp.company);
  const area = (["energy", "water", "food", "housing"] as const).find((a) => a === sp.area) ?? (preCompany ? (Object.entries(AREA_TO_COMPANY_CATEGORIES).find(([, cats]) => cats.some((k) => preCompany.categories.includes(k)))?.[0] as "energy") : "energy") ?? "energy";

  return (
    <>
      <PageHero eyebrow={d.nav.companies} title={d.quote.title} sub={d.quote.subtitle} />
      <div className="container-x py-12">
        <QuoteForm
          lang={lang}
          countries={countries}
          companies={companies}
          areaCategories={AREA_TO_COMPANY_CATEGORIES}
          privacyHref={path(lang, "privacy")}
          initial={{
            area,
            country: sp.country ?? preCompany?.countries[0] ?? LOCALE_META[lang].defaultCountry,
            region: sp.region ?? "",
            kwh: sp.kwh ?? "",
            calc: sp.calc ?? "",
            companyIds: preCompany ? [preCompany.id] : [],
          }}
        />
      </div>
    </>
  );
}
