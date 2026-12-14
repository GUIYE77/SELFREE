import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict, t } from "@/lib/i18n";
import { getCountries, listArticles, listCompanies, listProducts, localizeProduct } from "@/lib/data";
import { getMedia } from "@/lib/media";
import { AreaIcon, TrailLandscape } from "@/components/illustrations";
import { ArticleCard, CompanyCard, DataBadge, ProductCard, SectionHeader } from "@/components/ui";
import { NewsletterForm } from "@/components/forms";

export const dynamic = "force-dynamic";
const AREAS = ["energy", "water", "food", "housing"] as const;
const SIGNS = ["verified", "estimate", "user", "missing"] as const;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const h = d.home;
  const media = getMedia();
  const articles = listArticles({ lang, limit: 3 });
  const products = listProducts({ featured: true, limit: 4 }).map((p) => localizeProduct(p, lang));
  const companies = listCompanies().slice(0, 3);
  const countries = getCountries()
    .map((c) => ({ code: c.code, name: lang === "es" ? c.nameEs : c.nameEn }))
    .sort((a, b) => a.name.localeCompare(b.name, lang));
  const defaultCountry = lang === "es" ? "ES" : "US";

  return (
    <>
      {/* TABLERO DE INICIO DE RUTA */}
      <section className="relative overflow-hidden bg-forest text-sand" aria-labelledby="hero-title">
        <div className="container-x relative grid gap-10 pt-14 pb-4 sm:pt-20 lg:grid-cols-[1.45fr_1fr] lg:items-end lg:gap-16 lg:pt-24">
          <div className="pb-2">
            <h1 id="hero-title" className="max-w-[15ch] text-[2.6rem] leading-[1.04] !text-sand sm:text-[3.7rem] lg:text-[4.3rem]">
              {h.heroTitle}
            </h1>
            <p className="mt-7 max-w-xl text-[1.2rem] leading-8 text-sand/80">{h.heroSubtitle}</p>
          </div>

          <form
            action={path(lang, "calculator")}
            method="get"
            className="rounded-[var(--radius-sign)] bg-white p-6 text-ink shadow-[0_24px_48px_-24px_rgb(0_0_0/0.55)] sm:p-7"
            aria-labelledby="start-title"
          >
            <h2 id="start-title" className="text-[1.55rem] leading-tight font-bold">
              {h.startTitle}
            </h2>
            <p className="mt-1 text-[15px] text-ink-muted">{h.startText}</p>
            <label className="mt-5 block">
              <span className="label">{h.startCountry}</span>
              <select name="country" className="input" defaultValue={defaultCountry}>
                {countries.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name}
                  </option>
                ))}
              </select>
            </label>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <label className="block">
                <span className="label">{d.calc.household.adults}</span>
                <input name="adults" type="number" inputMode="numeric" min={1} max={12} defaultValue={2} className="input" />
              </label>
              <label className="block">
                <span className="label">{d.calc.household.children}</span>
                <input name="children" type="number" inputMode="numeric" min={0} max={12} defaultValue={0} className="input" />
              </label>
            </div>
            <button type="submit" className="btn-primary mt-6 w-full !min-h-13 !text-[18px]">
              {h.ctaCalc}
            </button>
            <Link
              href={path(lang, "products")}
              className="lift-sm mx-auto mt-4 block w-fit text-center font-display text-[16px] font-semibold text-forest underline decoration-leaf decoration-2 hover:decoration-forest"
            >
              {h.ctaProducts}
            </Link>
          </form>
        </div>

        {/* Pie del tablero: los temas que cubre la calculadora, sobre el paisaje */}
        <div className="relative mt-2 h-[370px] md:h-[260px]">
          <TrailLandscape className="absolute inset-0 h-full w-full" />
          <div className="container-x relative pt-[150px] md:pt-[136px]">
            <h2 className="sr-only">{h.routeTitle}</h2>
            <div className="relative">
              <span className="trail-draw absolute inset-x-[7%] top-[17px] hidden border-t-[3px] border-dashed border-sand/50 md:block" aria-hidden />
              <ol className="relative grid grid-cols-4 gap-x-3 gap-y-5 md:grid-cols-7">
                {d.calc.topics.map((s, i) => (
                  <li key={s} className="flex flex-col items-start md:items-center">
                    <span
                      className="waymark flex h-9 w-9 items-center justify-center rounded-full bg-sand font-display text-[15px] font-bold text-forest ring-4 ring-[#2C5F4B]"
                      style={{ animationDelay: `${0.25 + i * 0.12}s` }}
                    >
                      {i + 1}
                    </span>
                    <span className="mt-2 font-display text-[15px] font-semibold text-sand">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      {/* SEÑALES DE DATOS */}
      <section className="section bg-sand">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:items-start">
          <div>
            <h2 className="section-title">{h.signsTitle}</h2>
            <p className="section-sub">{h.signsText}</p>
            <p className="mt-6 text-[15px] text-ink-muted">{t(h.countriesLine, { n: countries.length })}</p>
            <Link href={path(lang, "methodology")} className="btn-secondary mt-6">
              {h.methodLink}
            </Link>
          </div>
          <ul className="rounded-[var(--radius-sign)] border-2 border-forest bg-white">
            {SIGNS.map((s, i) => (
              <li key={s} className={`grid gap-2 px-5 py-5 sm:grid-cols-[190px_1fr] sm:items-baseline sm:gap-5 sm:px-7 ${i > 0 ? "border-t border-sand-300" : ""}`}>
                <span>
                  <DataBadge status={s} label={d.dataStatus[s]} />
                </span>
                <span className="text-[16px] leading-7">{h.signs[s]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* POSTE INDICADOR DE ÁREAS */}
      <section className="relative overflow-hidden bg-forest text-sand" aria-labelledby="post-title">
        <div className="container-x relative grid gap-12 pt-20 pb-32 sm:pt-24 sm:pb-36 lg:grid-cols-[1fr_1.35fr] lg:items-center">
          <div>
            <h2 id="post-title" className="section-title !text-sand">
              {h.postTitle}
            </h2>
            <p className="mt-4 max-w-md text-lg text-sand/75">{h.areasSubtitle}</p>
            {media.hero && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={media.hero.url} alt={media.hero.alt ?? ""} className="mt-10 aspect-[4/3] w-full max-w-md rounded-[var(--radius-sign)] object-cover" loading="lazy" />
            )}
          </div>

          <div className="relative mx-auto w-full max-w-xl py-4">
            {/* Mástil */}
            <span className="absolute top-0 -bottom-40 left-3 w-3 rounded-sm bg-sand-300 sm:left-1/2 sm:-translate-x-1/2" aria-hidden />
            <span className="absolute left-1.5 top-0 h-4 w-6 rounded-sm bg-sand sm:left-1/2 sm:-translate-x-1/2" aria-hidden />
            <ul className="relative space-y-7">
              {AREAS.map((a, i) => {
                const right = i % 2 === 0;
                return (
                  <li key={a} className={`flex justify-start pl-5 ${right ? "sm:pl-[calc(50%-0.4rem)]" : "sm:justify-end sm:pl-0 sm:pr-[calc(50%-0.4rem)]"}`}>
                    <Link
                      href={path(lang, `hub/${a}`)}
                      data-dir={right ? "right" : "left"}
                      className={`post-arm group block w-[min(100%,20rem)] py-3.5 pl-5 pr-5 ${right ? "bg-sand text-forest hover:bg-white" : "bg-leaf-300 text-forest-900 hover:bg-leaf-100"}`}
                    >
                      <span className={`flex items-center gap-3 ${right ? "" : "sm:flex-row-reverse sm:text-right"}`}>
                        <AreaIcon area={a} className="h-6 w-6 shrink-0" />
                        <span className="font-display text-[1.6rem] leading-none font-bold">{d.areas[a].short}</span>
                      </span>
                      <span className={`mt-1.5 block text-[14px] leading-5 ${right ? "text-forest/75" : "text-forest-900/80 sm:text-right"}`}>{d.areas[a].title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
        <TrailLandscape className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] w-full [&_g]:hidden" />
      </section>

      {/* QUÉ DA EL INFORME */}
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div>
            <h2 className="section-title">{h.calcTitle}</h2>
            <p className="section-sub">{h.calcSubtitle}</p>
            <Link href={path(lang, "calculator")} className="btn-primary mt-8 !px-7 !text-[18px]">
              {h.ctaCalc}
            </Link>
          </div>
          <div className="sign-board rounded-[var(--radius-sign)] p-7 sm:p-9">
            <h3 className="text-[1.35rem] font-bold !text-sand">{h.reportTitle}</h3>
            <dl className="mt-5 space-y-3.5">
              {h.report.map((r) => (
                <div key={r.k} className="leader-row text-sand">
                  <dt className="font-display text-[18px] font-semibold">{r.k}</dt>
                  <span className="leader" aria-hidden />
                  <dd className="text-[15px] text-sand/75">{r.v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* PRODUCTOS */}
      {products.length > 0 && (
        <section className="section border-t border-sand-300 bg-sand/50">
          <div className="container-x">
            <SectionHeader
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
        <section className="section">
          <div className="container-x">
            <SectionHeader
              title={h.articlesTitle}
              sub={h.articlesSubtitle}
              action={<Link href={path(lang, "blog")} className="btn-secondary">{d.common.viewAll}</Link>}
            />
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {articles.map((a) => <ArticleCard key={a.id} a={a} lang={lang} />)}
            </div>
          </div>
        </section>
      )}

      {/* EMPRESAS */}
      <section className="section border-t border-sand-300 bg-sand/50">
        <div className="container-x">
          <SectionHeader
            title={h.companiesTitle}
            sub={h.companiesSubtitle}
            action={<Link href={path(lang, "companies")} className="btn-secondary">{d.common.viewAll}</Link>}
          />
          {companies.length ? (
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {companies.map((c) => <CompanyCard key={c.id} c={c} lang={lang} />)}
            </div>
          ) : (
            <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-[var(--radius-sign)] border-2 border-dashed border-leaf bg-white p-7 sm:flex-row sm:items-center">
              <p className="font-display text-[1.3rem] font-semibold text-forest">{h.companiesEmpty}</p>
              <Link href={path(lang, "for-companies")} className="btn-primary">
                {h.companiesEmptyCta}
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* BOLETÍN */}
      <section className="py-20 sm:py-24">
        <div className="container-x">
          <div className="sign-board grid items-center gap-8 rounded-[var(--radius-sign)] p-8 sm:p-12 lg:grid-cols-2">
            <div>
              <h2 className="text-[2rem] leading-tight font-bold !text-sand">{h.newsletterTitle}</h2>
              <p className="mt-3 text-sand/75">{h.newsletterText}</p>
            </div>
            <NewsletterForm lang={lang} labels={d.newsletter} dark />
          </div>
        </div>
      </section>
    </>
  );
}
