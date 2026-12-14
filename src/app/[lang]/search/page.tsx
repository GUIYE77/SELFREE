import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path, type Locale } from "@/lib/i18n/config";
import { getDict, t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { search } from "@/lib/search";
import { PageHero, ProductCard } from "@/components/ui";
import { AreaIcon } from "@/components/illustrations";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "search", title: d.search.title, noindex: true });
}

export default async function SearchPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ q?: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const s = d.search;
  const q = ((await searchParams).q ?? "").slice(0, 100).trim();
  const hits = q ? search(lang, q) : [];
  const products = hits.flatMap((h) => (h.type === "product" ? [h.product] : []));
  const others = hits.flatMap((h) => (h.type !== "product" ? [h] : []));

  return (
    <>
      <PageHero title={s.title} />
      <div className="container-x -mt-20 pb-20 sm:-mt-24">
        <form action={path(lang, "search")} method="get" role="search" className="card relative flex items-center gap-2 p-2 shadow-lift">
          <svg viewBox="0 0 24 24" className="ml-3 h-5 w-5 shrink-0 text-ink-muted" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <label htmlFor="q" className="sr-only">{s.title}</label>
          <input id="q" name="q" type="search" defaultValue={q} placeholder={s.placeholder} autoFocus={!q} autoComplete="off" maxLength={100} className="min-w-0 flex-1 bg-transparent px-1 py-3 text-[17px] outline-none placeholder:text-ink-muted/70" />
          <button className="btn-primary shrink-0">{s.submit}</button>
        </form>

        {!q && <Suggestions lang={lang} label={s.suggestions} terms={s.terms} intro={s.empty} />}

        {q && (
          <p className="mt-8 text-ink-muted" aria-live="polite">
            {hits.length === 0 ? t(s.none, { q }) : t(hits.length === 1 ? s.one : s.results, { n: hits.length, q })}
          </p>
        )}
        {q && hits.length === 0 && <Suggestions lang={lang} label={s.suggestions} terms={s.terms} />}

        {products.length > 0 && (
          <section className="mt-8">
            <h2 className="text-2xl font-bold">{s.groups.product}</h2>
            <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.map((p) => <ProductCard key={p.slug} p={p} lang={lang} />)}
            </div>
          </section>
        )}

        {others.length > 0 && (
          <section className="mt-12">
            <h2 className="text-2xl font-bold">{s.groups.other}</h2>
            <ul className="mt-5 grid gap-4 md:grid-cols-2">
              {others.map((h) => (
                <li key={h.href}>
                  <Link href={h.href} className="card lift flex h-full gap-4 p-5 hover:border-forest">
                    <span className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sand text-forest">
                      {h.area ? <AreaIcon area={h.area} className="h-5 w-5" /> : <TypeIcon type={h.type} />}
                    </span>
                    <span className="min-w-0">
                      <span className="font-display text-[13px] font-semibold uppercase tracking-wide text-leaf">{s.types[h.type]}</span>
                      <span className="mt-0.5 block text-[1.15rem] leading-snug font-bold text-forest [font-family:var(--font-headline)]">{h.title}</span>
                      {h.desc && <span className="mt-1 line-clamp-2 block text-[15px] leading-6 text-ink-muted">{h.desc}</span>}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </>
  );
}

function Suggestions({ lang, label, terms, intro }: { lang: Locale; label: string; terms: string[]; intro?: string }) {
  return (
    <div className="mt-8">
      {intro && <p className="text-ink-muted">{intro}</p>}
      <p className="mt-6 font-display text-[15px] font-semibold text-forest">{label}</p>
      <div className="mt-3 flex flex-wrap gap-2">
        {terms.map((term) => (
          <Link key={term} href={`${path(lang, "search")}?q=${encodeURIComponent(term)}`} className="lift-sm rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-forest ring-1 ring-sand-300 hover:ring-forest">
            {term}
          </Link>
        ))}
      </div>
    </div>
  );
}

function TypeIcon({ type }: { type: string }) {
  const common = { viewBox: "0 0 24 24", className: "h-5 w-5", fill: "none", stroke: "currentColor", strokeWidth: 1.8, "aria-hidden": true } as const;
  if (type === "article")
    return (
      <svg {...common}>
        <path d="M5 4h10l4 4v12H5z" />
        <path d="M9 12h6M9 16h6M9 8h3" />
      </svg>
    );
  if (type === "company")
    return (
      <svg {...common}>
        <path d="M4 20V8l6-4v16M10 20h10V10h-10" />
        <path d="M13 13h2M13 16h2M16 13h1M16 16h1" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="8" />
      <path d="m10 9 5 3-5 3z" />
    </svg>
  );
}
