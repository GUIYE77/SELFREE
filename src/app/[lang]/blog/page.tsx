import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { listArticles } from "@/lib/data";
import { ARTICLE_CATEGORIES } from "@/lib/db/schema";
import { ArticleCard, PageHero } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ cat?: string }> }) {
  const { lang } = await params;
  const { cat } = await searchParams;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  const catName = cat ? d.blog.categories[cat] : undefined;
  return pageMeta({ lang, route: "blog", title: catName ? `${catName} · ${d.blog.title}` : d.blog.title, description: d.blog.subtitle });
}

export default async function BlogPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ cat?: string }> }) {
  const { lang } = await params;
  const { cat } = await searchParams;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const category = ARTICLE_CATEGORIES.includes(cat as never) ? cat : undefined;
  const items = listArticles({ lang, category });
  const base = path(lang, "blog");
  return (
    <>
      <PageHero eyebrow={d.nav.blog} title={d.blog.title} sub={d.blog.subtitle} />
      <div className="container-x py-12">
        <nav className="flex flex-wrap gap-2">
          <Link href={base} className={`btn !px-4 !py-2 ${!category ? "bg-forest text-white" : "bg-sand text-forest hover:bg-sand-200"}`}>{d.common.all}</Link>
          {ARTICLE_CATEGORIES.map((c) => (
            <Link key={c} href={`${base}?cat=${c}`} className={`btn !px-4 !py-2 ${category === c ? "bg-forest text-white" : "bg-sand text-forest hover:bg-sand-200"}`}>{d.blog.categories[c]}</Link>
          ))}
        </nav>
        {items.length ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((a) => <ArticleCard key={a.id} a={a} lang={lang} />)}</div>
        ) : (
          <p className="mt-10 text-ink-muted">{d.common.empty}</p>
        )}
      </div>
    </>
  );
}
