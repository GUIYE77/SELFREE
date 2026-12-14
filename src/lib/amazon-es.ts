/**
 * Enlaces de afiliado a Amazon España para las fichas genéricas.
 *
 * Son búsquedas en amazon.es (no productos concretos): no se inventan ASIN, precios,
 * valoraciones ni disponibilidad. Cuando tengas acceso a la PA-API o elijas modelos
 * concretos, añade el enlace del producto desde el panel (campo «Enlace de afiliado»).
 *
 * La etiqueta de Associates se lee de AMAZON_ASSOCIATE_TAG_ES (formato «tuid-21»).
 */
export type AmazonSearch = { label: string; q: string };

export const AMAZON_ES_SEARCHES: Record<string, AmazonSearch[]> = {
  "paneles-solares-monocristalinos": [{ label: "Paneles solares monocristalinos", q: "panel solar monocristalino" }],
  "inversor-hibrido": [{ label: "Inversores híbridos", q: "inversor híbrido solar" }],
  "baterias-litio-lfp": [{ label: "Baterías LiFePO4", q: "batería litio LiFePO4" }],
  "regulador-de-carga-mppt": [{ label: "Reguladores MPPT", q: "regulador de carga MPPT" }],
  "generador-auxiliar": [{ label: "Generadores inverter", q: "generador inverter" }],
  "kit-recogida-agua-lluvia": [{ label: "Recogida de agua de lluvia", q: "kit recogida agua de lluvia" }],
  "deposito-de-agua": [{ label: "Depósitos de agua", q: "depósito de agua" }],
  "bomba-de-agua": [{ label: "Bombas de agua", q: "bomba de agua" }],
  "sistema-filtracion-agua": [{ label: "Sistemas de filtración", q: "sistema filtración agua" }],
  "semillas-de-huerto": [{ label: "Semillas de huerto", q: "semillas de huerto" }],
  "herramientas-de-huerto": [{ label: "Herramientas de huerto", q: "herramientas de huerto" }],
  "riego-por-goteo": [{ label: "Kits de riego por goteo", q: "kit riego por goteo" }],
  invernadero: [{ label: "Invernaderos", q: "invernadero de jardín" }],
  gallinero: [{ label: "Gallineros", q: "gallinero" }],
  "equipos-de-conservacion": [
    { label: "Deshidratadores", q: "deshidratador de alimentos" },
    { label: "Envasadoras al vacío", q: "envasadora al vacío" },
    { label: "Esterilizadores de conservas", q: "esterilizador de conservas" },
  ],
  "aislamiento-termico": [{ label: "Aislamiento térmico", q: "aislamiento térmico" }],
  "climatizacion-eficiente": [
    { label: "Bombas de calor", q: "bomba de calor" },
    { label: "Estufas de biomasa", q: "estufa de pellets" },
    { label: "Ventilación con recuperación de calor", q: "recuperador de calor ventilación" },
  ],
  "equipamiento-rural": [
    { label: "Motocultores", q: "motocultor" },
    { label: "Desbrozadoras", q: "desbrozadora" },
    { label: "Motosierras", q: "motosierra" },
  ],
  "kit-de-herramientas": [
    { label: "Taladros", q: "taladro percutor" },
    { label: "Multímetros", q: "multímetro" },
    { label: "Maletines de herramientas", q: "maletín de herramientas" },
  ],
};

export const amazonEsSearchesFor = (slug: string) => AMAZON_ES_SEARCHES[slug] ?? [];

export function amazonEsUrl(q: string) {
  const url = new URL("https://www.amazon.es/s");
  url.searchParams.set("k", q);
  const tag = process.env.AMAZON_ASSOCIATE_TAG_ES;
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}
