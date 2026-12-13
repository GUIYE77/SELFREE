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
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {f.plans.map((p, i) => (
            <div key={p.id} className={`card p-6 ${i === 1 ? "ring-2 ring-sun/40" : ""}`}>
              <p className="eyebrow">0{i + 1}</p>
              <h2 className="mt-2 text-xl font-bold">{p.name}</h2>
              <p className="mt-2 text-sm text-ink-muted">{p.desc}</p>
            </div>
          ))}
        </div>
        <p className="mt-4 text-xs text-ink-muted">{f.plansNote}</p>
        <div className="mx-auto mt-14 max-w-3xl">
          <h2 className="text-2xl font-extrabold">{f.formTitle}</h2>
          <CompanyApplicationForm lang={lang} countries={countries} categories={COMPANY_CATEGORIES.map((c) => ({ id: c, label: d.companies.categories[c] }))} />
        </div>
      </div>
    </>
  );
}
