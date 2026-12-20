"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LOCALE_META, path, translatePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n";
import { AreaIcon } from "./illustrations";
import CountrySwitch from "./CountrySwitch";
import SocialIcons from "./SocialIcons";
import type { Market } from "@/lib/amazon";

const AREAS = ["energy", "water", "food", "housing"] as const;
// Color de cada área en el menú móvil, con los tonos de la marca.
const AREA_TONE: Record<(typeof AREAS)[number], string> = {
  energy: "bg-sun/25 text-sun",
  water: "bg-water/25 text-[#8cc8ea]",
  food: "bg-leaf/35 text-leaf-300",
  housing: "bg-sand/15 text-sand",
};

export default function Header({ lang, nav, areas, markets }: { lang: Locale; nav: Dictionary["nav"]; areas: Dictionary["areas"]; markets: Market[] }) {
  const pathname = usePathname() ?? `/${lang}`;
  const [open, setOpen] = useState(false);
  // Al cambiar de página, el menú móvil se cierra.
  useEffect(() => setOpen(false), [pathname]);
  const home = `/${lang}`;
  const goHome = (e: React.MouseEvent) => {
    setOpen(false);
    // Ya en el inicio: el logo sube al principio de la página.
    if (pathname.replace(/\/$/, "") === home) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    }
  };
  const links = [
    { href: path(lang, "calculator"), label: nav.calculator, icon: "calculator" as const },
    { href: path(lang, "products"), label: nav.products, icon: "products" as const },
    { href: path(lang, "companies"), label: nav.companies, icon: "companies" as const },
    { href: path(lang, "blog"), label: nav.blog, icon: "guides" as const },
  ];
  const areaLinks = AREAS.map((a) => ({ area: a, href: path(lang, `hub/${a}`), label: areas[a].short }));
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-sand/15 bg-forest text-sand">
      <div className="container-x flex h-[68px] items-center justify-between gap-3 sm:gap-6">
        <Link href={home} onClick={goHome} className="flex min-w-0 items-center gap-2.5 sm:gap-3.5" aria-label="Selfree">
          <Image src="/brand/selfree-wordmark-light.png" alt="" width={1861} height={532} priority className="h-9 w-auto min-[400px]:h-10 sm:h-11" />
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label={nav.menu}>
          <div className="group relative">
            <button className="lift-sm flex items-center gap-1.5 rounded-md px-3.5 py-2 font-display text-[16px] font-semibold text-sand/90 hover:bg-sand/10 hover:text-sand" aria-haspopup="true">
              {nav.areas}
              <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M2.5 4.5 6 8l3.5-3.5" />
              </svg>
            </button>
            <div className="invisible absolute left-0 top-full w-60 translate-y-1 rounded-[var(--radius-card)] border border-sand-300 bg-white p-1.5 text-ink opacity-0 shadow-lift transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              {areaLinks.map((l) => (
                <Link key={l.href} href={l.href} className="lift-sm flex items-center gap-3 rounded-md px-3 py-2.5 font-display text-[16px] font-semibold text-forest hover:bg-sand">
                  <AreaIcon area={l.area} className="h-5 w-5 text-leaf" />
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`lift-sm rounded-md px-3.5 py-2 font-display text-[16px] font-semibold ${isActive(l.href) ? "bg-sand/15 text-sand underline decoration-leaf decoration-2 underline-offset-[6px]" : "text-sand/90 hover:bg-sand/10 hover:text-sand"}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <SearchLink lang={lang} label={nav.search} active={isActive(path(lang, "search"))} />
          <CountrySwitch lang={lang} markets={markets} label={nav.country} hint={nav.countryHint} names={nav.countries} />
          <LangSwitch lang={lang} pathname={pathname} label={nav.language} />
          <Link href={path(lang, "calculator")} className="btn-light !min-h-10 !py-2">
            {nav.cta}
          </Link>
        </div>

        <div className="flex items-center gap-1 lg:hidden">
          <SearchLink lang={lang} label={nav.search} active={isActive(path(lang, "search"))} />
          <CountrySwitch lang={lang} markets={markets} label={nav.country} hint={nav.countryHint} names={nav.countries} />
          <button className="lift-sm flex h-11 w-11 items-center justify-center rounded-md hover:bg-sand/10" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={nav.menu}>
            <svg className="h-6 w-6 text-sand" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <div className="menu-drop max-h-[calc(100dvh-68px)] overflow-y-auto border-t border-sand/15 bg-forest lg:hidden">
          <nav className="container-x flex flex-col gap-6 pb-7 pt-5" onClick={() => setOpen(false)} aria-label={nav.menu}>
            {/* Las cuatro áreas, como fichas con su icono */}
            <section>
              <h2 className="font-display text-[15px] text-sand/60">{nav.areas}</h2>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                {areaLinks.map((l) => (
                  <Link
                    key={l.href}
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`lift-sm flex items-center gap-3 rounded-2xl p-3 ring-1 transition-colors ${isActive(l.href) ? "bg-sand text-forest ring-sand" : "bg-sand/[0.06] text-sand ring-sand/15 hover:bg-sand/10"}`}
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full ${isActive(l.href) ? "bg-forest text-sand" : AREA_TONE[l.area]}`}>
                      <AreaIcon area={l.area} className="h-[22px] w-[22px]" />
                    </span>
                    <span className="font-display text-[17px] leading-tight">{l.label}</span>
                  </Link>
                ))}
              </div>
            </section>

            {/* Secciones principales */}
            <ul className="overflow-hidden rounded-2xl bg-sand/[0.06] ring-1 ring-sand/15">
              {links.map((l) => (
                <li key={l.href} className="border-b border-sand/10 last:border-b-0">
                  <Link
                    href={l.href}
                    aria-current={isActive(l.href) ? "page" : undefined}
                    className={`flex min-h-14 items-center gap-3.5 px-4 py-3 font-display text-[18px] transition-colors ${isActive(l.href) ? "bg-sand/15 text-sand" : "text-sand/90 hover:bg-sand/10 hover:text-sand"}`}
                  >
                    <MenuGlyph name={l.icon} />
                    <span className="flex-1">{l.label}</span>
                    {isActive(l.href) ? (
                      <span className="h-2 w-2 rounded-full bg-leaf-300" aria-hidden />
                    ) : (
                      <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 text-sand/40" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                        <path d="M4.5 2.5 8 6l-3.5 3.5" />
                      </svg>
                    )}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Para empresas, con el dorado de la marca */}
            <Link
              href={path(lang, "for-companies")}
              className="lift-sm flex items-center gap-3.5 rounded-2xl bg-sun/15 px-4 py-3.5 ring-1 ring-sun/40 transition-colors hover:bg-sun/20"
            >
              <span className="grid h-10 w-10 place-items-center rounded-full bg-sun text-forest">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1Z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
              </span>
              <span className="flex-1 font-display text-[18px] text-sand">{nav.forCompanies}</span>
              <svg viewBox="0 0 12 12" className="h-3.5 w-3.5 text-sun" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </Link>

            <Link href={path(lang, "calculator")} className="btn-light w-full justify-center">
              {nav.cta}
            </Link>

            <div className="flex items-center justify-between gap-4 border-t border-sand/15 pt-5">
              <div onClick={(e) => e.stopPropagation()}>
                <LangSwitch lang={lang} pathname={pathname} label={nav.language} />
              </div>
              <SocialIcons lang={lang} className="" />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

function SearchLink({ lang, label, active }: { lang: Locale; label: string; active: boolean }) {
  return (
    <Link
      href={path(lang, "search")}
      aria-label={label}
      title={label}
      aria-current={active ? "page" : undefined}
      className={`lift-sm flex h-10 w-10 items-center justify-center rounded-md hover:bg-sand/10 ${active ? "bg-sand/15" : ""}`}
    >
      <svg viewBox="0 0 24 24" className="h-[22px] w-[22px] text-sand" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" aria-hidden>
        <circle cx="11" cy="11" r="6.5" />
        <path d="m20 20-4-4" />
      </svg>
    </Link>
  );
}

const SWITCH_LOCALES: Locale[] = ["en", "es"];

function LangSwitch({ lang, pathname, label }: { lang: Locale; pathname: string; label: string }) {
  return (
    <div className="flex items-center rounded-md ring-1 ring-sand/30" role="group" aria-label={label}>
      {/* Only Spanish and English here: German and French are reached by choosing the German or French flag. */}
      {SWITCH_LOCALES.map((l) => (
        <a
          key={l}
          href={translatePath(pathname, l)}
          hrefLang={l}
          lang={l}
          title={LOCALE_META[l].label}
          aria-current={l === lang ? "true" : undefined}
          className={`lift-sm flex min-h-10 min-w-10 items-center justify-center px-2.5 font-display text-[14px] font-semibold uppercase first:rounded-l-md last:rounded-r-md ${l === lang ? "bg-sand text-forest" : "text-sand/80 hover:text-sand"}`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

function MenuGlyph({ name }: { name: "calculator" | "products" | "companies" | "guides" }) {
  const common = { viewBox: "0 0 24 24", className: "h-[22px] w-[22px] shrink-0 text-leaf-300", fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "calculator")
    return (
      <svg {...common}>
        <rect x="5" y="3" width="14" height="18" rx="2.5" />
        <path d="M8.5 7h7M8.5 11.5h.01M12 11.5h.01M15.5 11.5h.01M8.5 15h.01M12 15h.01M15.5 15v2.5" />
      </svg>
    );
  if (name === "products")
    return (
      <svg {...common}>
        <path d="M5 8h14l-1.2 11.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8L5 8Z" />
        <path d="M9 10V7a3 3 0 0 1 6 0v3" />
      </svg>
    );
  if (name === "companies")
    return (
      <svg {...common}>
        <path d="M4 21V8l6-3v16M10 21V3l10 4v14M3 21h18" />
        <path d="M13.5 9h3M13.5 13h3M13.5 17h3" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H12v17H6.5A2.5 2.5 0 0 0 4 22.5v-17Z" />
      <path d="M20 5.5A2.5 2.5 0 0 0 17.5 3H12v17h5.5a2.5 2.5 0 0 1 2.5 2.5v-17Z" />
    </svg>
  );
}
