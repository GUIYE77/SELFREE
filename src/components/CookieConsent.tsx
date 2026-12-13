"use client";
import Link from "next/link";
import Script from "next/script";
import { useEffect, useState } from "react";

type Consent = "all" | "necessary" | null;
const KEY = "selfora_consent_v1";

/** Banner RGPD: analítica y publicidad solo se cargan tras consentimiento explícito. */
export default function CookieConsent({ text, accept, reject, more, moreHref }: { text: string; accept: string; reject: string; more: string; moreHref: string }) {
  const [consent, setConsent] = useState<Consent>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    setConsent((localStorage.getItem(KEY) as Consent) ?? null);
    setReady(true);
    const reopen = () => setConsent(null);
    window.addEventListener("selfora:cookies", reopen);
    return () => window.removeEventListener("selfora:cookies", reopen);
  }, []);
  const choose = (c: Exclude<Consent, null>) => {
    localStorage.setItem(KEY, c);
    document.cookie = `selfora_consent=${c}; path=/; max-age=${60 * 60 * 24 * 180}; samesite=lax`;
    setConsent(c);
  };
  const ga = process.env.NEXT_PUBLIC_GA4_ID;
  const plausible = process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN;
  const adsense = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
  return (
    <>
      {consent === "all" && ga && (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} strategy="afterInteractive" />
          <Script id="ga4" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${ga}',{anonymize_ip:true});`}</Script>
        </>
      )}
      {consent === "all" && plausible && <Script defer data-domain={plausible} src="https://plausible.io/js/script.js" />}
      {consent === "all" && adsense && <Script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${adsense}`} crossOrigin="anonymous" />}
      {ready && consent === null && (
        <div className="no-print fixed inset-x-3 bottom-3 z-[60] mx-auto max-w-3xl rounded-[var(--radius-sign)] border-2 border-forest bg-white p-5 shadow-lift sm:flex sm:items-center sm:gap-6" role="dialog" aria-live="polite">
          <p className="text-[15px] text-ink">
            {text}{" "}
            <Link href={moreHref} className="font-semibold text-forest underline">
              {more}
            </Link>
          </p>
          <div className="mt-4 flex shrink-0 gap-2 sm:mt-0">
            <button className="btn-secondary !px-4 !py-2" onClick={() => choose("necessary")}>
              {reject}
            </button>
            <button className="btn-primary !px-4 !py-2" onClick={() => choose("all")}>
              {accept}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
