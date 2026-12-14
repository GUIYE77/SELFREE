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

/**
 * Modelos recomendados: elegidos a partir de pruebas y comparativas publicadas (cada uno cita su fuente).
 * No incluyen precio, valoración ni disponibilidad: el enlace abre la búsqueda del modelo en Amazon.es.
 * Revisa la selección periódicamente: los modelos se renuevan y las pruebas también.
 */
export type ModelPick = {
  name: string;
  why: string;
  source: { name: string; url: string };
  q: string;
};

export const AMAZON_ES_PICKS: Record<string, ModelPick[]> = {
  "paneles-solares-monocristalinos": [
    { name: "LONGi (paneles monocristalinos)", why: "Fabricante Tier 1 en 2026 con récord de eficiencia de módulo verificado por Fraunhofer ISE y garantías de producto largas.", source: { name: "BayWa r.e.: fabricantes Tier 1 2026", url: "https://solar-distribution.baywa-re.es/en/about-us/news/details/longi-jinko-trina-aiko-y-ja-solar-se-consolidan-como-fabricantes-de-modulos-tier-1-en-2026" }, q: "panel solar LONGi" },
    { name: "AIKO (paneles de alta eficiencia)", why: "Fabricante Tier 1 que destaca por la eficiencia de sus células; garantía de producto de 25–30 años según comparativa.", source: { name: "iHeat: mejores marcas de paneles 2026", url: "https://iheat.co.uk/solar-help/best-solar-panel-brands" }, q: "panel solar AIKO" },
  ],
  "inversor-hibrido": [
    { name: "Deye SUN-5K (híbrido)", why: "Opción flexible y asequible para autoconsumo con batería: ecosistema abierto, compatible con la mayoría de baterías.", source: { name: "FVComponentes: Deye vs Victron (2026)", url: "https://fvcomponentes.com/en/deye-vs-victron-technical-comparison/" }, q: "inversor híbrido Deye SUN-5K" },
    { name: "Victron MultiPlus-II 48/5000", why: "Referencia para viviendas aisladas: integración más completa con baterías de litio y control muy fino; más caro.", source: { name: "FVComponentes: Deye vs Victron (2026)", url: "https://fvcomponentes.com/en/deye-vs-victron-technical-comparison/" }, q: "Victron MultiPlus-II 48/5000" },
  ],
  "baterias-litio-lfp": [
    { name: "LiThink 280Ah LiFePO4", why: "En una prueba de 22 modelos entregó un 110 % de su capacidad declarada; elegida para alta capacidad en 12 V.", source: { name: "Charge-Test: 22 baterías LiFePO4 comparadas", url: "https://charge-test.com/best-lifepo4-batteries-2026-22-models-compared/" }, q: "LiThink 280Ah LiFePO4" },
  ],
  "regulador-de-carga-mppt": [
    { name: "Victron SmartSolar MPPT 100/30", why: "Primero en una prueba independiente de potencia, Bluetooth con app y 5 años de garantía.", source: { name: "Footprint Hero: análisis del Victron MPPT", url: "https://footprinthero.com/victron-smartsolar-mppt-charge-controller-review" }, q: "Victron SmartSolar MPPT 100/30" },
    { name: "EPEver Tracer 4210AN", why: "Alternativa económica: más amperios por euro, con 2 años de garantía.", source: { name: "SolarSpecHub: Victron 100/30 vs EPEver 4210AN", url: "https://solarspechub.pages.dev/compare/victron-smartsolar-mppt-100-30-vs-epever-tracer-4210an" }, q: "EPEver Tracer 4210AN" },
  ],
  "generador-auxiliar": [
    { name: "Honda EU22i (generador inverter)", why: "Referencia en fiabilidad entre los inverter compactos: silencioso, unos 21 kg y motor de serie comercial.", source: { name: "Bob Vila: mejores generadores inverter", url: "https://www.bobvila.com/reviews/best-inverter-generators/" }, q: "Honda EU22i" },
    { name: "Anker SOLIX C1000 Gen 2 (estación portátil)", why: "Alternativa sin combustible ni ruido para cortes y cargas pequeñas; mejor relación calidad-precio para la mayoría según pruebas.", source: { name: "OutdoorGearLab: mejores estaciones de energía", url: "https://www.outdoorgearlab.com/topics/camping-and-hiking/best-power-station" }, q: "Anker SOLIX C1000 Gen 2" },
    { name: "EcoFlow DELTA 3 Plus (estación portátil)", why: "Otra de las más recomendadas en 2026; ampliable con baterías extra y carga solar.", source: { name: "Technobezz: mejores estaciones solares 2026", url: "https://www.technobezz.com/best/best-solar-power-station-pa1" }, q: "EcoFlow DELTA 3 Plus" },
  ],
  "kit-recogida-agua-lluvia": [
    { name: "GRAF filtro de bajante", why: "Conecta el bajante al depósito filtrando hojas y suciedad; de un fabricante especializado en recuperación de lluvia.", source: { name: "GRAF: recuperar lluvia con filtro de bajante", url: "https://graf.info/es/depositos-exteriores/como-recuperar-agua-de-lluvia/recuperar-lluvia-con-el-filtro-de-bajante.html" }, q: "GRAF filtro bajante" },
  ],
  "deposito-de-agua": [
    { name: "GRAF Carat (depósito soterrado)", why: "De 2.700 a 56.000 L; el modelo clásico para enterrar y aprovechar la lluvia en casa y jardín.", source: { name: "GRAF: sistema casa y jardín", url: "https://www.graf.info/es/depositos-soterrados/como-recuperar-agua-de-lluvia/sistema-casa-y-jardin.html" }, q: "depósito GRAF Carat" },
    { name: "GRAF Platin (depósito plano)", why: "De 1.500 a 50.000 L con poca profundidad de excavación; útil con suelos rocosos o nivel freático alto.", source: { name: "GRAF: catálogo de recuperación de lluvia", url: "https://www.graf.info/fileadmin/media/Catalogo-Recuperacion-agua-de-lluvia.pdf" }, q: "depósito GRAF Platin" },
  ],
  "bomba-de-agua": [
    { name: "Gardena 6000/5 inox", why: "Bomba para pozo profundo: 6.000 l/h y 5 bar, cuerpo de acero inoxidable.", source: { name: "Ficha técnica (comparador Globerada)", url: "https://www.globerada.com/precios/gardena-60005-inox-1492-20.html" }, q: "Gardena 6000/5 inox" },
    { name: "Grundfos SQ 3-55", why: "Bomba de pozo de gama profesional: inoxidable, hasta 3.000 l/h y 56 m de altura de impulsión.", source: { name: "Ficha técnica (comparador Globerada)", url: "https://www.globerada.com/precios/grundfos-sq-3-55.html" }, q: "Grundfos SQ 3-55" },
  ],
  "sistema-filtracion-agua": [
    { name: "Waterdrop King Tank (filtro por gravedad)", why: "Mejor filtro por gravedad en una prueba de 6 semanas con 7 modelos; no necesita electricidad.", source: { name: "Bob Vila: mejores filtros por gravedad, probados", url: "https://www.bobvila.com/articles/best-gravity-water-filter" }, q: "Waterdrop King Tank" },
  ],
  "semillas-de-huerto": [
    { name: "Semillas Batlle (ecológicas)", why: "Productor español desde 1802 con líneas de semilla ecológica y kits de huerto.", source: { name: "Interempresas: el huerto en casa con Semillas Batlle", url: "https://www.interempresas.net/Jardineria/43706-El-huerto-en-casa-con-Semillas-Batlle.html" }, q: "semillas Batlle ecológicas" },
  ],
  "herramientas-de-huerto": [
    { name: "Fiskars Ergo (transplantador)", why: "Mejor relación calidad-precio en las pruebas: fiable con raíces gruesas y suelo compactado.", source: { name: "Bob Vila: mejores transplantadores, probados", url: "https://www.bobvila.com/reviews/best-garden-trowels/" }, q: "Fiskars Ergo transplantador" },
    { name: "Felco F-2 (tijera de podar)", why: "Elegida como mejor tijera de podar en general en las pruebas de Reviewed.", source: { name: "Reviewed: mejores tijeras de podar", url: "https://reviewed.com/home-outdoors/best-right-now/best-pruning-shears" }, q: "Felco 2 tijera de podar" },
  ],
  "riego-por-goteo": [
    { name: "Gardena Micro-Drip-System (set de inicio)", why: "Ampliable y compatible con programadores de riego de la misma marca; bien valorado en comparativas españolas.", source: { name: "La Casa Sibarita: kits de riego por goteo", url: "https://lacasasibarita.es/jardin/kits-de-riego-por-goteo/gardena-micro-drip-system-m/" }, q: "Gardena Micro-Drip set inicio" },
  ],
  gallinero: [
    { name: "Omlet Eglu Cube", why: "Valorado por su resistencia y lo fácil que es de limpiar en varias pruebas; caro y con extras aparte.", source: { name: "Bob Vila: mejores gallineros", url: "https://www.bobvila.com/articles/best-chicken-coop/" }, q: "Omlet Eglu Cube" },
  ],
  "equipos-de-conservacion": [
    { name: "Excalibur (deshidratador)", why: "Ganador claro en las pruebas de Cook's Illustrated; caro y sin ventana.", source: { name: "Cook's Illustrated: deshidratadores", url: "https://cooksillustrated.com/equipment_reviews/1709-food-dehydrators" }, q: "deshidratador Excalibur" },
    { name: "Tarros Weck", why: "Certificados para conservas al baño maría y a presión; vidrio de alta calidad y reutilizable.", source: { name: "Healthy Canning: tarros Weck", url: "https://www.healthycanning.com/weck-jars/" }, q: "tarros Weck" },
  ],
  "equipamiento-rural": [
    { name: "Husqvarna 135 Mark II (motosierra)", why: "Mejor motosierra de gasolina para uso doméstico en una guía de 2026.", source: { name: "The Consumers Guide: motosierras 2026", url: "https://www.theconsumers.guide/reviews/best-chainsaws-homeowner-cordless-gas-2026" }, q: "Husqvarna 135 Mark II" },
    { name: "Stihl MS 170 (motosierra)", why: "Opción de mejor valor para árboles pequeños (hasta unos 30 cm). Stihl vende sobre todo por distribuidores oficiales.", source: { name: "Best Home Gear: motosierras para particulares", url: "https://www.besthomegear.com/best-chainsaw-for-homeowners/" }, q: "Stihl MS 170" },
  ],
  "kit-de-herramientas": [
    { name: "Fluke 117 (multímetro)", why: "Mejor multímetro en general: True RMS, detector de tensión sin contacto y 3 años de garantía.", source: { name: "Power Tools Insider: mejor multímetro 2026", url: "https://www.powertoolsinsider.com/best-multimeter-2026" }, q: "Fluke 117" },
    { name: "KAIWEETS HT118A (multímetro)", why: "Opción económica con True RMS para un uso ocasional en casa.", source: { name: "Power Tools Insider: mejor multímetro 2026", url: "https://www.powertoolsinsider.com/best-multimeter-2026" }, q: "KAIWEETS HT118A" },
  ],
};

export const amazonEsPicksFor = (slug: string) => AMAZON_ES_PICKS[slug] ?? [];

export const amazonEsSearchesFor = (slug: string) => AMAZON_ES_SEARCHES[slug] ?? [];

export function amazonEsUrl(q: string) {
  const url = new URL("https://www.amazon.es/s");
  url.searchParams.set("k", q);
  const tag = process.env.AMAZON_ASSOCIATE_TAG_ES;
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}
