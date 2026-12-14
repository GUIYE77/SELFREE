export const LOCALES = ["es", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const isLocale = (x: string | undefined | null): x is Locale => !!x && (LOCALES as readonly string[]).includes(x);

/**
 * Rutas localizadas. La clave es la ruta interna (carpeta en src/app/[lang]);
 * los valores son los segmentos públicos por idioma (SEO).
 */
export const ROUTES = {
  calculator: { es: "calculadora", en: "calculator" },
  products: { es: "productos", en: "products" },
  companies: { es: "empresas", en: "companies" },
  quote: { es: "presupuesto", en: "quote" },
  blog: { es: "blog", en: "blog" },
  "for-companies": { es: "para-empresas", en: "for-companies" },
  premium: { es: "premium", en: "premium" },
  search: { es: "buscar", en: "search" },
  methodology: { es: "metodologia", en: "methodology" },
  privacy: { es: "privacidad", en: "privacy" },
  cookies: { es: "cookies", en: "cookies" },
  "legal-notice": { es: "aviso-legal", en: "legal-notice" },
  "hub/energy": { es: "energia", en: "energy" },
  "hub/water": { es: "agua", en: "water" },
  "hub/food": { es: "alimentacion", en: "food" },
  "hub/housing": { es: "vivienda", en: "housing" },
} as const satisfies Record<string, Record<Locale, string>>;
export type RouteKey = keyof typeof ROUTES;

/** Ruta pública: path("es", "calculator") → "/es/calculadora"; acepta subrutas. */
export function path(lang: Locale, key?: RouteKey, ...rest: (string | number)[]) {
  const seg = key ? `/${ROUTES[key][lang]}` : "";
  const tail = rest.length ? "/" + rest.map((r) => encodeURIComponent(String(r))).join("/") : "";
  return `/${lang}${seg}${tail}`;
}

/** Traduce una ruta pública de un idioma a otro (para el selector de idioma y hreflang). */
export function translatePath(pathname: string, to: Locale): string {
  const parts = pathname.split("/").filter(Boolean);
  const from = parts[0];
  if (!isLocale(from)) return `/${to}`;
  const seg = parts[1];
  if (!seg) return `/${to}`;
  const entry = (Object.entries(ROUTES) as [RouteKey, Record<Locale, string>][]).find(([, v]) => v[from] === seg);
  if (!entry) return `/${to}/${parts.slice(1).join("/")}`;
  return `/${to}/${entry[1][to]}${parts.length > 2 ? "/" + parts.slice(2).join("/") : ""}`;
}

/** Resuelve un segmento público a la ruta interna (usado por el proxy). */
export function internalFor(lang: Locale, seg: string): { internal: string; canonicalSeg: string } | null {
  for (const [key, v] of Object.entries(ROUTES) as [RouteKey, Record<Locale, string>][]) {
    if (v[lang] === seg) return { internal: key, canonicalSeg: seg };
  }
  // ¿Han escrito la ruta interna o la de otro idioma? → redirigir a la pública
  for (const [key, v] of Object.entries(ROUTES) as [RouteKey, Record<Locale, string>][]) {
    if (key === seg || Object.values(v).includes(seg)) return { internal: key, canonicalSeg: v[lang] };
  }
  return null;
}

export const LOCALE_META: Record<Locale, { label: string; htmlLang: string; ogLocale: string; defaultCountry: string }> = {
  es: { label: "Español", htmlLang: "es", ogLocale: "es_ES", defaultCountry: "ES" },
  en: { label: "English", htmlLang: "en", ogLocale: "en_US", defaultCountry: "US" },
};
