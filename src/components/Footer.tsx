import Link from "next/link";
import Image from "next/image";
import { path, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { RidgeEdge } from "./illustrations";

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
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="rounded-md bg-sand px-1.5 py-1">
              <Image src="/brand/selfora-emblem.webp" alt="" width={60} height={30} className="h-7 w-auto" />
            </span>
            <Image src="/brand/selfora-wordmark-light.png" alt="Selfora" width={1330} height={206} className="h-[22px] w-auto" />
          </div>
          <p className="mt-4 max-w-sm text-[15px] leading-6 text-sand/70">{f.about}</p>
          <p className="mt-4 font-display text-[17px] font-semibold text-leaf-300">{d.meta.tagline}</p>
        </div>
        {col(f.platform, [
          { href: path(lang, "calculator"), label: d.nav.calculator },
          { href: path(lang, "products"), label: d.nav.products },
          { href: path(lang, "companies"), label: d.nav.companies },
          { href: path(lang, "premium"), label: f.premium },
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
          <p>© {new Date().getFullYear()} Selfora. {f.rights}</p>
        </div>
      </div>
      </div>
    </footer>
  );
}
