import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { activeTier, getCompany, getCountries } from "@/lib/data";
import { Breadcrumbs, SponsorBadge } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const c = getCompany(slug);
  if (!c) return {};
  return pageMeta({ lang, route: "companies", rest: [slug], title: c.name, description: (lang === "es" ? c.descEs : c.descEn).slice(0, 160), image: c.logoUrl });
}

export default async function CompanyPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const c = getCompany(slug);
  if (!c) notFound();
  const d = getDict(lang);
  const tier = activeTier(c);
  const names = Object.fromEntries(getCountries(false).map((k) => [k.code, lang === "es" ? k.nameEs : k.nameEn]));
  const services = lang === "es" ? c.servicesEs : c.servicesEn;
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: c.name,
    description: lang === "es" ? c.descEs : c.descEn,
    url: c.website ?? SITE_URL + path(lang, "companies", c.slug),
    ...(c.logoUrl ? { logo: c.logoUrl } : {}),
    ...(c.phone ? { telephone: c.phone } : {}),
    areaServed: c.countries.map((k) => names[k] ?? k),
  };
  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ href: `/${lang}`, label: "Selfora" }, { href: path(lang, "companies"), label: d.nav.companies }, { label: c.name }]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div>
          <div className="flex items-center gap-5">
            <div className="flex h-20 w-20 items-center justify-center overflow-hidden rounded-3xl bg-sand text-2xl font-extrabold text-forest">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {c.logoUrl ? <img src={c.logoUrl} alt={`${c.name} logo`} className="h-full w-full object-contain" /> : c.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-4xl font-extrabold">{c.name}</h1>
              <div className="mt-2 flex flex-wrap gap-2">
                {tier !== "none" && <SponsorBadge label={d.common.sponsored} />}
                {c.verified && <span className="chip bg-leaf-100 text-forest">✓ {d.common.verified}</span>}
                {c.categories.map((k) => <span key={k} className="chip bg-sand text-forest">{d.companies.categories[k]}</span>)}
              </div>
            </div>
          </div>
          {tier !== "none" && <p className="mt-4 text-xs text-ink-muted">{d.companies.sponsorNote}</p>}
          <p className="mt-8 whitespace-pre-line text-lg leading-8 text-ink">{lang === "es" ? c.descEs : c.descEn}</p>
          {services.length > 0 && (
            <section className="mt-10">
              <h2 className="text-xl font-bold">{d.companies.services}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {services.map((s) => <li key={s} className="rounded-xl bg-sand/70 px-4 py-3 text-sm">{s}</li>)}
              </ul>
            </section>
          )}
        </div>
        <aside className="card h-fit space-y-5 p-6">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-ink-muted">{d.companies.serviceArea}</h2>
            <p className="mt-2 text-sm">{c.countries.map((k) => names[k] ?? k).join(", ") || d.companies.allCountries}</p>
            {c.regions.length > 0 && <p className="mt-1 text-xs text-ink-muted">{c.regions.join(", ")}</p>}
          </div>
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-ink-muted">{d.companies.contact}</h2>
            <ul className="mt-2 space-y-1 text-sm">
              {c.website && <li><a href={c.website} target="_blank" rel={`noopener ${tier !== "none" ? "sponsored" : ""}`} className="font-semibold text-forest underline">{d.companies.website} ↗</a></li>}
              {c.phone && <li><a href={`tel:${c.phone}`}>{c.phone}</a></li>}
              {c.address && <li className="text-ink-muted">{c.address}</li>}
            </ul>
          </div>
          {c.acceptsQuotes && c.email && (
            <Link href={`${path(lang, "quote")}?company=${c.id}`} className="btn-primary w-full">{d.companies.requestQuote}</Link>
          )}
        </aside>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
