import { notFound } from "next/navigation";
import Link from "next/link";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { listArticles } from "@/lib/data";
import { GUIDE_AREAS_LIST, guideAreas, sortGuides, type GuideArea } from "@/lib/guides";
import { ArticleCard, PageHero } from "@/components/ui";
import { AreaIcon } from "@/components/illustrations";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "blog", title: d.seo.blog.title, description: d.seo.blog.description });
}

/** Guías en orden de lectura, con filtro por área como en Productos. */
export default async function BlogPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ area?: string }> }) {
  const { lang } = await params;
  const sp = await searchParams;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const area = GUIDE_AREAS_LIST.includes(sp.area as GuideArea) ? (sp.area as GuideArea) : undefined;
  const items = sortGuides(listArticles({ lang })).filter((a) => !area || guideAreas(a).includes(area));
  const base = path(lang, "blog");
  return (
    <>
      <PageHero unfold eyebrow={d.nav.blog} title={d.blog.title} sub={d.blog.subtitle} />
      <div className="container-x py-12">
        <nav className="flex flex-wrap gap-2" aria-label={d.products.filterArea}>
          <Link href={base} className={`btn !px-4 !py-2 ${!area ? "bg-forest text-white" : "bg-sand text-forest hover:bg-sand-200"}`}>{d.common.all}</Link>
          {GUIDE_AREAS_LIST.map((a) => (
            <Link key={a} href={`${base}?area=${a}`} className={`btn !px-4 !py-2 ${area === a ? "bg-forest text-white" : "bg-sand text-forest hover:bg-sand-200"}`}>
              <AreaIcon area={a} className="h-4 w-4" /> {d.areas[a].short}
            </Link>
          ))}
        </nav>
        {items.length ? (
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{items.map((a) => <ArticleCard key={a.id} a={a} lang={lang} />)}</div>
        ) : (
          <p className="text-ink-muted">{d.common.empty}</p>
        )}
      </div>
    </>
  );
}
