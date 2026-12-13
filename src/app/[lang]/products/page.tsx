import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { listProducts, localizeProduct } from "@/lib/data";
import { PageHero, ProductCard, SponsorSlot } from "@/components/ui";
import { AreaIcon } from "@/components/illustrations";

export const dynamic = "force-dynamic";
const AREAS = ["energy", "water", "food", "housing"] as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "products", title: d.products.title, description: d.products.subtitle });
}

export default async function ProductsPage({ params, searchParams }: { params: Promise<{ lang: string }>; searchParams: Promise<{ area?: string; kind?: string }> }) {
  const { lang } = await params;
  const sp = await searchParams;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const area = AREAS.includes(sp.area as never) ? sp.area : undefined;
  const items = listProducts({ area, kinds: sp.kind ? [sp.kind] : undefined }).map((p) => localizeProduct(p, lang));
  const base = path(lang, "products");

  return (
    <>
      <PageHero eyebrow={d.nav.products} title={d.products.title} sub={d.products.subtitle} />
      <div className="container-x py-12">
        <nav className="flex flex-wrap gap-2" aria-label={d.products.filterArea}>
          <Link href={base} className={`btn !px-4 !py-2 ${!area ? "bg-forest text-white" : "bg-sand text-forest hover:bg-sand-200"}`}>{d.common.all}</Link>
          {AREAS.map((a) => (
            <Link key={a} href={`${base}?area=${a}`} className={`btn !px-4 !py-2 ${area === a ? "bg-forest text-white" : "bg-sand text-forest hover:bg-sand-200"}`}>
              <AreaIcon area={a} className="h-4 w-4" /> {d.areas[a].short}
            </Link>
          ))}
        </nav>
        {items.length ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {items.map((p) => <ProductCard key={p.id} p={p} lang={lang} />)}
          </div>
        ) : (
          <p className="mt-10 text-ink-muted">{d.common.empty}</p>
        )}
        <div className="mt-12"><SponsorSlot lang={lang} category={area === "energy" ? "solar_installers" : undefined} /></div>
        <p className="mt-6 text-xs text-ink-muted">{d.footer.affiliate}</p>
      </div>
    </>
  );
}
