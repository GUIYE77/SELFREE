import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, path } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui";
import { ProductArt } from "@/components/product-art";
import { DuckIcon, HenIcon } from "@/components/tools/birds";
import { TOOL_TEXT } from "@/lib/tools/text";
import { TOOLS, TOOL_ART, TOOL_SLUGS } from "@/lib/tools/routes";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const T = TOOL_TEXT[lang];
  return pageMeta({ lang, route: "calculator", title: T.hubTitle, description: T.hubIntro });
}

export default async function CalculatorHub({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const T = TOOL_TEXT[lang];
  return (
    <>
      <PageHero unfold title={T.hubTitle} sub={T.hubIntro} />
      <div className="container-x py-12 sm:py-16">
        <ul className="grid gap-6 md:grid-cols-3">
          {TOOLS.map((id) => {
            const x = T.tools[id];
            return (
              <li key={id}>
                <Link href={path(lang, "calculator", TOOL_SLUGS[id][lang])} className="group card flex h-full flex-col overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg focus-visible:-translate-y-1">
                  <div className="bg-leaf-100/60 px-8 pt-6">
                    {id === "eggs" ? (
                      <div className="mx-auto flex h-40 max-w-[16rem] items-end justify-center gap-1 transition-transform duration-300 group-hover:scale-[1.04]">
                        <HenIcon className="h-36 w-auto" />
                        <DuckIcon className="h-28 w-auto" />
                      </div>
                    ) : (
                      <ProductArt kind={TOOL_ART[id]} className="mx-auto h-40 w-full max-w-[16rem] transition-transform duration-300 group-hover:scale-[1.04]" />
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h2 className="font-display text-xl font-semibold text-forest">{x.name}</h2>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-muted">{x.short}</p>
                    <span className="btn-primary mt-5 self-start">{T.open}</span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
