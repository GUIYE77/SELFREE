import Link from "next/link";
import { path, type Locale } from "@/lib/i18n/config";
import { fmtDate, fmtMoney, getDict, t } from "@/lib/i18n";
import { activeTier, listCompanies, type Article, type Company, type LocalizedProduct } from "@/lib/data";
import { AREA_ART, AreaIcon } from "./illustrations";

export function SectionHeader({ eyebrow, title, sub, action }: { eyebrow?: string; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
      <div>
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h2 className="section-title mt-2">{title}</h2>
        {sub && <p className="section-sub">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

const STATUS_STYLE = {
  verified: "bg-leaf-100 text-forest",
  estimate: "bg-amber-50 text-amber-800",
  user: "bg-sky-50 text-sky-800",
  missing: "bg-rose-50 text-rose-700",
  assumption: "bg-sand-200 text-ink-muted",
} as const;
const STATUS_ICON = { verified: "✓", estimate: "≈", user: "✎", missing: "!", assumption: "ⓘ" } as const;
export function DataBadge({ status, label }: { status: keyof typeof STATUS_STYLE; label: string }) {
  return (
    <span className={`chip ${STATUS_STYLE[status]}`}>
      <span aria-hidden>{STATUS_ICON[status]}</span> {label}
    </span>
  );
}

export function SponsorBadge({ label }: { label: string }) {
  return <span className="chip bg-sun/15 text-[#8a5a00] ring-1 ring-sun/30">★ {label}</span>;
}

export function ProductVisual({ area, imageUrl, alt, className = "" }: { area: string; imageUrl?: string | null; alt: string; className?: string }) {
  if (imageUrl)
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={imageUrl} alt={alt} loading="lazy" className={`h-full w-full object-cover ${className}`} />;
  const Art = AREA_ART[area as keyof typeof AREA_ART] ?? AREA_ART.energy;
  return <Art className={`h-full w-full ${className}`} title={alt} />;
}

export function ProductCard({ p, lang, reason }: { p: LocalizedProduct; lang: Locale; reason?: string }) {
  const d = getDict(lang);
  return (
    <article className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift">
      <Link href={path(lang, "products", p.slug)} className="relative block aspect-[16/10] overflow-hidden bg-sand">
        <ProductVisual area={p.area} imageUrl={p.imageUrl} alt={p.name} className="transition duration-500 group-hover:scale-[1.03]" />
        <span className="absolute left-3 top-3 chip bg-white/90 text-forest">
          <AreaIcon area={p.area} className="h-3.5 w-3.5" /> {d.products.kinds[p.kind] ?? p.kind}
        </span>
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold leading-snug">
          <Link href={path(lang, "products", p.slug)} className="hover:text-leaf">
            {p.name}
          </Link>
        </h3>
        {reason && <p className="mt-1 text-xs font-semibold text-leaf">{reason}</p>}
        <p className="mt-2 line-clamp-3 text-sm text-ink-muted">{p.desc}</p>
        <div className="mt-auto pt-4 text-sm">
          {p.price !== null && p.currency ? (
            <p>
              <span className="text-lg font-extrabold text-forest">{fmtMoney(p.price, p.currency, lang, 2)}</span>
              <span className="block text-[11px] text-ink-muted">{t(d.products.priceAt, { date: fmtDate(p.priceUpdatedAt, lang), source: p.priceSource ?? "—" })}</span>
            </p>
          ) : (
            <p className="text-xs text-ink-muted">{d.products.noPrice}</p>
          )}
        </div>
      </div>
    </article>
  );
}

export function CompanyCard({ c, lang }: { c: Company; lang: Locale }) {
  const d = getDict(lang);
  const tier = activeTier(c);
  return (
    <article className={`card flex flex-col p-6 ${tier !== "none" ? "ring-2 ring-sun/40" : ""}`}>
      <div className="flex items-start gap-4">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-sand text-lg font-extrabold text-forest">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {c.logoUrl ? <img src={c.logoUrl} alt={`${c.name} logo`} className="h-full w-full object-contain" /> : c.name.slice(0, 2).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-lg font-bold">
              <Link href={path(lang, "companies", c.slug)} className="hover:text-leaf">
                {c.name}
              </Link>
            </h3>
            {tier !== "none" && <SponsorBadge label={d.common.sponsored} />}
            {c.verified && <span className="chip bg-leaf-100 text-forest">✓ {d.common.verified}</span>}
          </div>
          <p className="mt-1 text-xs text-ink-muted">{c.countries.join(" · ") || d.companies.allCountries}</p>
        </div>
      </div>
      <p className="mt-4 line-clamp-3 text-sm text-ink-muted">{lang === "es" ? c.descEs : c.descEn}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {c.categories.map((cat) => (
          <span key={cat} className="chip bg-sand text-forest">
            {d.companies.categories[cat] ?? cat}
          </span>
        ))}
      </div>
      <div className="mt-auto flex gap-2 pt-5">
        <Link href={path(lang, "companies", c.slug)} className="btn-secondary !px-4 !py-2 text-xs">
          {d.common.learnMore}
        </Link>
        {c.acceptsQuotes && c.email && (
          <Link href={`${path(lang, "quote")}?company=${c.id}`} className="btn-primary !px-4 !py-2 text-xs">
            {d.companies.requestQuote}
          </Link>
        )}
      </div>
    </article>
  );
}

export function ArticleCard({ a, lang }: { a: Article; lang: Locale }) {
  const d = getDict(lang);
  const area = { solar: "energy", water: "water", gardening: "food", homes: "housing" }[a.category] ?? "housing";
  return (
    <article className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lift">
      <Link href={path(lang, "blog", a.slug)} className="block aspect-[16/9] overflow-hidden bg-sand">
        <ProductVisual area={area} imageUrl={a.coverImage} alt={a.title} className="transition duration-500 group-hover:scale-[1.03]" />
      </Link>
      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{d.blog.categories[a.category] ?? a.category}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug">
          <Link href={path(lang, "blog", a.slug)} className="hover:text-leaf">
            {a.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-ink-muted">{a.excerpt}</p>
        <p className="mt-auto pt-4 text-xs text-ink-muted">{fmtDate(a.publishedAt, lang)}</p>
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
    <aside className="rounded-2xl border border-dashed border-sand-300 bg-sand/50 p-5 text-sm" aria-label={d.common.adLabel}>
      <p className="mb-2 text-[10px] font-bold uppercase tracking-widest text-ink-muted">{pick ? d.common.sponsor : d.common.adLabel}</p>
      {pick ? (
        <Link href={path(lang, "companies", pick.slug)} className="flex items-center gap-3 font-semibold text-forest hover:text-leaf">
          {pick.name} <span className="font-normal text-ink-muted">— {(lang === "es" ? pick.descEs : pick.descEn).slice(0, 90)}…</span>
        </Link>
      ) : (
        <Link href={path(lang, "for-companies")} className="font-semibold text-forest hover:text-leaf">
          {d.home.companiesEmptyCta} →
        </Link>
      )}
    </aside>
  );
}

export function Breadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-xs text-ink-muted">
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

export function PageHero({ eyebrow, title, sub, children }: { eyebrow?: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-sand">
      <div className="bg-grain absolute inset-0 opacity-60" aria-hidden />
      <div className="container-x relative py-14 sm:py-20">
        {children}
        {eyebrow && <p className="eyebrow mt-4">{eyebrow}</p>}
        <h1 className="mt-2 max-w-3xl text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {sub && <p className="mt-4 max-w-2xl text-lg text-ink-muted">{sub}</p>}
      </div>
    </section>
  );
}
