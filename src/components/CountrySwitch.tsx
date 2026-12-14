"use client";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Market } from "@/lib/amazon";
import { translatePath, type Locale } from "@/lib/i18n/config";

/** Same cookie and detection order as marketFor() in src/lib/amazon.ts (minus the geolocation header). */
const COOKIE = "selfree_market";
const REGION_TO_MARKET: Record<string, Market> = { ES: "ES", US: "US", CA: "CA", GB: "UK", AU: "AU", IE: "IE", DE: "DE", AT: "DE", FR: "FR", BE: "FR", LU: "FR" };
/** Language each store switches the site to when chosen; the visitor can still switch it back with the language buttons. */
const MARKET_LANG: Record<Market, Locale> = { ES: "es", DE: "de", FR: "fr", US: "en", CA: "en", UK: "en", IE: "en", AU: "en" };

function initialMarket(markets: Market[], lang: Locale): Market {
  const chosen = /(?:^|;\s*)selfree_market=([A-Z]{2})/.exec(document.cookie)?.[1] as Market | undefined;
  if (chosen && markets.includes(chosen)) return chosen;
  const region = (navigator.languages?.[0] ?? navigator.language ?? "").split("-")[1]?.toUpperCase() ?? "";
  const detected = REGION_TO_MARKET[region];
  if (detected && markets.includes(detected)) return detected;
  const fallback: Market = ({ es: "ES", de: "DE", fr: "FR", en: "US" } as const)[lang];
  return markets.includes(fallback) ? fallback : markets[0];
}

