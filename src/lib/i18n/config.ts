export const LOCALES = ["es", "en", "de", "fr"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "en";
export const isLocale = (x: string | undefined | null): x is Locale => !!x && (LOCALES as readonly string[]).includes(x);

/**
 * Rutas localizadas. La clave es la ruta interna (carpeta en src/app/[lang]);
 * los valores son los segmentos públicos por idioma (SEO).
 */
export const ROUTES = {
  calculator: { es: "calculadora", en: "calculator", de: "rechner", fr: "calculateur" },
  products: { es: "productos", en: "products", de: "produkte", fr: "produits" },
  companies: { es: "empresas", en: "companies", de: "unternehmen", fr: "entreprises" },
  quote: { es: "presupuesto", en: "quote", de: "angebot", fr: "devis" },
  blog: { es: "blog", en: "blog", de: "blog", fr: "blog" },
  "for-companies": { es: "para-empresas", en: "for-companies", de: "fuer-unternehmen", fr: "pour-entreprises" },
  search: { es: "buscar", en: "search", de: "suche", fr: "recherche" },
  methodology: { es: "metodologia", en: "methodology", de: "methodik", fr: "methodologie" },
  privacy: { es: "privacidad", en: "privacy", de: "datenschutz", fr: "confidentialite" },
  cookies: { es: "cookies", en: "cookies", de: "cookies", fr: "cookies" },
  "legal-notice": { es: "aviso-legal", en: "legal-notice", de: "impressum", fr: "mentions-legales" },
  "hub/energy": { es: "energia", en: "energy", de: "energie", fr: "energie" },
  "hub/water": { es: "agua", en: "water", de: "wasser", fr: "eau" },
  "hub/food": { es: "alimentacion", en: "food", de: "ernaehrung", fr: "alimentation" },
  "hub/housing": { es: "vivienda", en: "housing", de: "wohnen", fr: "habitat" },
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
  de: { label: "Deutsch", htmlLang: "de", ogLocale: "de_DE", defaultCountry: "DE" },
  fr: { label: "Français", htmlLang: "fr", ogLocale: "fr_FR", defaultCountry: "FR" },
};

/** Intl locale per site language (numbers, currency, dates). */
export const INTL_LOCALE: Record<Locale, string> = { es: "es-ES", en: "en-US", de: "de-DE", fr: "fr-FR" };

/** Picks the text for the site language, falling back to English (then Spanish). */
export function L<T>(lang: Locale, v: { es: T; en: T; de?: T; fr?: T }): T {
  return (v as Record<string, T | undefined>)[lang] ?? v.en ?? v.es;
}

/** Símbolo de una moneda para mostrar junto a un importe (€, £, US$, CA$…); si no se conoce, su código. */
export function currencySymbol(code: string | undefined, lang: Locale): string {
  if (!code) return "";
  try {
    const part = new Intl.NumberFormat(INTL_LOCALE[lang], { style: "currency", currency: code }).formatToParts(0).find((p) => p.type === "currency");
    return part?.value ?? code;
  } catch {
    return code;
  }
}
