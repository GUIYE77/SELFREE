import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { countryName, getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getCountries } from "@/lib/data";
import { AREA_TO_COMPANY_CATEGORIES } from "@/lib/data";
import { PageHero } from "@/components/ui";
import CompanyApplicationForm from "./ApplicationForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "for-companies", title: d.seo.forCompanies.title, description: d.seo.forCompanies.description });
}

export default async function ForCompanies({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ plan?: string }> }) {
  const { lang } = await params;
  const { plan } = await searchParams;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const f = d.forCompanies;
  const countries = getCountries().map((c) => ({ code: c.code, name: countryName(c, lang) })).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHero eyebrow={d.nav.forCompanies} title={f.title} sub={f.subtitle} />
      <div className="container-x py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold">{f.formTitle}</h2>
          <CompanyApplicationForm lang={lang} plan={plan === "featured" ? "featured" : "listing"} countries={countries} groups={Object.entries(AREA_TO_COMPANY_CATEGORIES).map(([area, ids]) => ({ title: d.areas[area as keyof typeof d.areas].short, items: ids.map((c) => ({ id: c, label: d.companies.categories[c] })) }))} />
        </div>
      </div>
    </>
  );
}
