import Link from "next/link";
import Image from "next/image";
import { path, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { RidgeEdge } from "./illustrations";
import { DataBadge } from "./badges";
import OnlyOnPath from "./OnlyOnPath";
import SocialIcons from "./SocialIcons";

const SIGNS = ["verified", "estimate", "user", "missing"] as const;

export default function Footer({ lang, d }: { lang: Locale; d: Dictionary }) {
  const f = d.footer;
  const col = (title: string, items: { href: string; label: string }[]) => (
    <div>
      <h3 className="font-display text-[17px] font-semibold !text-sand">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="lift-sm inline-block text-[15px] text-sand/70 hover:text-sand hover:underline hover:decoration-leaf">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="text-sand">
      <RidgeEdge className="-mb-px block h-10 w-full sm:h-14" fill="var(--color-forest-900)" />
      <div className="bg-forest-900">
      {/* Cómo calculamos: cada cifra lleva su señal (solo en la calculadora) */}
      <OnlyOnPath href={path(lang, "calculator")}>
      <div className="border-b border-sand/15">
        <div className="container-x flex flex-col gap-6 py-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-[1.5rem] font-bold !text-sand">{d.home.signsTitle}</h2>
            <p className="mt-2 text-[15px] leading-6 text-sand/70">{d.home.signsText}</p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <ul className="flex flex-wrap gap-2">
              {SIGNS.map((s) => (
                <li key={s} title={d.home.signs[s]}>
                  <DataBadge status={s} label={d.dataStatus[s]} />
                </li>
              ))}
            </ul>
            <Link href={path(lang, "methodology")} className="btn-light shrink-0">
              {d.home.methodLink}
            </Link>
          </div>
        </div>
      </div>
      </OnlyOnPath>
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <Image src="/brand/selfree-wordmark-light.png" alt="Selfree" width={1861} height={532} className="h-10 w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-[15px] leading-6 text-sand/70">{f.about}</p>
          <p className="mt-4 font-display text-[17px] font-semibold text-leaf-300">{d.meta.tagline}</p>
          <SocialIcons lang={lang} label={f.follow} />
        </div>
        {col(f.platform, [
          { href: path(lang, "calculator"), label: d.nav.calculator },
          { href: path(lang, "products"), label: d.nav.products },
          { href: path(lang, "companies"), label: d.nav.companies },
          { href: path(lang, "for-companies"), label: d.nav.forCompanies },
        ])}
        {col(f.resources, [
          { href: path(lang, "blog"), label: d.nav.blog },
          ...(["energy", "water", "food", "housing"] as const).map((a) => ({ href: path(lang, `hub/${a}`), label: d.areas[a].title })),
          { href: path(lang, "methodology"), label: f.methodology },
        ])}
        {col(f.legal, [
          { href: path(lang, "privacy"), label: f.privacy },
          { href: path(lang, "cookies"), label: f.cookies },
          { href: path(lang, "legal-notice"), label: f.legalNotice },
        ])}
      </div>
      <div className="border-t border-sand/15">
        <div className="container-x flex flex-col gap-3 py-6 text-[13px] text-sand/60 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl">{f.affiliate}</p>
          <p>© {new Date().getFullYear()} Selfree. {f.rights}</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
