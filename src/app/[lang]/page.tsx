import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict, t } from "@/lib/i18n";
import { listCompanies } from "@/lib/data";
import { ProductArt } from "@/components/product-art";
import { EggsScene } from "@/components/tools/birds";
import { TOOL_TEXT } from "@/lib/tools/text";
import { TOOLS, TOOL_ART, TOOL_SLUGS } from "@/lib/tools/routes";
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
  const T = TOOL_TEXT[lang];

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

          <div
            className="rounded-[var(--radius-sign)] bg-white p-6 text-ink shadow-[0_24px_48px_-24px_rgb(0_0_0/0.55)] sm:p-7"
            aria-labelledby="start-title"
          >
            <h2 id="start-title" className="text-[1.55rem] leading-tight font-bold">
              {h.startTitle}
            </h2>
            <p className="mt-1 text-[15px] text-ink-muted">{h.startText}</p>
            <ul className="mt-5 grid gap-2.5">
              {TOOLS.map((id) => (
                <li key={id}>
                  <Link
                    href={path(lang, "calculator", TOOL_SLUGS[id][lang])}
                    className="group flex items-center gap-4 rounded-xl border-2 border-sand-200 px-3 py-2.5 transition-[border-color,background-color,transform] duration-200 hover:-translate-y-0.5 hover:border-leaf hover:bg-leaf-100/40 focus-visible:border-leaf"
                  >
                    <span className="grid h-14 w-16 shrink-0 place-items-center rounded-lg bg-leaf-100/60">
                      {id === "eggs" ? (
                        <EggsScene className="h-12 w-14 transition-transform duration-300 group-hover:scale-110" />
                      ) : (
                        <ProductArt kind={TOOL_ART[id]} className="h-12 w-14 transition-transform duration-300 group-hover:scale-110" />
                      )}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-[17px] leading-snug font-semibold text-forest">{T.tools[id].name}</span>
                      <span className="mt-0.5 block text-[13.5px] leading-snug text-ink-muted">{T.tools[id].short}</span>
                    </span>
                    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 shrink-0 text-leaf transition-transform duration-200 group-hover:translate-x-1">
                      <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={path(lang, "products")}
              className="lift-sm mx-auto mt-5 block w-fit text-center font-display text-[16px] font-semibold text-forest underline decoration-leaf decoration-2 hover:decoration-forest"
            >
              {h.ctaProducts}
            </Link>
          </div>
        </div>

        {/* Pie del tablero: paisaje */}
        <div className="relative mt-2 h-[115px] sm:h-[145px] md:h-[165px]">
          <TrailLandscape className="absolute inset-0 h-full w-full" />
        </div>
      </section>

      {/* POSTE INDICADOR DE ÁREAS */}
      <section className="relative overflow-hidden bg-forest text-sand" aria-labelledby="post-title">
        <div className="container-x relative grid gap-12 pt-12 pb-32 sm:pt-16 sm:pb-36 lg:grid-cols-[1fr_1.35fr] lg:items-start">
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
        <Reveal className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <div>
            <p className="rise inline-flex items-center gap-2 rounded-full bg-forest px-3.5 py-1.5 font-display text-[14px] font-semibold text-sand">
              <AreaIcon area="housing" className="h-4 w-4" /> {h.biz.badge}
            </p>
            <h2 id="biz-title" className="rise section-title mt-5" style={{ "--d": "0.08s" } as React.CSSProperties}>
              {h.biz.title}
            </h2>
            <p className="rise section-sub" style={{ "--d": "0.16s" } as React.CSSProperties}>{h.biz.text}</p>

            <p className="rise mt-9 font-display text-[15px] font-semibold tracking-wide text-leaf uppercase" style={{ "--d": "0.22s" } as React.CSSProperties}>{h.biz.reachTitle}</p>
            <ul className="mt-4 space-y-3">
              {h.biz.reach.map((r, i) => (
                <li key={r.t} className="rise flex items-start gap-3.5" style={{ "--d": `${0.28 + i * 0.08}s` } as React.CSSProperties}>
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-forest shadow-sm ring-1 ring-sand-300">
                    <ReachIcon i={i} />
                  </span>
                  <span>
                    <span className="block font-display text-[17px] font-semibold text-forest">{r.t}</span>
                    <span className="block text-[14px] leading-5 text-ink-muted">{r.d}</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="rise mt-9 flex flex-wrap items-center gap-x-5 gap-y-3" style={{ "--d": "0.5s" } as React.CSSProperties}>
              <Link href={path(lang, "companies")} className="btn-secondary">{h.biz.secondary}</Link>
              {companies.length > 0 && <span className="text-[14px] text-ink-muted">{t(h.biz.listed, { n: companies.length })}</span>}
            </div>
          </div>

          {/* Dos formas de aparecer */}
          <div className="grid gap-5 sm:grid-cols-2 sm:items-stretch">
            {h.biz.plans.map((pl, i) => {
              const top = i === h.biz.plans.length - 1;
              return (
                <div
                  key={pl.id}
                  className={`rise lift relative flex flex-col rounded-2xl p-6 sm:p-7 ${top ? "sign-board text-sand sm:-my-4" : "border border-sand-300 bg-white"}`}
                  style={{ "--d": `${0.3 + i * 0.15}s` } as React.CSSProperties}
                >
                  {pl.tag && (
                    <span className="absolute -top-3 right-5 inline-flex items-center gap-1.5 rounded-full bg-sun px-3 py-1 font-display text-[13px] font-bold text-forest-900 shadow-sm">
                      <BizIcon i={2} small /> {pl.tag}
                    </span>
                  )}
                  <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${top ? "bg-sand/15 text-sand" : "bg-leaf-100 text-forest"}`}>
                    <BizIcon i={top ? 3 : 0} />
                  </span>
                  <p className={`mt-5 font-display text-[1.4rem] leading-tight font-bold ${top ? "text-sand" : "text-forest"}`}>{pl.name}</p>
                  <p className={`mt-1.5 text-[14px] ${top ? "text-sand/75" : "text-ink-muted"}`}>{pl.d}</p>
                  <ul className={`mt-5 flex-1 space-y-2.5 border-t pt-5 text-[14.5px] leading-5 ${top ? "border-sand/15" : "border-sand-300"}`}>
                    {pl.items.map((it) => (
                      <li key={it} className="flex gap-2.5">
                        <svg viewBox="0 0 20 20" className={`mt-0.5 h-4 w-4 shrink-0 ${top ? "text-leaf-300" : "text-leaf"}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 10.5l4 4 8-9" /></svg>
                        <span>{it}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={`${path(lang, "for-companies")}?plan=${pl.id}`} className={`mt-7 justify-center ${top ? "btn-light" : "btn-primary"}`}>
                    {pl.cta}
                  </Link>
                </div>
              );
            })}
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
function ReachIcon({ i }: { i: number }) {
  const paths = [
    "M4 5h16v14H4zM4 9h16M8 13h5M8 16h3", // directorio
    "M12 3v18M12 5h7l-1.5 2.5L19 10h-7M12 13H5l1.5 2.5L5 18h7", // áreas (poste)
    "M6 3h12v18H6zM9 7h6M9 11h2M13 11h2M9 15h2M13 15h2", // calculadora
  ];
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[i % paths.length]} />
    </svg>
  );
}

function BizIcon({ i, small }: { i: number; small?: boolean }) {
  const paths = [
    "M4 5h16v14H4zM4 9h16M8 13h5M8 16h3", // ficha en el directorio
    "M4 6h16v12H4zM4 7l8 6 8-6", // solicitudes
    "M12 3l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.4 6.8 19.1l1-5.8L3.5 9.2l5.9-.9z", // clientes cualificados
    "M5 21V4M5 4h11l-2 4 2 4H5", // patrocinio
  ];
  return (
    <svg viewBox="0 0 24 24" className={small ? "h-3.5 w-3.5" : "h-5 w-5"} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d={paths[i % paths.length]} />
    </svg>
  );
}
