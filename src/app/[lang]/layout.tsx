import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { Barlow, Barlow_Semi_Condensed, Young_Serif } from "next/font/google";
import "../globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import CookieConsent from "@/components/CookieConsent";
import { LOCALES, isLocale, path } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import { enabledMarkets } from "@/lib/amazon";
import PageviewTracker from "@/components/PageviewTracker";
import { pageMeta, SITE_URL } from "@/lib/seo";

const barlow = Barlow({ subsets: ["latin"], variable: "--font-barlow", weight: ["400", "500", "600", "700"], display: "swap" });
const barlowSc = Barlow_Semi_Condensed({ subsets: ["latin"], variable: "--font-barlow-sc", weight: ["500", "600", "700"], display: "swap" });
const youngSerif = Young_Serif({ subsets: ["latin"], variable: "--font-young-serif", weight: "400", display: "swap" });

export const viewport: Viewport = { themeColor: "#183D32", width: "device-width", initialScale: 1 };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const d = getDict(lang);
  return { metadataBase: new URL(SITE_URL), ...pageMeta({ lang }), title: { default: d.meta.defaultTitle, template: "%s · Selfree" }, verification: { google: "Kox_pqxsNqld5fG02uxTWVdzzOwDJ81F9bE5r3oGo40" }, other: { "mitgo-verification": "0a771a5e-cd98-4144-a780-5a36a44ee15c" } };
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const d = getDict(lang);
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Selfree",
    url: SITE_URL,
    logo: `${SITE_URL}/brand/selfree-wordmark.png`,
    slogan: d.meta.tagline,
  };
  return (
    <html lang={lang} className={`${barlow.variable} ${barlowSc.variable} ${youngSerif.variable}`} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <PageviewTracker />
        <Header lang={lang} nav={d.nav} areas={d.areas} markets={enabledMarkets()} />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer lang={lang} d={d} />
        <CookieConsent {...d.cookies} moreHref={path(lang, "cookies")} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: "Selfree",
          url: `${SITE_URL}/${lang}`,
          inLanguage: lang,
          potentialAction: { "@type": "SearchAction", target: `${SITE_URL}${path(lang, "search")}?q={search_term_string}`, "query-input": "required name=search_term_string" },
        }) }} />
      </body>
    </html>
  );
}
