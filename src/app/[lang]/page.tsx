import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict, t } from "@/lib/i18n";
import { getCountries, listCompanies } from "@/lib/data";
import { getMedia } from "@/lib/media";
import { AreaIcon, TrailLandscape } from "@/components/illustrations";
import { NewsletterForm } from "@/components/forms";
import Reveal from "@/components/Reveal";

export const dynamic = "force-dynamic";
const AREAS = ["energy", "water", "food", "housing"] as const;

export default async function Home({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const h = d.home;
  const media = getMedia();
  const companies = listCompanies();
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

          <Reveal className="relative mx-auto w-full max-w-xl py-4">
            {/* Mástil */}
            <span className="absolute top-0 -bottom-40 left-3 w-3 sm:left-1/2 sm:-translate-x-1/2" aria-hidden>
              <span className="mast-grow block h-full w-full rounded-sm bg-sand-300" />
            </span>
            <span className="absolute left-1.5 top-0 h-4 w-6 rounded-sm bg-sand sm:left-1/2 sm:-translate-x-1/2" aria-hidden />
            <ul className="relative space-y-7">
              {AREAS.map((a, i) => {
                const right = i % 2 === 0;
                return (
                  <li
                    key={a}
                    data-dir={right ? "right" : "left"}
                    style={{ "--d": `${0.35 + i * 0.16}s` } as React.CSSProperties}
                    className={`arm-swing flex justify-start pl-5 ${right ? "sm:pl-[calc(50%-0.4rem)]" : "sm:justify-end sm:pl-0 sm:pr-[calc(50%-0.4rem)]"}`}
                  >
                    <Link
                      href={path(lang, `hub/${a}`)}
                      data-dir={right ? "right" : "left"}
                      className={`post-arm group block w-[min(100%,20rem)] py-3.5 pl-5 pr-5 ${right ? "bg-sand text-forest hover:bg-white" : "bg-leaf-300 text-forest-900 hover:bg-leaf-100"}`}
                    >
                      <span className={`flex items-center gap-3 ${right ? "" : "sm:flex-row-reverse sm:text-right"}`}>
                        <AreaIcon area={a} className="arm-icon h-6 w-6 shrink-0" />
                        <span className="font-display text-[1.6rem] leading-none font-bold">{d.areas[a].short}</span>
                      </span>
                      <span className={`mt-1.5 block text-[14px] leading-5 ${right ? "text-forest/75" : "text-forest-900/80 sm:text-right"}`}>{d.areas[a].title}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
        <TrailLandscape className="pointer-events-none absolute inset-x-0 bottom-0 h-[110px] w-full [&_g]:hidden" />
      </section>

      {/* PARA EMPRESAS */}
      <section className="section relative overflow-hidden bg-sand" aria-labelledby="biz-title">
        <Reveal className="container-x grid gap-14 lg:grid-cols-[1.05fr_1fr] lg:items-center">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 font-display text-[14px] font-semibold text-sand">
              <AreaIcon area="housing" className="h-4 w-4" /> {h.biz.badge}
            </p>
            <h2 id="biz-title" className="rise section-title mt-5" style={{ "--d": "0.08s" } as React.CSSProperties}>
              {h.biz.title}
            </h2>
            <p className="rise section-sub" style={{ "--d": "0.16s" } as React.CSSProperties}>{h.biz.text}</p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {h.biz.points.map((pt, i) => (
                <li key={pt.t} className="rise lift flex gap-3.5 rounded-xl border border-sand-300 bg-white p-4" style={{ "--d": `${0.22 + i * 0.08}s` } as React.CSSProperties}>
                  <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-leaf-100 text-forest">
                    <BizIcon i={i} />
                  </span>
                  <span>
                    <span className="block font-display text-[17px] font-semibold text-forest">{pt.t}</span>
                    <span className="mt-0.5 block text-[14px] leading-5 text-ink-muted">{pt.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="rise mt-9 flex flex-wrap gap-3" style={{ "--d": "0.55s" } as React.CSSProperties}>
              <Link href={path(lang, "for-companies")} className="btn-primary !px-7 !text-[18px]">
                {h.biz.cta}
              </Link>
              <Link href={path(lang, "companies")} className="btn-secondary">
                {h.biz.secondary}
              </Link>
            </div>
          </div>

          {/* Ruta del cliente hasta la empresa */}
          <div className="sign-board relative rounded-[var(--radius-sign)] p-7 sm:p-10">
            <p className="font-display text-[1.35rem] font-bold text-sand">{h.biz.flowTitle}</p>
            <ol className="relative mt-8 space-y-7">
              <span className="trail-grow absolute top-4 bottom-4 left-[17px] border-l-[3px] border-dashed border-sand/40" aria-hidden />
              {h.biz.flow.map((st, i) => (
                <li key={st.t} className="rise relative flex gap-4" style={{ "--d": `${0.35 + i * 0.18}s` } as React.CSSProperties}>
                  <span className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-[15px] font-bold ring-4 ring-forest ${i === h.biz.flow.length - 1 ? "bg-leaf-300 text-forest-900" : "bg-sand text-forest"}`}>
                    {i + 1}
                  </span>
                  <span>
                    <span className="block font-display text-[18px] font-semibold text-sand">{st.t}</span>
                    <span className="mt-1 block text-[14px] leading-5 text-sand/70">{st.d}</span>
                  </span>
                </li>
              ))}
            </ol>
            {companies.length > 0 && (
              <p className="mt-8 border-t border-sand/15 pt-5 text-[14px] text-sand/70">{t(h.biz.listed, { n: companies.length })}</p>
            )}
          </div>
        </Reveal>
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

/** Iconos de las ventajas para empresas (trazo, a juego con los iconos de área). */
function BizIcon({ i }: { i: number }) {
  const paths = [
    "M4 5h16v14H4zM4 9h16M8 13h5M8 16h3", // ficha en el directorio
    "M4 6h16v12H4zM4 7l8 6 8-6", // solicitudes
    "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z", // clientes cualificados
    "M5 21V4M5 4h11l-2 4 2 4H5", // patrocinio
  ];
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[i % paths.length]} />
    </svg>
  );
}
