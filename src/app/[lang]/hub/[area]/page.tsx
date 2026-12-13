import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path, type RouteKey } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { AREA_TO_COMPANY_CATEGORIES, listArticles, listCompanies, listProducts, localizeProduct } from "@/lib/data";
import { getMedia } from "@/lib/media";
import { AREA_ART, AreaIcon } from "@/components/illustrations";
import { ArticleCard, CompanyCard, ProductCard, SectionHeader, SponsorSlot } from "@/components/ui";

export const dynamic = "force-dynamic";
const AREAS = ["energy", "water", "food", "housing"] as const;
type Area = (typeof AREAS)[number];
const ARTICLE_CATS: Record<Area, string[]> = { energy: ["solar"], water: ["water", "preparedness"], food: ["gardening"], housing: ["homes", "rural_life", "tools", "self_sufficiency"] };

export async function generateMetadata({ params }: { params: Promise<{ lang: string; area: string }> }) {
  const { lang, area } = await params;
  if (!isLocale(lang) || !AREAS.includes(area as Area)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: `hub/${area}` as RouteKey, title: d.areas[area as Area].title, description: d.areas[area as Area].desc });
}

export default async function Hub({ params }: { params: Promise<{ lang: string; area: string }> }) {
  const { lang, area: a } = await params;
  if (!isLocale(lang) || !AREAS.includes(a as Area)) notFound();
  const area = a as Area;
  const d = getDict(lang);
  const Art = AREA_ART[area];
  const m = getMedia()[area];
  const products = listProducts({ area }).map((p) => localizeProduct(p, lang));
  const articles = listArticles({ lang }).filter((x) => ARTICLE_CATS[area].includes(x.category)).slice(0, 3);
  const companies = listCompanies().filter((c) => c.categories.some((k) => AREA_TO_COMPANY_CATEGORIES[area].includes(k))).slice(0, 3);

  return (
    <>
      <section className="sign-board">
        <div className="container-x grid items-center gap-10 py-14 sm:py-16 lg:grid-cols-2">
          <div>
            <AreaIcon area={area} className="h-10 w-10 text-leaf-300" />
            <h1 className="mt-4 text-[2.6rem] leading-[1.02] font-bold !text-sand sm:text-[3.4rem]">{d.areas[area].title}</h1>
            <p className="mt-4 max-w-xl text-lg leading-8 text-sand/80">{d.areas[area].desc}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={path(lang, "calculator")} className="btn-light">{d.nav.cta}</Link>
              <Link href={`${path(lang, "quote")}?area=${area}`} className="btn-ghost">{d.companies.requestQuote}</Link>
            </div>
          </div>
          <div className="overflow-hidden rounded-[var(--radius-sign)] ring-2 ring-sand/30">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {m ? <img src={m.url} alt={m.alt ?? d.areas[area].title} className="aspect-[3/2] w-full object-cover" /> : <Art className="block aspect-[3/2] w-full" title={d.areas[area].title} />}
          </div>
        </div>
      </section>
      <div className="container-x space-y-20 py-16">
        {products.length > 0 && (
          <section>
            <SectionHeader title={d.home.productsTitle} sub={d.home.productsSubtitle} action={<Link href={`${path(lang, "products")}?area=${area}`} className="btn-secondary">{d.common.viewAll}</Link>} />
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{products.slice(0, 8).map((p) => <ProductCard key={p.id} p={p} lang={lang} />)}</div>
          </section>
        )}
        {articles.length > 0 && (
          <section>
            <SectionHeader title={d.home.articlesTitle} />
            <div className="mt-8 grid gap-6 md:grid-cols-3">{articles.map((x) => <ArticleCard key={x.id} a={x} lang={lang} />)}</div>
          </section>
        )}
        <section>
          <SectionHeader title={d.companies.title} sub={d.companies.subtitle} action={<Link href={path(lang, "companies")} className="btn-secondary">{d.common.viewAll}</Link>} />
          {companies.length ? (
            <div className="mt-8 grid gap-6 md:grid-cols-3">{companies.map((c) => <CompanyCard key={c.id} c={c} lang={lang} />)}</div>
          ) : (
            <div className="mt-8"><SponsorSlot lang={lang} category={AREA_TO_COMPANY_CATEGORIES[area][0]} /></div>
          )}
        </section>
      </div>
    </>
  );
}