export default function CountrySwitch({ lang, markets, label, hint, names }: { lang: Locale; markets: Market[]; label: string; hint: string; names: Record<Market, string> }) {
  const router = useRouter();
  const pathname = usePathname() ?? `/${lang}`;
  const [market, setMarket] = useState<Market | null>(null);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => setMarket(initialMarket(markets, lang)), [markets, lang]);
  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  if (markets.length < 2) return null;

  const choose = (m: Market) => {
    document.cookie = `${COOKIE}=${m}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
    setMarket(m);
    setOpen(false);
    const target = MARKET_LANG[m];
    if (target && target !== lang) {
      document.cookie = `selfora_lang=${target}; path=/; max-age=${60 * 60 * 24 * 365}; samesite=lax`;
      window.location.assign(translatePath(pathname, target) + window.location.search);
      return;
    }
    router.refresh();
  };

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={market ? `${label}: ${names[market]}` : label}
        title={label}
        className="lift-sm flex min-h-10 items-center gap-1.5 rounded-md px-2.5 ring-1 ring-sand/30 hover:bg-sand/10"
      >
        {market ? <Flag market={market} /> : <span className="h-[15px] w-[22px] rounded-[2px] bg-sand/20" />}
        <svg viewBox="0 0 12 12" className="h-3 w-3 text-sand/80" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <path d="M2.5 4.5 6 8l3.5-3.5" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 z-50 mt-2 w-64 rounded-lg bg-white p-2 text-ink shadow-[0_18px_40px_-16px_rgb(10_30_23/0.45)] ring-1 ring-sand-300 max-w-[calc(100vw-2rem)]">
          <p className="px-3 pt-1 pb-2 text-[12px] leading-4 text-ink-muted">{hint}</p>
          <ul role="listbox" aria-label={label}>
            {markets.map((m) => (
              <li key={m}>
                <button
                  type="button"
                  role="option"
                  aria-selected={m === market}
                  onClick={() => choose(m)}
                  className={`lift-sm flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-left font-display text-[16px] font-semibold ${m === market ? "bg-sand text-forest" : "hover:bg-sand/60"}`}
                >
                  <Flag market={m} />
                  {names[m]}
                  {m === market && (
                    <svg viewBox="0 0 16 16" className="ml-auto h-4 w-4 text-leaf" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden>
                      <path d="m3 8.5 3.2 3L13 4.5" />
                    </svg>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

/** Simplified flags drawn in SVG (emoji flags don't render on Windows). */
export function Flag({ market }: { market: Market }) {
  const cls = "h-[15px] w-[22px] shrink-0 overflow-hidden rounded-[2px] ring-1 ring-black/15";
  if (market === "ES")
    return (
      <svg viewBox="0 0 30 20" className={cls} aria-hidden>
        <rect width="30" height="20" fill="#AA151B" />
        <rect y="5" width="30" height="10" fill="#F1BF00" />
      </svg>
    );
  if (market === "DE")
    return (
      <svg viewBox="0 0 30 18" preserveAspectRatio="none" className={cls} aria-hidden>
        <rect width="30" height="6" fill="#000" />
        <rect y="6" width="30" height="6" fill="#DD0000" />
        <rect y="12" width="30" height="6" fill="#FFCE00" />
      </svg>
    );
  if (market === "FR")
    return (
      <svg viewBox="0 0 30 20" className={cls} aria-hidden>
        <rect width="10" height="20" fill="#002654" />
        <rect x="10" width="10" height="20" fill="#fff" />
        <rect x="20" width="10" height="20" fill="#CE1126" />
      </svg>
    );
  if (market === "US")
    return (
      <svg viewBox="0 0 38 20" preserveAspectRatio="none" className={cls} aria-hidden>
        <rect width="38" height="20" fill="#fff" />
        {[0, 2, 4, 6, 8, 10, 12].map((i) => (
          <rect key={i} y={(i * 20) / 13} width="38" height={20 / 13} fill="#B22234" />
        ))}
        <rect width="15.2" height={(20 * 7) / 13} fill="#3C3B6E" />
        {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={2.2 + c * 3.6} cy={2 + r * 3.4} r="0.75" fill="#fff" />))}
      </svg>
    );
  const jack = (
    <g>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0 0 60 30M60 0 0 30" stroke="#fff" strokeWidth="6" />
      <path d="M0 0 60 30M60 0 0 30" stroke="#C8102E" strokeWidth="2.4" />
      <path d="M30 0v30M0 15h60" stroke="#fff" strokeWidth="10" />
      <path d="M30 0v30M0 15h60" stroke="#C8102E" strokeWidth="6" />
    </g>
  );
  if (market === "CA")
    return (
      <svg viewBox="0 0 40 20" preserveAspectRatio="none" className={cls} aria-hidden>
        <rect width="40" height="20" fill="#fff" />
        <rect width="10" height="20" fill="#D52B1E" />
        <rect x="30" width="10" height="20" fill="#D52B1E" />
        <path d="M20 3.2 21.3 5.6 22.8 4.9 22.3 8.4 24.3 6.6 24.9 7.9 26.9 7.5 26.2 9.6 27.2 10.1 23.7 12.9 24.2 14.4 20.4 13.9 20.5 17.2h-1L19.6 13.9 15.8 14.4 16.3 12.9 12.8 10.1 13.8 9.6 13.1 7.5 15.1 7.9 15.7 6.6 17.7 8.4 17.2 4.9 18.7 5.6Z" fill="#D52B1E" />
      </svg>
    );
  if (market === "IE")
    return (
      <svg viewBox="0 0 30 15" preserveAspectRatio="none" className={cls} aria-hidden>
        <rect width="10" height="15" fill="#169B62" />
        <rect x="10" width="10" height="15" fill="#fff" />
        <rect x="20" width="10" height="15" fill="#FF883E" />
      </svg>
    );
  if (market === "UK")
    return (
      <svg viewBox="0 0 60 30" preserveAspectRatio="none" className={cls} aria-hidden>
        {jack}
      </svg>
    );
  const star = (x: number, y: number, r: number) => {
    const pts = Array.from({ length: 14 }, (_, i) => {
      const a = (Math.PI / 7) * i - Math.PI / 2;
      const rr = i % 2 ? r * 0.45 : r;
      return `${(x + rr * Math.cos(a)).toFixed(2)},${(y + rr * Math.sin(a)).toFixed(2)}`;
    }).join(" ");
    return <polygon key={`${x}${y}`} points={pts} fill="#fff" />;
  };
  return (
    <svg viewBox="0 0 60 30" preserveAspectRatio="none" className={cls} aria-hidden>
      <rect width="60" height="30" fill="#012169" />
      <svg width="30" height="15" viewBox="0 0 60 30" preserveAspectRatio="none">
        {jack}
      </svg>
      {star(15, 22.5, 4)}
      {star(45, 24.5, 2.2)}
      {star(39, 13.5, 2.2)}
      {star(45, 5.5, 2.2)}
      {star(51, 12, 2.2)}
    </svg>
  );
}
