import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path, type Locale } from "@/lib/i18n/config";
import { fmtDate, getDict, t } from "@/lib/i18n";
import { pageMeta, SITE_URL } from "@/lib/seo";
import { getArticle, getArticleTranslations, listProducts, localizeProduct } from "@/lib/data";
import { renderMarkdown } from "@/lib/markdown";
import { Breadcrumbs, ProductCard, ProductVisual, SponsorSlot } from "@/components/ui";

export const dynamic = "force-dynamic";

const translationPaths = (key: string) =>
  Object.fromEntries(getArticleTranslations(key).map((t) => [t.lang, path(t.lang as Locale, "blog", t.slug)])) as Partial<Record<Locale, string>>;

export async function generateMetadata({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) return {};
  const a = getArticle(lang, slug);
  if (!a) return {};
  return pageMeta({ lang, title: a.seoTitle, description: a.metaDescription, paths: translationPaths(a.translationKey), image: a.coverImage, type: "article" });
}

export default async function ArticlePage({ params }: { params: Promise<{ lang: string; slug: string }> }) {
  const { lang, slug } = await params;
  if (!isLocale(lang)) notFound();
  const a = getArticle(lang, slug);
  if (!a) notFound();
  const d = getDict(lang);
  const { html, toc, minutes } = renderMarkdown(a.content);
  const related = a.relatedProductSlugs.length ? listProducts().filter((p) => a.relatedProductSlugs.includes(p.slug)).map((p) => localizeProduct(p, lang)) : [];
  const area = { solar: "energy", water: "water", gardening: "food", homes: "housing" }[a.category] ?? "housing";
  const url = SITE_URL + path(lang, "blog", a.slug);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.metaDescription,
    datePublished: a.publishedAt?.toISOString(),
    dateModified: a.updatedAt.toISOString(),
    inLanguage: lang,
    mainEntityOfPage: url,
    publisher: { "@type": "Organization", name: "Selfree", logo: { "@type": "ImageObject", url: `${SITE_URL}/brand/selfora-logo.webp` } },
  };

  return (
    <article>
      <header className="bg-sand">
        <div className="container-x py-12">
          <Breadcrumbs items={[{ href: `/${lang}`, label: "Selfree" }, { href: path(lang, "blog"), label: d.nav.blog }, { href: `${path(lang, "blog")}?cat=${a.category}`, label: d.blog.categories[a.category] ?? a.category }]} />
          <h1 className="mt-6 max-w-4xl text-4xl font-bold leading-tight sm:text-5xl">{a.title}</h1>
          <p className="mt-4 max-w-3xl text-lg text-ink-muted">{a.excerpt}</p>
          <p className="mt-6 text-sm text-ink-muted">{d.blog.updated}: {fmtDate(a.updatedAt, lang)} · {t(d.blog.readingTime, { min: minutes })}</p>
        </div>
      </header>
      <div className="container-x">
        <div className="-mt-0 overflow-hidden rounded-b-3xl">
          <div className="aspect-[21/7] max-h-[380px] w-full overflow-hidden rounded-xl"><ProductVisual area={area} imageUrl={a.coverImage} alt={a.title} /></div>
        </div>
        <div className="grid gap-12 py-12 lg:grid-cols-[240px_minmax(0,1fr)_280px]">
          <aside className="hidden lg:block">
            {toc.length > 0 && (
              <nav className="sticky top-24" aria-label={d.blog.toc}>
                <p className="font-display text-[17px] font-semibold text-forest">{d.blog.toc}</p>
                <ol className="mt-3 space-y-2 border-l border-sand-300 text-sm">
                  {toc.map((h) => (
                    <li key={h.id} className={h.level === 3 ? "pl-7" : "pl-4"}><a href={`#${h.id}`} className="lift-sm inline-block text-ink-muted hover:text-forest">{h.text}</a></li>
                  ))}
                </ol>
              </nav>
            )}
          </aside>
          <div>
            {toc.length > 0 && (
              <details className="mb-8 rounded-xl bg-sand p-5 lg:hidden"><summary className="cursor-pointer font-bold text-forest">{d.blog.toc}</summary>
                <ol className="mt-3 space-y-1.5 text-sm">{toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}</ol>
              </details>
            )}
            <div className="prose-selfora" dangerouslySetInnerHTML={{ __html: html }} />
            {a.sources.length > 0 && (
              <details className="group mt-12 rounded-xl border border-sand-300">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-6 py-4 transition-colors hover:bg-sand [&::-webkit-details-marker]:hidden">
                  <span className="font-display text-lg font-bold text-forest">
                    {d.blog.sources} <span className="ml-1 font-sans text-sm font-normal text-ink-muted">({a.sources.length})</span>
                  </span>
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-forest transition-transform duration-200 group-open:rotate-180"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </summary>
                <ol className="list-decimal space-y-1.5 px-6 pb-6 pl-11 text-sm">
                  {a.sources.map((s) => <li key={s.title}>{s.url ? <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-forest underline">{s.title}</a> : s.title}</li>)}
                </ol>
              </details>
            )}
          </div>
          <aside className="space-y-6">
            <div className="sticky top-24 space-y-6">
              <div className="rounded-xl bg-forest p-6 text-white">
                <p className="font-display text-xl font-bold">{d.blog.ctaTitle}</p>
                <p className="mt-2 text-sm text-white/75">{d.blog.ctaText}</p>
                <Link href={path(lang, "calculator")} className="btn-light mt-5 w-full">{d.nav.calculator}</Link>
              </div>
              <SponsorSlot lang={lang} />
            </div>
          </aside>
        </div>
        {related.length > 0 && (
          <section className="pb-16">
            <h2 className="text-2xl font-bold">{d.blog.related}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{related.map((p) => <ProductCard key={p.id} p={p} lang={lang} />)}</div>
          </section>
        )}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </article>
  );
}
