import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/ui";
import { NewsletterForm } from "@/components/forms";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return pageMeta({ lang, route: "premium", title: d.premium.title, description: d.premium.subtitle });
}

export default async function Premium({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  return (
    <>
      <PageHero eyebrow="Premium" title={d.premium.title} sub={d.premium.subtitle} />
      <div className="container-x py-14">
        <div className="grid gap-6 md:grid-cols-3">
          {d.premium.items.map((i) => (
            <div key={i.t} className="card p-8"><h2 className="text-xl font-bold">{i.t}</h2><p className="mt-2 text-ink-muted">{i.d}</p></div>
          ))}
        </div>
        <div className="mx-auto mt-14 max-w-xl rounded-3xl bg-sand p-8">
          <h2 className="text-xl font-bold">{d.premium.waitlist}</h2>
          <div className="mt-4"><NewsletterForm lang={lang} labels={d.newsletter} interest="premium" /></div>
        </div>
      </div>
    </>
  );
}
