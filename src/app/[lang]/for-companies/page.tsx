import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { getCountries } from "@/lib/data";
import { COMPANY_CATEGORIES } from "@/lib/db/schema";
import { PageHero } from "@/components/ui";
import CompanyApplicationForm from "./ApplicationForm";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "for-companies", title: d.forCompanies.title, description: d.forCompanies.subtitle });
}

export default async function ForCompanies({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const f = d.forCompanies;
  const countries = getCountries().map((c) => ({ code: c.code, name: lang === "es" ? c.nameEs : c.nameEn })).sort((a, b) => a.name.localeCompare(b.name));
  return (
    <>
      <PageHero eyebrow={d.nav.forCompanies} title={f.title} sub={f.subtitle} />
      <div className="container-x py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-2xl font-bold">{f.formTitle}</h2>
          <CompanyApplicationForm lang={lang} countries={countries} categories={COMPANY_CATEGORIES.map((c) => ({ id: c, label: d.companies.categories[c] }))} />
        </div>
      </div>
    </>
  );
}
