import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { fmtDate, fmtMoney, getDict, t } from "@/lib/i18n";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { getProduct, listProducts, localizeProduct } from "@/lib/data";
import { headers } from "next/headers";
import { marketFor, picksFor, searchesFor } from "@/lib/amazon";
import { Breadcrumbs, ProductCard, ProductVisual, SponsorSlot } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const p = getProduct(slug);
  if (!p) return {};
  const l = localizeProduct(p, lang);
  return pageMeta({ lang, route: "products", rest: [slug], title: l.name, description: l.desc.slice(0, 160), image: l.imageUrl });
}

export default async function ProductPage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const raw = getProduct(slug);
  if (!raw) notFound();
  const d = getDict(lang);
  const p = localizeProduct(raw, lang);
  const related = listProducts({ area: p.area }).filter((x) => x.id !== p.id).slice(0, 3).map((x) => localizeProduct(x, lang));
  const hasOffer = !!p.affiliateUrl;
  // Amazon: tienda según el país del visitante (España o EE. UU.); ver marketFor.
  const market = marketFor(await headers(), lang);
  const store = d.products.stores[market];
  const amazon = searchesFor(p.slug, market);
  const picks = picksFor(p.slug, market);

  const ld: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.desc,
    url: SITE_URL + path(lang, "products", p.slug),
    ...(p.brand ? { brand: { "@type": "Brand", name: p.brand } } : {}),
    ...(p.price !== null && p.currency ? { offers: { "@type": "Offer", price: p.price, priceCurrency: p.currency, url: p.affiliateUrl ?? undefined } } : {}),
  };

  return (
    <div className="container-x py-10">
      <Breadcrumbs items={[{ href: `/${lang}`, label: "Selfree" }, { href: path(lang, "products"), label: d.nav.products }, { label: p.name }]} />
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="overflow-hidden rounded-xl bg-sand shadow-soft">
          <div className="aspect-[4/3]"><ProductVisual area={p.area} kind={p.kind} imageUrl={p.imageUrl} alt={p.name} /></div>
        </div>
        <div>
          <p className="flex flex-wrap gap-2"><span className="chip bg-forest font-display !text-[13px] text-sand">{d.products.kinds[p.kind] ?? p.kind}</span><span className="chip bg-sand font-display !text-[13px] text-forest ring-1 ring-inset ring-sand-300">{d.areas[p.area].short}</span></p>
          <h1 className="mt-2 text-4xl font-bold">{p.name}</h1>
          {p.brand && <p className="mt-1 text-sm text-ink-muted">{p.brand}</p>}
          <p className="mt-4 text-lg leading-8 text-ink-muted">{p.desc}</p>

          <div className="mt-6 rounded-xl bg-sand/70 p-5">
            {p.price !== null && p.currency ? (
              <>
                <p className="font-display text-3xl font-bold text-forest">{fmtMoney(p.price, p.currency, lang, 2)}</p>
                <p className="mt-1 text-xs text-ink-muted">{t(d.products.priceAt, { date: fmtDate(p.priceUpdatedAt, lang), source: p.priceSource ?? "—" })}</p>
              </>
            ) : (
              <p className="text-sm text-ink-muted">{d.products.noPrice}</p>
            )}
            <div className="mt-4 flex flex-wrap gap-2">
              {hasOffer && (
                <a href={`/go/${p.id}?lang=${lang}`} rel="sponsored nofollow noopener" target="_blank" className="btn-primary">{d.products.buy} ↗</a>
              )}
              <Link href={`${path(lang, "quote")}?area=${p.area}`} className={hasOffer ? "btn-secondary" : "btn-primary"}>{d.products.ask}</Link>
            </div>
            {hasOffer && <p className="mt-3 text-[11px] text-ink-muted">{d.products.affiliateNote}</p>}
            {p.isGeneric && <p className="mt-3 text-[11px] text-ink-muted">{d.products.genericNote}</p>}
          </div>

          {amazon.length > 0 && (
            <div className="mt-4 rounded-xl border-2 border-sand-300 p-5">
              <h2 className="text-xl font-bold">{t(d.products.amazonTitle, { store })}</h2>
              <div className="mt-3 flex flex-wrap gap-2">
                {amazon.map((s) => (
                  <a key={s.i} href={`/go/amazon?p=${encodeURIComponent(p.slug)}&i=${s.i}&lang=${lang}`} rel="sponsored nofollow noopener" target="_blank" className="btn-secondary">
                    {s[lang]}
                    <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 2h6v6M10 2 3 9" /></svg>
                  </a>
                ))}
              </div>
              <p className="mt-3 text-[11px] leading-4 text-ink-muted">{t(d.products.amazonNote, { store })}</p>
            </div>
          )}
        </div>
      </div>

      {picks.length > 0 && (
        <section className="mt-14" aria-labelledby="picks-title">
          <h2 id="picks-title" className="text-[1.9rem] font-bold">{d.products.picksTitle}</h2>
          <p className="mt-2 max-w-3xl text-ink-muted">{d.products.picksIntro}</p>
          <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {picks.map((m) => (
              <li key={m.i} className="card lift flex flex-col p-6">
                <h3 className="text-xl font-bold">{m.name[lang]}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-6 text-ink-muted">{m.why[lang]}</p>
                <p className="mt-3 text-[12px] text-ink-muted">
                  {d.products.picksSource}:{" "}
                  <a href={m.source.url} target="_blank" rel="noopener nofollow" className="underline decoration-leaf underline-offset-2 hover:text-forest">{m.source.name}</a>
                </p>
                <a href={`/go/amazon?p=${encodeURIComponent(p.slug)}&m=1&i=${m.i}&lang=${lang}`} rel="sponsored nofollow noopener" target="_blank" className="btn-primary mt-4 self-start">
                  {t(d.products.picksCta, { store })}
                  <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M4 2h6v6M10 2 3 9" /></svg>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[11px] text-ink-muted">{t(d.products.amazonNote, { store })}</p>
        </section>
      )}

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {(
          [
            [d.products.features, p.features, "•", "text-leaf"],
            [d.products.pros, p.pros, "+", "text-leaf"],
            [d.products.cons, p.cons, "−", "text-rose-600"],
          ] as const
        ).map(([title, list, sym, cls]) => (
          <section key={title} className="card p-6">
            <h2 className="text-lg font-bold">{title}</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {list.map((x) => (
                <li key={x} className="flex gap-2"><span className={`font-bold ${cls}`} aria-hidden>{sym}</span>{x}</li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-10"><SponsorSlot lang={lang} /></div>

      {related.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold">{d.products.related}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => <ProductCard key={r.id} p={r} lang={lang} />)}
          </div>
        </section>
      )}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </div>
  );
}
