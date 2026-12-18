import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/seo";
import { LEGAL, fillLegal } from "@/lib/content/legal";
import { renderMarkdown } from "@/lib/markdown";
import { PageHero } from "@/components/ui";

const KEY = "legal-notice" as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const p = LEGAL[KEY][lang];
  return pageMeta({ lang, route: KEY, title: p.title, description: p.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const p = LEGAL[KEY][lang];
  const { html } = renderMarkdown(fillLegal(p.body, lang));
  return (
    <>
      <PageHero title={p.title} sub={p.description} />
      <div className="container-x py-12">
        <div className="prose-selfora mx-auto max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}
