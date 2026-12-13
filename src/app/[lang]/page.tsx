import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { listArticles, listCompanies, listProducts, localizeProduct } from "@/lib/data";
import { getMedia } from "@/lib/media";
import { HeroScene, AREA_ART, AreaIcon } from "@/components/illustrations";
import { ArticleCard, CompanyCard, ProductCard, SectionHeader } from "@/components/ui";
import { NewsletterForm } from "@/components/forms";

export const dynamic = "force-dynamic";
const AREAS = ["energy", "water", "food", "housing"] as const;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const h = d.home;
  const media = getMedia();
  const articles = listArticles({ lang, limit: 3 });
  const products = listProducts({ featured: true, limit: 4 }).map((p) => localizeProduct(p, lang));
  const companies = listCompanies().slice(0, 3);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-sand">
        <div className="bg-grain absolute inset-0 opacity-70" aria-hidden />
        <div className="absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-leaf/15 blur-3xl" aria-hidden />
        <div className="container-x relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_1fr] lg:py-24">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white/80 px-3.5 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-leaf ring-1 ring-forest/5">
              <span className="h-1.5 w-1.5 rounded-full bg-leaf" /> {h.eyebrow}
            </p>
            <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.05] sm:text-6xl lg:text-[4.1rem]">{h.heroTitle}</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-muted sm:text-xl">{h.heroSubtitle}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href={path(lang, "calculator")} className="btn-primary !px-7 !py-4 text-[15px]">
                {h.ctaCalc} <span aria-hidden>→</span>
              </Link>
              <Link href={path(lang, "products")} className="btn-secondary !px-7 !py-4 text-[15px]">
                {h.ctaProducts}
              </Link>
            </div>
            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-ink-muted">
              {h.trust.map((x) => (
                <li key={x} className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-leaf" viewBox="0 0 20 20" fill="currentColor" aria-hidden><path d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z" /></svg>
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative">
            <div className="overflow-hidden rounded-[2.25rem] shadow-lift ring-1 ring-forest/10">
              {media.hero ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={media.hero.url} alt={media.hero.alt ?? ""} className="aspect-[4/3] w-full object-cover" fetchPriority="high" />
              ) : (
                <HeroScene className="block h-auto w-full" title={d.meta.tagline} />
              )}
            </div>
            <div className="absolute -bottom-6 -left-4 hidden rounded-2xl bg-white p-4 shadow-lift ring-1 ring-forest/5 sm:block">
              <div className="flex items-center gap-3">
                {AREAS.map((a) => (
                  <span key={a} className="flex h-10 w-10 items-center justify-center rounded-xl bg-leaf-100 text-forest" title={d.areas[a].short}>
                    <AreaIcon area={a} className="h-5 w-5" />
                  </span>
                ))}
              </div>
              <p className="mt-2 text-xs font-semibold tracking-[0.2em] text-forest">ENERGY · WATER · FOOD · HOME</p>
            </div>
          </div>
        </div>
      </section>

      {/* ÁREAS */}
      <section className="section">
        <div className="container-x">
          <SectionHeader eyebrow={d.nav.areas} title={h.areasTitle} sub={h.areasSubtitle} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {AREAS.map((a, i) => {
              const Art = AREA_ART[a];
              const m = media[a];
              return (
                <Link key={a} href={path(lang, `hub/${a}`)} className="card group overflow-hidden transition hover:-translate-y-1 hover:shadow-lift">
                  <div className="aspect-[4/3] overflow-hidden">
                    {m ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={m.url} alt={m.alt ?? d.areas[a].title} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" loading="lazy" />
                    ) : (
                      <Art className="h-full w-full transition duration-500 group-hover:scale-105" title={d.areas[a].title} />
                    )}
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-bold text-leaf">0{i + 1}</span>
                      <AreaIcon area={a} className="h-5 w-5 text-forest" />
                    </div>
                    <h3 className="mt-3 text-xl font-bold">{d.areas[a].title}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink-muted">{d.areas[a].desc}</p>
                    <p className="mt-4 text-sm font-semibold text-forest group-hover:text-leaf">{d.common.learnMore} →</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CALCULADORA */}
      <section className="relative overflow-hidden bg-forest text-white">
        <div className="absolute inset-0 opacity-[0.07] bg-grain [filter:invert(1)]" aria-hidden />
        <div className="container-x relative grid items-center gap-14 py-20 sm:py-28 lg:grid-cols-2">
          <div>
            <p className="eyebrow !text-leaf-300">{d.nav.calculator}</p>
            <h2 className="mt-3 text-3xl font-extrabold !text-white sm:text-5xl">{h.calcTitle}</h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-white/75">{h.calcSubtitle}</p>
            <ul className="mt-8 space-y-3">
              {h.calcPoints.map((p) => (
                <li key={p} className="flex items-start gap-3 text-white/90">
                  <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-leaf text-[11px] font-bold">✓</span>
                  {p}
                </li>
              ))}
            </ul>
            <Link href={path(lang, "calculator")} className="btn-light mt-10 !px-7 !py-4">
              {h.calcCta} →
            </Link>
          </div>
          <div className="rounded-3xl bg-white p-6 text-ink shadow-lift sm:p-8" aria-label={h.calcPreviewTitle}>
            <div className="flex items-center justify-between">
              <p className="font-display font-bold text-forest">{h.calcPreviewTitle}</p>
              <div className="flex gap-1 rounded-full bg-sand p-1 text-[11px] font-semibold">
                {Object.values(d.calc.results.scenarios).map((s, i) => (
                  <span key={s} className={`rounded-full px-2.5 py-1 ${i === 1 ? "bg-forest text-white" : "text-ink-muted"}`}>{s}</span>
                ))}
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {[d.calc.results.kpi.investment, d.calc.results.kpi.income, d.calc.results.kpi.payback, d.calc.results.kpi.selfSufficiency].map((k) => (
                <div key={k} className="rounded-2xl bg-sand p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-wide text-ink-muted">{k}</p>
                  <div className="mt-3 h-6 w-2/3 rounded-md bg-forest/15" />
                </div>
              ))}
            </div>
            <div className="mt-6 space-y-3">
              {(["energy", "water", "food"] as const).map((a, i) => (
                <div key={a}>
                  <div className="flex justify-between text-xs font-semibold text-forest">
                    <span>{d.calc.results.lines[a]}</span>
                  </div>
                  <div className="mt-1.5 h-2.5 rounded-full bg-sand">
                    <div className="h-2.5 rounded-full bg-leaf" style={{ width: `${[72, 48, 35][i]}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-[11px] text-ink-muted">{h.calcPreviewNote}</p>
          </div>
        </div>
      </section>

      {/* CÓMO FUNCIONA */}
      <section className="section bg-sand/60">
        <div className="container-x">
          <SectionHeader eyebrow="1 · 2 · 3" title={h.howTitle} />
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {h.how.map((s, i) => (
              <li key={s.t} className="card p-8">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-forest font-display text-lg font-extrabold text-white">{i + 1}</span>
                <h3 className="mt-5 text-xl font-bold">{s.t}</h3>
                <p className="mt-2 text-ink-muted">{s.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* PRODUCTOS */}
      {products.length > 0 && (
        <section className="section">
          <div className="container-x">
            <SectionHeader
              eyebrow={d.nav.products}
              title={h.productsTitle}
              sub={h.productsSubtitle}
              action={<Link href={path(lang, "products")} className="btn-secondary">{d.common.viewAll}</Link>}
            />
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((p) => <ProductCard key={p.id} p={p} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      {/* ARTÍCULOS */}
      {articles.length > 0 && (
        <section className="section bg-sand/60">
          <div className="container-x">
            <SectionHeader
              eyebrow={d.nav.blog}
              title={h.articlesTitle}
              sub={h.articlesSubtitle}
              action={<Link href={path(lang, "blog")} className="btn-secondary">{d.common.viewAll}</Link>}
            />
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {articles.map((a) => <ArticleCard key={a.id} a={a} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      {/* EMPRESAS */}
      <section className="section">
        <div className="container-x">
          <SectionHeader
            eyebrow={d.nav.companies}
            title={h.companiesTitle}
            sub={h.companiesSubtitle}
            action={<Link href={path(lang, "companies")} className="btn-secondary">{d.common.viewAll}</Link>}
          />
          {companies.length ? (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {companies.map((c) => <CompanyCard key={c.id} c={c} lang={lang} />)}
            </div>
          ) : (
            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-3xl border border-dashed border-leaf/40 bg-leaf-100/40 p-8 sm:flex-row sm:items-center">
              <p className="text-lg font-semibold text-forest">{h.companiesEmpty}</p>
              <Link href={path(lang, "for-companies")} className="btn-primary">{h.companiesEmptyCta} →</Link>
            </div>
          )}
        </div>
      </section>

      {/* NEWSLETTER */}
      <section className="pb-24">
        <div className="container-x">
          <div className="grid items-center gap-8 rounded-[2rem] bg-forest-900 p-8 text-white sm:p-12 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-extrabold !text-white">{h.newsletterTitle}</h2>
              <p className="mt-3 text-white/70">{h.newsletterText}</p>
            </div>
            <NewsletterForm lang={lang} labels={d.newsletter} dark />
          </div>
        </div>
      </section>
    </>
  );
}
