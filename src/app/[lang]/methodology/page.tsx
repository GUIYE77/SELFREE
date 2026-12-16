import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { pageMeta } from "@/lib/seo";
import { methodology } from "@/lib/content/methodology";
import { renderMarkdown } from "@/lib/markdown";
import { PageHero } from "@/components/ui";

const KEY = "methodology" as const;

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const p = methodology(lang);
  return pageMeta({ lang, route: KEY, title: p.title, description: p.description });
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const p = methodology(lang);
  const { html } = renderMarkdown(p.body);
  return (
    <>
      <PageHero title={p.title} sub={p.description} />
      <div className="container-x py-12">
        <div className="prose-selfora mx-auto max-w-3xl" dangerouslySetInnerHTML={{ __html: html }} />
      </div>
    </>
  );
}
