import Link from "next/link";
import Image from "next/image";
import { path, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";

export default function Footer({ lang, d }: { lang: Locale; d: Dictionary }) {
  const f = d.footer;
  const col = (title: string, items: { href: string; label: string }[]) => (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-wider text-white/90">{title}</h3>
      <ul className="mt-4 space-y-2.5">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="text-sm text-white/65 transition hover:text-white">
              {i.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <footer className="bg-forest-900 text-white">
      <div className="container-x grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="rounded-xl bg-white p-1.5">
              <Image src="/brand/selfora-emblem.webp" alt="" width={60} height={30} className="h-7 w-auto" />
            </span>
            <span className="font-display text-xl font-extrabold">SELFORA</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-6 text-white/65">{f.about}</p>
          <p className="mt-4 text-sm font-semibold text-leaf-300">{d.meta.tagline}</p>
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
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-3 py-6 text-xs text-white/50 md:flex-row md:items-center md:justify-between">
          <p className="max-w-3xl">{f.affiliate}</p>
          <p>© {new Date().getFullYear()} Selfora. {f.rights}</p>
        </div>
      </div>
    </footer>
  );
}
