import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { countryName, getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { activeTier, getCountries, listCompanies } from "@/lib/data";
import { COMPANY_CATEGORIES } from "@/lib/db/schema";
import { CompanyCard, PageHero } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "companies", title: d.seo.companies.title, description: d.seo.companies.description });
}

export default async function CompaniesPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ country?: string; region?: string; category?: string }> }) {
  const { lang } = await params;
  const sp = await searchParams;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const countries = getCountries();
  const country = countries.find((c) => c.code === sp.country);
  const category = COMPANY_CATEGORIES.includes(sp.category as never) ? sp.category : undefined;
  const region = country && sp.region ? sp.region : undefined;
  const all = listCompanies({ country: country?.code, category, region: country?.regions.find((r) => r.code === region)?.name });
  const featured = all.filter((c) => activeTier(c) !== "none");
  const rest = all.filter((c) => activeTier(c) === "none");

  return (
    <>
      <PageHero unfold eyebrow={d.nav.companies} title={d.companies.title} sub={d.companies.subtitle} />
      <div className="container-x py-12">
        <form className="card grid gap-4 p-5 sm:grid-cols-[1fr_1fr_1fr_auto]" method="get">
          <label>
            <span className="label">{d.common.country}</span>
            <select name="country" defaultValue={country?.code ?? ""} className="input">
              <option value="">{d.companies.allCountries}</option>
              {countries.map((c) => <option key={c.code} value={c.code}>{countryName(c, lang)}</option>)}
            </select>
          </label>
          <label>
            <span className="label">{d.common.region}</span>
            <select name="region" defaultValue={region ?? ""} className="input" disabled={!country?.regions.length}>
              <option value="">{d.common.all}</option>
              {country?.regions.map((r) => <option key={r.code} value={r.code}>{r.name}</option>)}
            </select>
          </label>
          <label>
            <span className="label">{d.common.category}</span>
            <select name="category" defaultValue={category ?? ""} className="input">
              <option value="">{d.common.all}</option>
              {COMPANY_CATEGORIES.map((c) => <option key={c} value={c}>{d.companies.categories[c]}</option>)}
            </select>
          </label>
          <button className="btn-primary self-end">{d.common.filter}</button>
        </form>

        {featured.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">{d.companies.featured}</h2>
            <p className="mt-1 text-xs text-ink-muted">{d.companies.sponsorNote}</p>
            <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{featured.map((c) => <CompanyCard key={c.id} c={c} lang={lang} />)}</div>
          </section>
        )}

        {rest.length > 0 && (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{rest.map((c) => <CompanyCard key={c.id} c={c} lang={lang} />)}</div>
        )}

        {all.length === 0 && (
          <div className="mt-12 rounded-xl border border-dashed border-leaf/40 bg-leaf-100/40 p-10 text-center">
            <p className="text-lg font-semibold text-forest">{d.companies.empty}</p>
            <Link href={path(lang, "for-companies")} className="btn-primary mt-6">{d.companies.emptyCta}</Link>
          </div>
        )}
      </div>
    </>
  );
}
