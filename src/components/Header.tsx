"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LOCALES, LOCALE_META, path, translatePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";

export default function Header({ lang, nav, areas }: { lang: Locale; nav: Dictionary["nav"]; areas: Dictionary["areas"] }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  const links = [
    { href: path(lang, "calculator"), label: nav.calculator },
    { href: path(lang, "products"), label: nav.products },
    { href: path(lang, "companies"), label: nav.companies },
    { href: path(lang, "blog"), label: nav.blog },
  ];
  const areaLinks = (["energy", "water", "food", "housing"] as const).map((a) => ({ href: path(lang, `hub/${a}`), label: areas[a].short }));
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-forest/5 bg-white/85 backdrop-blur-xl">
      <div className="container-x flex h-[72px] items-center justify-between gap-6">
        <Link href={`/${lang}`} className="flex items-center gap-2.5" aria-label="Selfora">
          <Image src="/brand/selfora-emblem.webp" alt="" width={74} height={36} priority className="h-9 w-auto" />
          <span className="font-display text-[22px] font-extrabold tracking-tight text-forest">
            SELF<span className="text-leaf">ORA</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Principal">
          <div className="group relative">
            <button className="rounded-full px-4 py-2 text-sm font-medium text-ink hover:bg-sand" aria-haspopup="true">
              {nav.areas} <span aria-hidden>▾</span>
            </button>
            <div className="invisible absolute left-0 top-full w-56 translate-y-1 rounded-2xl bg-white p-2 opacity-0 shadow-lift ring-1 ring-forest/5 transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {areaLinks.map((l) => (
                <Link key={l.href} href={l.href} className="block rounded-xl px-3 py-2 text-sm hover:bg-sand">
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${isActive(l.href) ? "bg-leaf-100 text-forest" : "text-ink hover:bg-sand"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <LangSwitch lang={lang} pathname={pathname} label={nav.language} />
          <Link href={path(lang, "calculator")} className="btn-primary !py-2.5">
            {nav.cta}
          </Link>
        </div>

        <button className="rounded-full p-2 lg:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={nav.menu}>
          <svg className="h-6 w-6 text-forest" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="border-t border-forest/5 bg-white lg:hidden">
          <nav className="container-x flex flex-col gap-1 py-4" onClick={() => setOpen(false)}>
            {[...links, ...areaLinks, { href: path(lang, "for-companies"), label: nav.forCompanies }].map((l) => (
              <Link key={l.href} href={l.href} className="rounded-xl px-3 py-3 text-base font-medium hover:bg-sand">
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center justify-between">
              <LangSwitch lang={lang} pathname={pathname} label={nav.language} />
              <Link href={path(lang, "calculator")} className="btn-primary">
                {nav.cta}
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function LangSwitch({ lang, pathname, label }: { lang: Locale; pathname: string; label: string }) {
  return (
    <div className="flex items-center rounded-full bg-sand p-1 text-xs font-bold" role="group" aria-label={label}>
      {LOCALES.map((l) => (
        <a
          key={l}
          href={translatePath(pathname, l)}
          hrefLang={l}
          lang={l}
          title={LOCALE_META[l].label}
          aria-current={l === lang ? "true" : undefined}
          className={`rounded-full px-3 py-1.5 uppercase transition ${l === lang ? "bg-white text-forest shadow-sm" : "text-ink-muted hover:text-forest"}`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}
