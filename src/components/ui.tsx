import Link from "next/link";
import { SITE_URL } from "@/lib/seo";
import { GUIDE_ART } from "@/lib/guides";
import { path, type Locale } from "@/lib/i18n/config";
import { fmtDate, fmtMoney, getDict, t } from "@/lib/i18n";
import { activeTier, listCompanies, type Article, type Company, type LocalizedProduct } from "@/lib/data";
import { AREA_ART, AreaIcon, TrailLandscape } from "./illustrations";
import { ProductArt, hasProductArt } from "./product-art";

/** Cabecera de sección. `eyebrow` se acepta por compatibilidad pero no se pinta: el titular basta. */
export function SectionHeader({ title, sub, action }: { eyebrow?: string; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        <h2 className="section-title">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export { DataBadge, StatusIcon } from "./badges";
import { DataBadge } from "./badges";

export function SponsorBadge({ label }: { label: string }) {
  return (
    <span className="chip bg-sun text-forest-900">
      <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="currentColor" aria-hidden>
        <path d="M3 2.5h10v11l-5-3-5 3v-11Z" />
      </svg>
      {label}
    </span>
  );
}

export function ProductVisual({ area, kind, imageUrl, alt, className = "" }: { area: string; kind?: string; imageUrl?: string | null; alt: string; className?: string }) {
  if (imageUrl)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={imageUrl} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  if (kind && hasProductArt(kind)) return <ProductArt kind={kind} className={`h-full w-full ${className}`} title={alt} />;
  const Art = AREA_ART[area as keyof typeof AREA_ART] ?? AREA_ART.energy;
  return <Art className={`h-full w-full ${className}`} title={alt} />;
}

export function ProductCard({ p, lang, reason }: { p: LocalizedProduct; lang: Locale; reason?: string }) {
  const d = getDict(lang);
  return (
    <article className="card lift group relative flex flex-col overflow-hidden hover:border-forest">
      <Link href={path(lang, "products", p.slug)} className="relative block aspect-[16/10] overflow-hidden border-b border-sand-300 bg-sand" tabIndex={-1} aria-hidden>
        <ProductVisual area={p.area} kind={p.kind} imageUrl={p.imageUrl} alt="" className="transition duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 chip bg-forest font-display !text-[13px] text-sand">
          <AreaIcon area={p.area} className="h-3.5 w-3.5" /> {d.products.kinds[p.kind] ?? p.kind}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-[1.3rem] leading-tight font-bold">
          <Link href={path(lang, "products", p.slug)} className="after:absolute after:inset-0 hover:underline hover:decoration-leaf hover:decoration-2">
            {p.name}
          </Link>
        </h3>
        {reason && <p className="mt-1 font-display text-[14px] font-semibold text-leaf">{reason}</p>}
        <p className="mt-2 line-clamp-3 text-[15px] leading-6 text-ink-muted">{p.desc}</p>
        {p.price !== null && p.currency && (
          <div className="mt-auto pt-4 text-sm">
            <p>
              <span className="font-display text-xl font-bold text-forest">{fmtMoney(p.price, p.currency, lang, 2)}</span>
              <span className="block text-[11px] text-ink-muted">{t(d.products.priceAt, { date: fmtDate(p.priceUpdatedAt, lang), source: p.priceSource ?? "—" })}</span>
            </p>
          </div>
        )}
      </div>
    </article>
  );
}

export function CompanyCard({ c, lang }: { c: Company; lang: Locale }) {
  const d = getDict(lang);
  const tier = activeTier(c);
  return (
    <article className={`card lift flex flex-col p-6 hover:border-forest ${tier !== "none" ? "!border-2 !border-sun" : ""}`}>
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-forest font-display text-lg font-bold text-sand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {c.logoUrl ? <img src={c.logoUrl} alt={`${c.name} logo`} className="h-full w-full object-contain" /> : c.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-[1.3rem] leading-tight font-bold">
              <Link href={path(lang, "companies", c.slug)} className="hover:underline hover:decoration-leaf hover:decoration-2">
                {c.name}
              </Link>
            </h3>
            {tier !== "none" && <SponsorBadge label={d.common.sponsored} />}
            {c.verified && <DataBadge status="verified" label={d.common.verified} />}
          </div>
          <p className="mt-1 text-[13px] text-ink-muted">{c.countries.join(", ") || d.companies.allCountries}</p>
        </div>
      </div>
      <p className="mt-4 line-clamp-3 text-[15px] leading-6 text-ink-muted">{lang === "es" ? c.descEs : c.descEn}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {c.categories.map((cat) => (
          <span key={cat} className="chip bg-sand text-forest ring-1 ring-inset ring-sand-300">
            {d.companies.categories[cat] ?? cat}
          </span>
        ))}
      </div>
      <div className="mt-auto flex gap-2 pt-5">
        <Link href={path(lang, "companies", c.slug)} className="btn-secondary !px-4 !text-[15px]">
          {d.common.learnMore}
        </Link>
      </div>
    </article>
  );
}

export function ArticleCard({ a, lang }: { a: Article; lang: Locale }) {
  const d = getDict(lang);
  const area = { solar: "energy", water: "water", gardening: "food", homes: "housing", rural_life: "food", preparedness: "food" }[a.category] ?? "housing";
  return (
    <article className="group relative flex flex-col">
      <div className="aspect-[16/10] overflow-hidden rounded-[var(--radius-card)] border border-sand-300 bg-sand transition-[transform,box-shadow] duration-350 ease-[var(--ease-out-expo)] group-hover:-translate-y-1.5 group-hover:shadow-[0_22px_40px_-18px_rgb(24_61_50/0.45)] group-has-[:focus-visible]:-translate-y-1.5">
        <ProductVisual area={area} kind={GUIDE_ART[a.translationKey] || undefined} imageUrl={a.coverImage} alt="" className="transition duration-700 ease-[var(--ease-out-expo)] group-hover:scale-[1.03]" />
      </div>
      <div className="flex flex-1 flex-col pt-5">
        <p className="eyebrow">{d.blog.categories[a.category] ?? a.category}</p>
        <h3 className="mt-1.5 text-[1.45rem] leading-tight font-bold">
          <Link href={path(lang, "blog", a.slug)} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-leaf group-hover:decoration-2">
            {a.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-[15px] leading-6 text-ink-muted">{a.excerpt}</p>
      </div>
    </article>
  );
}

/**
 * Espacio publicitario discreto. Prioridad: patrocinador de categoría → patrocinador
 * principal → autopromoción «Anúnciate». Siempre etiquetado.
 */
export function SponsorSlot({ lang, category, country }: { lang: Locale; category?: string; country?: string }) {
  const d = getDict(lang);
  const sponsors = listCompanies({ country, sponsoredOnly: true });
  const pick =
    (category && sponsors.find((c) => activeTier(c) === "category" && c.sponsorCategory === category)) || sponsors.find((c) => activeTier(c) === "main");
  return (
    <aside className="lift rounded-[var(--radius-card)] border-2 border-dashed border-sand-300 bg-sand/50 p-5 text-[15px]" aria-label={d.common.adLabel}>
      <p className="mb-2 font-display text-[13px] font-semibold text-ink-muted">{pick ? d.common.sponsor : d.common.adLabel}</p>
      {pick ? (
        <Link href={path(lang, "companies", pick.slug)} className="lift-sm flex items-center gap-3 font-semibold text-forest hover:text-leaf">
          {pick.name} <span className="font-normal text-ink-muted">{(lang === "es" ? pick.descEs : pick.descEn).slice(0, 90)}…</span>
        </Link>
      ) : (
        <Link href={path(lang, "for-companies")} className="lift-sm inline-block font-semibold text-forest hover:text-leaf">
          {d.home.companiesEmptyCta}
        </Link>
      )}
    </aside>
  );
}

export function Breadcrumbs({ items, current }: { items: { href?: string; label: string }[]; current?: string }) {
  // Migas de pan también para Google (BreadcrumbList). La última, sin enlace, es la página actual.
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((i, idx) => ({ "@type": "ListItem", position: idx + 1, name: i.label, ...(i.href ? { item: SITE_URL + i.href } : current ? { item: SITE_URL + current } : {}) })),
  };
  return (
    <nav aria-label="Breadcrumb" className="text-[14px] text-ink-muted">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((i, idx) => (
          <li key={idx} className="flex items-center gap-1.5">
            {idx > 0 && <span aria-hidden>/</span>}
            {i.href ? (
              <Link href={i.href} className="hover:text-forest">
                {i.label}
              </Link>
            ) : (
              <span className="text-forest">{i.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Tablero de cabecera de página: mismo tablero verde que la portada, en formato corto. */
export function PageHero({ title, sub, children, unfold }: { eyebrow?: string; title: string; sub?: string; children?: React.ReactNode; unfold?: boolean }) {
  return (
    <section className={`relative overflow-hidden bg-forest text-sand ${unfold ? "hero-unfold" : ""}`}>
      <TrailLandscape className="pointer-events-none absolute inset-x-0 bottom-0 h-[84px] w-full sm:h-[100px] [&_g]:hidden" />
      <div className={`container-x relative pt-12 pb-28 sm:pt-16 sm:pb-32 ${unfold ? "hero-unfold-in" : ""}`}>
        {children && <div className="mb-4 [&_a:hover]:text-sand [&_nav]:text-sand/70 [&_span]:text-sand">{children}</div>}
        <h1 className="max-w-3xl text-[2.5rem] leading-[1.02] font-bold !text-sand sm:text-[3.4rem]">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg leading-8 text-sand/80">{sub}</p>}
      </div>
    </section>
  );
}
