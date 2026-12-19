import type { Metadata } from "next";
import { LOCALES, LOCALE_META, path, type Locale, type RouteKey } from "./i18n/config";
import { getDict } from "./i18n";

export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/**
 * Metadatos con URL canónica y etiquetas hreflang para cada idioma.
 * `paths` permite indicar rutas distintas por idioma (p. ej. slugs de artículos traducidos).
 */
export function pageMeta(opts: {
  lang: Locale;
  title?: string;
  description?: string;
  route?: RouteKey;
  rest?: (string | number)[];
  paths?: Partial<Record<Locale, string>>;
  image?: string | null;
  noindex?: boolean;
  type?: "website" | "article";
}): Metadata {
  const d = getDict(opts.lang);
  const pathFor = (l: Locale) => opts.paths?.[l] ?? path(l, opts.route, ...(opts.rest ?? []));
  const available = LOCALES.filter((l) => !opts.paths || opts.paths[l]);
  const languages: Record<string, string> = {};
  for (const l of available) languages[LOCALE_META[l].htmlLang] = SITE_URL + pathFor(l);
  if (available.includes("en")) languages["x-default"] = SITE_URL + pathFor("en");
  const title = opts.title ?? d.meta.defaultTitle;
  const description = opts.description ?? d.meta.defaultDescription;
  const image = opts.image ?? "/brand/selfree-og.png";
  return {
    title,
    description,
    alternates: { canonical: SITE_URL + pathFor(opts.lang), languages },
    openGraph: {
      title,
      description,
      url: SITE_URL + pathFor(opts.lang),
      siteName: d.meta.siteName,
      locale: LOCALE_META[opts.lang].ogLocale,
      type: opts.type ?? "website",
      images: [image === "/brand/selfree-og.png" ? { url: image, width: 1200, height: 630, alt: d.meta.siteName } : { url: image }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
    robots: opts.noindex ? { index: false, follow: true } : undefined,
  };
}
