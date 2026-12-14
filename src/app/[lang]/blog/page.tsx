import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { listArticles } from "@/lib/data";
import { sortGuides } from "@/lib/guides";
import { ArticleCard, PageHero } from "@/components/ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "blog", title: d.blog.title, description: d.blog.subtitle });
}

/** Todas las guías juntas, sin filtros por categoría. */
export default async function BlogPage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const items = sortGuides(listArticles({ lang }));
  return (
    <>
      <PageHero eyebrow={d.nav.blog} title={d.blog.title} sub={d.blog.subtitle} />
      <div className="container-x py-12">
        {items.length ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((a) => <ArticleCard key={a.id} a={a} lang={lang} />)}</div>
        ) : (
          <p className="text-ink-muted">{d.common.empty}</p>
        )}
      </div>
    </>
  );
}
