/**
 * Amazon affiliate links by market (Spain, Germany, France, United States, Canada, United Kingdom, Ireland and Australia).
 *
 * These are amazon.es / amazon.com / amazon.ca / amazon.co.uk / amazon.ie / amazon.com.au searches, not specific product pages: no ASIN,
 * price, rating or availability is invented. When you pick a specific model with its
 * link, add it from the admin panel (field «Enlace de afiliado»).
 *
 * Tags: AMAZON_ASSOCIATE_TAG_ES («…-21»), AMAZON_ASSOCIATE_TAG_US («…-20») AMAZON_ASSOCIATE_TAG_UK («…-21»), AMAZON_ASSOCIATE_TAG_AU («…-22»), AMAZON_ASSOCIATE_TAG_IE, AMAZON_ASSOCIATE_TAG_CA («…-20»), AMAZON_ASSOCIATE_TAG_DE and AMAZON_ASSOCIATE_TAG_FR («…-21»).
 */
import type { Locale } from "./i18n/config";

import { EXTRA_PICKS, EXTRA_SEARCHES, SHARED_PICKS, US_ONLY_PICKS } from "./amazon-extra";
export type Market = "ES" | "US" | "CA" | "UK" | "AU" | "IE" | "DE" | "FR";
export const MARKETS: Record<Market, { host: string; tagEnv: string }> = {
  ES: { host: "www.amazon.es", tagEnv: "AMAZON_ASSOCIATE_TAG_ES" },
  US: { host: "www.amazon.com", tagEnv: "AMAZON_ASSOCIATE_TAG_US" },
  CA: { host: "www.amazon.ca", tagEnv: "AMAZON_ASSOCIATE_TAG_CA" },
  UK: { host: "www.amazon.co.uk", tagEnv: "AMAZON_ASSOCIATE_TAG_UK" },
  AU: { host: "www.amazon.com.au", tagEnv: "AMAZON_ASSOCIATE_TAG_AU" },
  IE: { host: "www.amazon.ie", tagEnv: "AMAZON_ASSOCIATE_TAG_IE" },
  DE: { host: "www.amazon.de", tagEnv: "AMAZON_ASSOCIATE_TAG_DE" },
  FR: { host: "www.amazon.fr", tagEnv: "AMAZON_ASSOCIATE_TAG_FR" },
};

/** Default market per site language: Spanish → Amazon.es; German → Amazon.de; French → Amazon.fr; English → Amazon.com. */
export const defaultMarket = (lang: Locale): Market => ({ es: "ES", de: "DE", fr: "FR", en: "US" } as const)[lang];

/** Query per market; with no query for a market, that store isn't offered. */
type Queries = Partial<Record<Market, string>>;

export type AmazonSearch = { es: string; en: string; de?: string; fr?: string; q: Queries };

export type ModelPick = {
  name: { es: string; en: string; de?: string; fr?: string };
  why: { es: string; en: string; de?: string; fr?: string };
  source: { name: string; url: string };
  q: Queries;
};

const all = (q: string): Queries => ({ ES: q, US: q, UK: q, AU: q });

export const AMAZON_SEARCHES: Record<string, AmazonSearch[]> = {
  "paneles-solares-monocristalinos": [{ es: "Paneles solares monocristalinos", en: "Monocrystalline solar panels", q: { ES: "panel solar monocristalino", US: "monocrystalline solar panel", UK: "monocrystalline solar panel", AU: "monocrystalline solar panel" } }],
  "inversor-hibrido": [{ es: "Inversores híbridos", en: "Hybrid inverters", q: { ES: "inversor híbrido solar", US: "hybrid solar inverter", UK: "hybrid solar inverter", AU: "hybrid solar inverter" } }],
  "baterias-litio-lfp": [{ es: "Baterías LiFePO4", en: "LiFePO4 batteries", q: { ES: "batería litio LiFePO4", US: "LiFePO4 battery", UK: "LiFePO4 leisure battery", AU: "LiFePO4 battery" } }],
  "regulador-de-carga-mppt": [{ es: "Reguladores MPPT", en: "MPPT charge controllers", q: { ES: "regulador de carga MPPT", US: "MPPT charge controller", UK: "MPPT solar charge controller", AU: "MPPT solar charge controller" } }],
  "generador-auxiliar": [{ es: "Generadores inverter", en: "Inverter generators", q: { ES: "generador inverter", US: "inverter generator", UK: "petrol inverter generator", AU: "petrol inverter generator" } }],
  "kit-recogida-agua-lluvia": [{ es: "Recogida de agua de lluvia", en: "Rainwater collection", q: { ES: "kit recogida agua de lluvia", US: "rainwater collection kit", UK: "water butt diverter kit", AU: "first flush diverter" } }],
  "deposito-de-agua": [{ es: "Depósitos de agua", en: "Water storage tanks", q: { ES: "depósito de agua", US: "water storage tank", UK: "water butt", AU: "rainwater tank" } }],
  "bomba-de-agua": [{ es: "Bombas de agua", en: "Water pumps", q: { ES: "bomba de agua", US: "well water pump", UK: "submersible water pump", AU: "submersible bore pump" } }],
  "sistema-filtracion-agua": [{ es: "Sistemas de filtración", en: "Water filtration", q: { ES: "sistema filtración agua", US: "water filtration system", UK: "gravity water filter", AU: "gravity water filter" } }],
  "semillas-de-huerto": [{ es: "Semillas de huerto", en: "Vegetable seeds", q: { ES: "semillas de huerto", US: "heirloom vegetable seeds", UK: "vegetable seeds", AU: "vegetable seeds" } }],
  "herramientas-de-huerto": [{ es: "Herramientas de huerto", en: "Garden tools", q: { ES: "herramientas de huerto", US: "garden hand tools", UK: "garden hand tools", AU: "garden hand tools" } }],
  "riego-por-goteo": [{ es: "Kits de riego por goteo", en: "Drip irrigation kits", q: { ES: "kit riego por goteo", US: "drip irrigation kit", UK: "drip irrigation kit", AU: "drip irrigation kit" } }],
  invernadero: [{ es: "Invernaderos", en: "Greenhouses", q: { ES: "invernadero de jardín", US: "greenhouse kit", UK: "greenhouse", AU: "greenhouse" } }],
  gallinero: [{ es: "Gallineros", en: "Chicken coops", q: { ES: "gallinero", US: "chicken coop", UK: "chicken coop", AU: "chicken coop" } }],
  "equipo-de-apicultura": [
    { es: "Colmenas", en: "Beehives", q: { ES: "colmena Langstroth", US: "Langstroth beehive", UK: "National beehive", AU: "Langstroth beehive" } },
    { es: "Trajes de apicultor", en: "Beekeeping suits", q: { ES: "traje de apicultor", US: "beekeeping suit", UK: "beekeeping suit", AU: "beekeeping suit" } },
    { es: "Ahumadores y palancas", en: "Smokers & hive tools", q: { ES: "ahumador apicultura", US: "bee smoker hive tool", UK: "bee smoker hive tool", AU: "bee smoker hive tool" } },
  ],
  "equipos-de-conservacion": [
    { es: "Deshidratadores", en: "Food dehydrators", q: { ES: "deshidratador de alimentos", US: "food dehydrator", UK: "food dehydrator", AU: "food dehydrator" } },
    { es: "Envasadoras al vacío", en: "Vacuum sealers", q: { ES: "envasadora al vacío", US: "vacuum sealer", UK: "vacuum sealer", AU: "vacuum sealer" } },
    { es: "Esterilizadores de conservas", en: "Canners", q: { ES: "esterilizador de conservas", US: "pressure canner", UK: "preserving pan", AU: "preserving kit" } },
  ],
  "aislamiento-termico": [{ es: "Aislamiento térmico", en: "Home insulation", q: { ES: "aislamiento térmico", US: "home insulation", UK: "loft insulation", AU: "ceiling insulation batts" } }],
  "climatizacion-eficiente": [
    { es: "Bombas de calor", en: "Heat pumps", q: { ES: "bomba de calor", US: "mini split heat pump", UK: "air source heat pump", AU: "reverse cycle air conditioner" } },
    { es: "Estufas de leña y pellets", en: "Wood & pellet stoves", q: { ES: "estufa de pellets", US: "pellet stove", UK: "wood burning stove", AU: "wood heater" } },
    { es: "Ventilación con recuperación de calor", en: "Heat recovery ventilation", q: { ES: "recuperador de calor ventilación", US: "heat recovery ventilator", UK: "heat recovery ventilation unit", AU: "heat recovery ventilation" } },
  ],
  "calefaccion-de-biomasa": [
    { es: "Estufas de leña", en: "Wood stoves", q: { ES: "estufa de leña", US: "wood stove", UK: "wood burning stove", AU: "wood heater" } },
    { es: "Estufas de pellets", en: "Pellet stoves", q: { ES: "estufa de pellets", US: "pellet stove", UK: "pellet stove", AU: "pellet heater" } },
    { es: "Medidores de humedad de leña", en: "Firewood moisture meters", q: { ES: "medidor humedad leña", US: "firewood moisture meter", UK: "log moisture meter", AU: "firewood moisture meter" } },
    { es: "Hachas y rajadores de leña", en: "Splitting axes & log splitters", q: { ES: "hacha para partir leña", US: "splitting axe", UK: "log splitting axe", AU: "splitting axe" } },
  ],
  "equipamiento-rural": [
    { es: "Motocultores", en: "Tillers", q: { ES: "motocultor", US: "garden tiller", UK: "garden tiller", AU: "garden tiller" } },
    { es: "Desbrozadoras", en: "String trimmers", q: { ES: "desbrozadora", US: "string trimmer", UK: "grass trimmer", AU: "line trimmer" } },
    { es: "Motosierras", en: "Chainsaws", q: { ES: "motosierra", US: "chainsaw", UK: "chainsaw", AU: "chainsaw" } },
  ],
  "kit-de-herramientas": [
    { es: "Taladros", en: "Cordless drills", q: { ES: "taladro percutor", US: "cordless drill", UK: "cordless drill", AU: "cordless drill" } },
    { es: "Multímetros", en: "Multimeters", q: { ES: "multímetro", US: "multimeter", UK: "digital multimeter", AU: "digital multimeter" } },
    { es: "Maletines de herramientas", en: "Tool kits", q: { ES: "maletín de herramientas", US: "home tool kit", UK: "household tool kit", AU: "tool kit" } },
  ],
};

/**
 * Recommended models, chosen from published tests and comparisons (each cites its source).
 * Some are sold only in one market (e.g. GRAF, Batlle in Spain; Presto in the US).
 * Review the list periodically: models and tests change.
 */
export const AMAZON_PICKS: Record<string, ModelPick[]> = {
  "paneles-solares-monocristalinos": [
    { name: { es: "LONGi (paneles monocristalinos)", en: "LONGi (monocrystalline panels)" }, why: { es: "Fabricante Tier 1 en 2026 con récord de eficiencia de módulo verificado por Fraunhofer ISE y garantías de producto largas.", en: "Tier 1 manufacturer in 2026 with a module efficiency record verified by Fraunhofer ISE and long product warranties." }, source: { name: "BayWa r.e.: Tier 1 2026", url: "https://solar-distribution.baywa-re.es/en/about-us/news/details/longi-jinko-trina-aiko-y-ja-solar-se-consolidan-como-fabricantes-de-modulos-tier-1-en-2026" }, q: { ES: "panel solar LONGi", US: "LONGi solar panel", UK: "LONGi solar panel", AU: "LONGi solar panel" } },
    { name: { es: "AIKO (paneles de alta eficiencia)", en: "AIKO (high-efficiency panels)" }, why: { es: "Fabricante Tier 1 que destaca por la eficiencia de sus células; garantía de producto de 25–30 años según comparativa.", en: "Tier 1 manufacturer known for cell efficiency; 25–30-year product warranty according to a comparison." }, source: { name: "iHeat: best solar panel brands", url: "https://iheat.co.uk/solar-help/best-solar-panel-brands" }, q: { ES: "panel solar AIKO", US: "AIKO solar panel", UK: "AIKO solar panel", AU: "AIKO solar panel" } },
  ],
  "inversor-hibrido": [
    { name: { es: "Deye SUN-5K (híbrido)", en: "Deye SUN-5K (hybrid)" }, why: { es: "Opción flexible y asequible para autoconsumo con batería: ecosistema abierto, compatible con la mayoría de baterías.", en: "Flexible, affordable choice for solar with batteries: open ecosystem, works with most batteries." }, source: { name: "FVComponentes: Deye vs Victron (2026)", url: "https://fvcomponentes.com/en/deye-vs-victron-technical-comparison/" }, q: { ES: "inversor híbrido Deye SUN-5K", UK: "Deye SUN-5K hybrid inverter", AU: "Deye SUN-5K hybrid inverter" } },
    { name: { es: "Victron MultiPlus-II", en: "Victron MultiPlus-II" }, why: { es: "Referencia para viviendas aisladas: integración más completa con baterías de litio y control muy fino; más caro.", en: "The reference for off-grid homes: deepest lithium battery integration and fine control; pricier." }, source: { name: "FVComponentes: Deye vs Victron (2026)", url: "https://fvcomponentes.com/en/deye-vs-victron-technical-comparison/" }, q: { ES: "Victron MultiPlus-II 48/5000", US: "Victron MultiPlus-II 120V", UK: "Victron MultiPlus-II 48/5000", AU: "Victron MultiPlus-II 48/5000" } },
  ],
  "baterias-litio-lfp": [
    { name: { es: "LiThink 280Ah LiFePO4", en: "LiThink 280Ah LiFePO4" }, why: { es: "En una prueba de 22 modelos entregó un 110 % de su capacidad declarada; elegida para alta capacidad en 12 V.", en: "Delivered 110% of its rated capacity in a 22-model test; picked for high-capacity 12 V setups." }, source: { name: "Charge-Test: 22 LiFePO4 batteries", url: "https://charge-test.com/best-lifepo4-batteries-2026-22-models-compared/" }, q: all("LiThink 280Ah LiFePO4") },
    { name: { es: "SOK 206Ah LiFePO4", en: "SOK 206Ah LiFePO4" }, why: { es: "Mejor opción general en una guía de baterías para instalaciones aisladas.", en: "Best overall pick in an off-grid battery guide." }, source: { name: "Off Grid Authority: best LiFePO4 2026", url: "https://offgridauthority.com/best-lifepo4-batteries-2026/" }, q: { US: "SOK 206Ah LiFePO4" } },
  ],
  "regulador-de-carga-mppt": [
    { name: { es: "Victron SmartSolar MPPT 100/30", en: "Victron SmartSolar MPPT 100/30" }, why: { es: "Primero en una prueba independiente de potencia, Bluetooth con app y 5 años de garantía.", en: "First in an independent power test, Bluetooth app and a 5-year warranty." }, source: { name: "Footprint Hero: Victron MPPT review", url: "https://footprinthero.com/victron-smartsolar-mppt-charge-controller-review" }, q: all("Victron SmartSolar MPPT 100/30") },
    { name: { es: "EPEver Tracer 4210AN", en: "EPEver Tracer 4210AN" }, why: { es: "Alternativa económica: más amperios por euro, con 2 años de garantía.", en: "Budget alternative: more amps per dollar, 2-year warranty." }, source: { name: "SolarSpecHub: Victron 100/30 vs EPEver 4210AN", url: "https://solarspechub.pages.dev/compare/victron-smartsolar-mppt-100-30-vs-epever-tracer-4210an" }, q: all("EPEver Tracer 4210AN") },
  ],
  "generador-auxiliar": [
    { name: { es: "Honda EU22i (generador inverter)", en: "Honda EU2200i (inverter generator)" }, why: { es: "Referencia en fiabilidad entre los inverter compactos: silencioso, unos 21 kg y motor de serie comercial.", en: "The reliability benchmark among compact inverters: quiet, about 47 lb, commercial-series engine." }, source: { name: "Bob Vila: best inverter generators", url: "https://www.bobvila.com/reviews/best-inverter-generators/" }, q: { ES: "Honda EU22i", US: "Honda EU2200i", UK: "Honda EU22i", AU: "Honda EU22i" } },
    { name: { es: "Anker SOLIX C1000 Gen 2 (estación portátil)", en: "Anker SOLIX C1000 Gen 2 (power station)" }, why: { es: "Alternativa sin combustible ni ruido para cortes y cargas pequeñas; mejor relación calidad-precio para la mayoría según pruebas.", en: "Fuel-free, silent option for outages and small loads; best value for most people in tests." }, source: { name: "OutdoorGearLab: best power stations", url: "https://www.outdoorgearlab.com/topics/camping-and-hiking/best-power-station" }, q: all("Anker SOLIX C1000 Gen 2") },
    { name: { es: "EcoFlow DELTA 3 Plus (estación portátil)", en: "EcoFlow DELTA 3 Plus (power station)" }, why: { es: "Otra de las más recomendadas en 2026; ampliable con baterías extra y carga solar.", en: "Another top 2026 pick; expandable with extra batteries and solar charging." }, source: { name: "Technobezz: best solar power stations 2026", url: "https://www.technobezz.com/best/best-solar-power-station-pa1" }, q: all("EcoFlow DELTA 3 Plus") },
    { name: { es: "Bluetti Elite 200 V2 (estación portátil)", en: "Bluetti Elite 200 V2 (power station)" }, why: { es: "Mejor estación portátil en general en las pruebas de Popular Science.", en: "Best overall portable power station in Popular Science's tests." }, source: { name: "Popular Science: best power stations", url: "https://www.popsci.com/gear/best-portable-power-stations/" }, q: { US: "Bluetti Elite 200 V2", UK: "Bluetti Elite 200 V2", AU: "Bluetti Elite 200 V2" } },
  ],
  "kit-recogida-agua-lluvia": [
    { name: { es: "GRAF filtro de bajante", en: "GRAF downpipe filter" }, why: { es: "Conecta el bajante al depósito filtrando hojas y suciedad; de un fabricante especializado en recuperación de lluvia.", en: "Connects the downpipe to the tank while filtering leaves and dirt; from a rainwater specialist." }, source: { name: "GRAF: filtro de bajante", url: "https://graf.info/es/depositos-exteriores/como-recuperar-agua-de-lluvia/recuperar-lluvia-con-el-filtro-de-bajante.html" }, q: { ES: "GRAF filtro bajante" } },
  ],
  "deposito-de-agua": [
    { name: { es: "GRAF Carat (depósito soterrado)", en: "GRAF Carat (underground tank)" }, why: { es: "De 2.700 a 56.000 L; el modelo clásico para enterrar y aprovechar la lluvia en casa y jardín.", en: "2,700 to 56,000 L; the classic underground tank for home and garden rainwater." }, source: { name: "GRAF: sistema casa y jardín", url: "https://www.graf.info/es/depositos-soterrados/como-recuperar-agua-de-lluvia/sistema-casa-y-jardin.html" }, q: { ES: "depósito GRAF Carat" } },
    { name: { es: "GRAF Platin (depósito plano)", en: "GRAF Platin (shallow tank)" }, why: { es: "De 1.500 a 50.000 L con poca profundidad de excavación; útil con suelos rocosos o nivel freático alto.", en: "1,500 to 50,000 L with a shallow dig; useful on rocky ground or a high water table." }, source: { name: "GRAF: catálogo", url: "https://www.graf.info/fileadmin/media/Catalogo-Recuperacion-agua-de-lluvia.pdf" }, q: { ES: "depósito GRAF Platin" } },
  ],
  "bomba-de-agua": [
    { name: { es: "Gardena 6000/5 inox", en: "Gardena 6000/5 inox" }, why: { es: "Bomba para pozo profundo: 6.000 l/h y 5 bar, cuerpo de acero inoxidable.", en: "Deep-well pump: 6,000 l/h and 5 bar, stainless steel body." }, source: { name: "Globerada (ficha técnica)", url: "https://www.globerada.com/precios/gardena-60005-inox-1492-20.html" }, q: { ES: "Gardena 6000/5 inox", UK: "Gardena 6000/5 inox deep well pump" } },
    { name: { es: "Grundfos SQ 3-55", en: "Grundfos SQ 3-55" }, why: { es: "Bomba de pozo de gama profesional: inoxidable, hasta 3.000 l/h y 56 m de altura de impulsión.", en: "Professional-grade well pump: stainless, up to 3,000 l/h and 56 m of head." }, source: { name: "Globerada (ficha técnica)", url: "https://www.globerada.com/precios/grundfos-sq-3-55.html" }, q: { ES: "Grundfos SQ 3-55" } },
  ],
  "sistema-filtracion-agua": [
    { name: { es: "Waterdrop King Tank (filtro por gravedad)", en: "Waterdrop King Tank (gravity filter)" }, why: { es: "Mejor filtro por gravedad en una prueba de 6 semanas con 7 modelos; no necesita electricidad.", en: "Best gravity filter in a 6-week test of 7 models; needs no electricity." }, source: { name: "Bob Vila: best gravity filters, tested", url: "https://www.bobvila.com/articles/best-gravity-water-filter" }, q: all("Waterdrop King Tank") },
  ],
  "semillas-de-huerto": [
    { name: { es: "Semillas Batlle (ecológicas)", en: "Semillas Batlle (organic)" }, why: { es: "Productor español desde 1802 con líneas de semilla ecológica y kits de huerto.", en: "Spanish seed producer since 1802 with organic lines and garden kits." }, source: { name: "Interempresas: Semillas Batlle", url: "https://www.interempresas.net/Jardineria/43706-El-huerto-en-casa-con-Semillas-Batlle.html" }, q: { ES: "semillas Batlle ecológicas" } },
  ],
  "herramientas-de-huerto": [
    { name: { es: "Fiskars Ergo (transplantador)", en: "Fiskars Ergo trowel" }, why: { es: "Mejor relación calidad-precio en las pruebas: fiable con raíces gruesas y suelo compactado.", en: "Best value in tests: reliable with thick roots and compacted soil." }, source: { name: "Bob Vila: best garden trowels", url: "https://www.bobvila.com/reviews/best-garden-trowels/" }, q: { ES: "Fiskars Ergo transplantador", US: "Fiskars Ergo trowel", UK: "Fiskars Ergo trowel", AU: "Fiskars Ergo trowel" } },
    { name: { es: "Felco F-2 (tijera de podar)", en: "Felco F-2 (pruning shears)" }, why: { es: "Elegida como mejor tijera de podar en general en las pruebas de Reviewed.", en: "Reviewed's best pruning shears overall." }, source: { name: "Reviewed: best pruning shears", url: "https://reviewed.com/home-outdoors/best-right-now/best-pruning-shears" }, q: { ES: "Felco 2 tijera de podar", US: "Felco F-2 pruning shears", UK: "Felco 2 secateurs", AU: "Felco 2 secateurs" } },
  ],
  "riego-por-goteo": [
    { name: { es: "Gardena Micro-Drip-System (set de inicio)", en: "Gardena Micro-Drip System (starter set)" }, why: { es: "Ampliable y compatible con programadores de riego de la misma marca; bien valorado en comparativas españolas.", en: "Expandable and works with the brand's water timers; well rated in Spanish comparisons." }, source: { name: "La Casa Sibarita: kits de riego por goteo", url: "https://lacasasibarita.es/jardin/kits-de-riego-por-goteo/gardena-micro-drip-system-m/" }, q: { ES: "Gardena Micro-Drip set inicio", UK: "Gardena Micro-Drip starter set", AU: "Gardena Micro-Drip starter set" } },
  ],
  gallinero: [
    { name: { es: "Omlet Eglu Cube", en: "Omlet Eglu Cube" }, why: { es: "Valorado por su resistencia y lo fácil que es de limpiar en varias pruebas; caro y con extras aparte.", en: "Praised for durability and easy cleaning in several tests; expensive, extras sold separately." }, source: { name: "Bob Vila: best chicken coops", url: "https://www.bobvila.com/articles/best-chicken-coop/" }, q: all("Omlet Eglu Cube") },
  ],
  "equipos-de-conservacion": [
    { name: { es: "Excalibur (deshidratador)", en: "Excalibur food dehydrator" }, why: { es: "Ganador claro en las pruebas de Cook's Illustrated; caro y sin ventana.", en: "Clear winner in Cook's Illustrated's tests; pricey, no window." }, source: { name: "Cook's Illustrated: food dehydrators", url: "https://cooksillustrated.com/equipment_reviews/1709-food-dehydrators" }, q: { ES: "deshidratador Excalibur", US: "Excalibur food dehydrator", UK: "Excalibur food dehydrator", AU: "Excalibur food dehydrator" } },
    { name: { es: "Tarros Weck", en: "Weck jars" }, why: { es: "Certificados para conservas al baño maría y a presión; vidrio de alta calidad y reutilizable.", en: "Approved for water-bath and pressure canning; high-quality reusable glass." }, source: { name: "Healthy Canning: Weck jars", url: "https://www.healthycanning.com/weck-jars/" }, q: { ES: "tarros Weck", US: "Weck jars", UK: "Weck jars", AU: "Weck jars" } },
    { name: { es: "Tarros Kilner (tapa de dos piezas)", en: "Kilner jars (two-piece lids)" }, why: { es: "Los tarros Kilner de tapa de dos piezas son aptos para todo tipo de conservas, incluida a presión; los de cierre de clip no se recomiendan para conservas de larga duración.", en: "Kilner's two-piece-lid jars are suitable for all canning, including pressure; the clip-top ones aren't recommended for shelf-stable preserves." }, source: { name: "Healthy Canning: Kilner jars", url: "https://www.healthycanning.com/kilner-jars" }, q: { UK: "Kilner preserve jars two piece lid", AU: "Kilner preserving jars" } },
    { name: { es: "Presto 16 qt (olla para conservas a presión)", en: "Presto 16-quart pressure canner" }, why: { es: "Elegida mejor olla para conservas a presión por varias guías.", en: "Named best overall pressure canner by several guides." }, source: { name: "Money: best pressure canners", url: "https://money.com/best-pressure-canner" }, q: { US: "Presto 16 quart pressure canner" } },
    { name: { es: "NESCO VS-12 (envasadora al vacío)", en: "NESCO VS-12 vacuum sealer" }, why: { es: "Envasadora favorita en las pruebas de Cook's Illustrated.", en: "Cook's Illustrated's favorite vacuum sealer." }, source: { name: "Cook's Illustrated: vacuum sealers", url: "https://cooksillustrated.com/equipment_reviews/1536-vacuum-sealers" }, q: { US: "NESCO VS-12 vacuum sealer" } },
  ],
  "calefaccion-de-biomasa": [
    { name: { es: "Fiskars X27 (hacha para partir leña)", en: "Fiskars X27 (splitting axe)" }, why: { es: "Mejor hacha en general en las pruebas de Bob Vila (19 hachas, 38 horas partiendo leña) y mejor relación calidad-precio en GearJunkie. Mango largo, pensado para personas altas.", en: "Best overall in Bob Vila's tests (19 axes, 38 hours splitting firewood) and best budget splitting axe at GearJunkie. Long handle, suits taller users." }, source: { name: "Bob Vila: best axes, tested", url: "https://www.bobvila.com/reviews/best-axe/" }, q: { ES: "Fiskars X27", US: "Fiskars X27 splitting axe", UK: "Fiskars X27 splitting axe", AU: "Fiskars X27 splitting axe" } },
    { name: { es: "General Tools MMD4E (medidor de humedad)", en: "General Tools MMD4E (moisture meter)" }, why: { es: "Medidor de púas, el más citado para leña: aviso sonoro y lecturas cercanas a medidores profesionales mucho más caros.", en: "Pin-type meter, the most cited for firewood: audible alerts and readings close to far pricier professional meters." }, source: { name: "Woodsmith: wood moisture meter", url: "https://www.woodsmith.com/review/wood-moisture-meter/" }, q: { US: "General Tools MMD4E", UK: "General Tools MMD4E moisture meter", AU: "General Tools MMD4E moisture meter" } },
  ],
  "equipamiento-rural": [
    { name: { es: "Husqvarna 440 (motosierra de gasolina)", en: "Husqvarna 440 (gas chainsaw)" }, why: { es: "Elegida como mejor motosierra de gasolina en las pruebas de Reviewed: tamaño adecuado para una casa con terreno, potente y fácil de arrancar.", en: "Reviewed's best gas chainsaw: homeowner-sized, powerful and easy to start." }, source: { name: "Reviewed: the best chainsaws", url: "https://www.reviewed.com/home-outdoors/best-right-now/the-best-chainsaws" }, q: all("Husqvarna 440 chainsaw") },
    { name: { es: "EGO Power+ (motosierra de batería)", en: "EGO Power+ CS1611 (cordless chainsaw)" }, why: { es: "Mejor motosierra de batería en las pruebas de Reviewed: sin gasolina ni mezcla, menos ruido y arranque inmediato. En Europa se vende con otra referencia (CS1610E).", en: "Reviewed's best battery chainsaw: no fuel mixing, quieter and starts instantly." }, source: { name: "Reviewed: the best chainsaws", url: "https://www.reviewed.com/home-outdoors/best-right-now/the-best-chainsaws" }, q: { ES: "EGO Power+ motosierra", US: "EGO Power+ CS1611", UK: "EGO Power+ chainsaw", AU: "EGO Power+ chainsaw" } },
  ],
  "kit-de-herramientas": [
    { name: { es: "Fluke 117 (multímetro)", en: "Fluke 117 (multimeter)" }, why: { es: "Mejor multímetro en general: True RMS, detector de tensión sin contacto y 3 años de garantía.", en: "Best multimeter overall: True RMS, non-contact voltage detection and a 3-year warranty." }, source: { name: "Power Tools Insider: best multimeter 2026", url: "https://www.powertoolsinsider.com/best-multimeter-2026" }, q: all("Fluke 117") },
    { name: { es: "KAIWEETS HT118A (multímetro)", en: "KAIWEETS HT118A (multimeter)" }, why: { es: "Opción económica con True RMS para un uso ocasional en casa.", en: "Budget True RMS option for occasional home use." }, source: { name: "Power Tools Insider: best multimeter 2026", url: "https://www.powertoolsinsider.com/best-multimeter-2026" }, q: all("KAIWEETS HT118A") },
  ],
};

/**
 * Germany and France (amazon.de, amazon.fr): same 230 V plugs as Spain, so they get the EU selection of
 * models; searches use the words people actually type there (Regentonne, Kaminofen, poêle à bois…).
 */
const DE_FR_SEARCHES: Record<string, [de: string, fr: string, DE: string, FR: string][]> = {
  "paneles-solares-monocristalinos": [["Monokristalline Solarmodule", "Panneaux solaires monocristallins", "monokristallines Solarmodul", "panneau solaire monocristallin"]],
  "inversor-hibrido": [["Hybrid-Wechselrichter", "Onduleurs hybrides", "Hybrid Wechselrichter", "onduleur hybride solaire"]],
  "baterias-litio-lfp": [["LiFePO4-Akkus", "Batteries LiFePO4", "LiFePO4 Akku", "batterie lithium LiFePO4"]],
  "regulador-de-carga-mppt": [["MPPT-Laderegler", "Régulateurs MPPT", "MPPT Laderegler", "régulateur de charge MPPT"]],
  "generador-auxiliar": [["Inverter-Stromerzeuger", "Groupes électrogènes inverter", "Inverter Stromerzeuger", "groupe électrogène inverter"]],
  "kit-recogida-agua-lluvia": [["Regenwassernutzung", "Récupération d’eau de pluie", "Regenwasser Fallrohrfilter", "collecteur eau de pluie gouttière"]],
  "deposito-de-agua": [["Regentonnen und Zisternen", "Cuves d’eau de pluie", "Regentonne", "cuve récupération eau de pluie"]],
  "bomba-de-agua": [["Brunnenpumpen", "Pompes de puits", "Tiefbrunnenpumpe", "pompe de puits immergée"]],
  "sistema-filtracion-agua": [["Wasserfilter", "Filtration de l’eau", "Schwerkraft Wasserfilter", "filtre à eau par gravité"]],
  "semillas-de-huerto": [["Gemüsesamen", "Graines potagères", "Gemüsesamen Bio", "graines potagères bio"]],
  "herramientas-de-huerto": [["Gartenwerkzeug", "Outils de jardin", "Gartenwerkzeug Set", "outils de jardinage"]],
  "riego-por-goteo": [["Tropfbewässerung", "Kits goutte-à-goutte", "Tropfbewässerung Set", "kit arrosage goutte à goutte"]],
  invernadero: [["Gewächshäuser", "Serres", "Gewächshaus", "serre de jardin"]],
  gallinero: [["Hühnerställe", "Poulaillers", "Hühnerstall", "poulailler"]],
  "equipo-de-apicultura": [
    ["Bienenbeuten", "Ruches", "Bienenbeute", "ruche Dadant"],
    ["Imkeranzüge", "Combinaisons d’apiculteur", "Imkeranzug", "combinaison apiculteur"],
    ["Smoker und Stockmeißel", "Enfumoirs et lève-cadres", "Imker Smoker Stockmeißel", "enfumoir apiculture lève-cadre"],
  ],
  "equipos-de-conservacion": [
    ["Dörrautomaten", "Déshydrateurs", "Dörrautomat", "déshydrateur alimentaire"],
    ["Vakuumierer", "Machines sous vide", "Vakuumierer", "machine sous vide"],
    ["Einkochautomaten", "Stérilisateurs de bocaux", "Einkochautomat", "stérilisateur bocaux"],
  ],
  "aislamiento-termico": [["Wärmedämmung", "Isolation thermique", "Mineralwolle Dämmung", "laine minérale isolation"]],
  "climatizacion-eficiente": [
    ["Wärmepumpen", "Pompes à chaleur", "Split Klimaanlage Wärmepumpe", "climatisation réversible"],
    ["Kamin- und Pelletöfen", "Poêles à bois et à granulés", "Kaminofen", "poêle à bois"],
    ["Lüftung mit Wärmerückgewinnung", "VMC double flux", "dezentrale Lüftung Wärmerückgewinnung", "VMC double flux"],
  ],
  "calefaccion-de-biomasa": [
    ["Kaminöfen", "Poêles à bois", "Kaminofen", "poêle à bois"],
    ["Pelletöfen", "Poêles à granulés", "Pelletofen", "poêle à granulés"],
    ["Holzfeuchtemessgeräte", "Humidimètres pour bois", "Holzfeuchtemessgerät", "humidimètre bois de chauffage"],
    ["Spaltäxte", "Haches à fendre", "Spaltaxt", "hache à fendre"],
  ],
  "equipamiento-rural": [
    ["Motorhacken", "Motobineuses", "Motorhacke", "motobineuse"],
    ["Motorsensen", "Débroussailleuses", "Motorsense", "débroussailleuse"],
    ["Kettensägen", "Tronçonneuses", "Kettensäge", "tronçonneuse"],
  ],
  "kit-de-herramientas": [
    ["Akku-Bohrschrauber", "Perceuses sans fil", "Akku Schlagbohrschrauber", "perceuse visseuse sans fil"],
    ["Multimeter", "Multimètres", "Multimeter", "multimètre"],
    ["Werkzeugkoffer", "Mallettes à outils", "Werkzeugkoffer", "mallette à outils"],
  ],
};
for (const [slug, rows] of Object.entries(DE_FR_SEARCHES)) {
  rows.forEach(([de, fr, DE, FR], i) => {
    const s = AMAZON_SEARCHES[slug]?.[i];
    if (s) Object.assign(s, { de, fr }), Object.assign(s.q, { DE, FR });
  });
}

type T2 = [name: string, why: string];
/** EU picks shown in Germany and France: [query DE, query FR, German text, French text]. */
const DE_FR_PICKS: Record<string, ([DE: string, FR: string, de: T2, fr: T2] | null)[]> = {
  "paneles-solares-monocristalinos": [
    ["LONGi Solarmodul", "panneau solaire LONGi", ["LONGi (monokristalline Module)", "Tier-1-Hersteller 2026 mit einem von Fraunhofer ISE bestätigten Rekord beim Modulwirkungsgrad und langen Produktgarantien."], ["LONGi (panneaux monocristallins)", "Fabricant Tier 1 en 2026, avec un record de rendement de module vérifié par le Fraunhofer ISE et de longues garanties produit."]],
    ["AIKO Solarmodul", "panneau solaire AIKO", ["AIKO (Hochleistungsmodule)", "Tier-1-Hersteller, bekannt für den Wirkungsgrad seiner Zellen; laut einem Vergleich 25–30 Jahre Produktgarantie."], ["AIKO (panneaux haut rendement)", "Fabricant Tier 1 reconnu pour le rendement de ses cellules ; garantie produit de 25 à 30 ans selon un comparatif."]],
  ],
  "inversor-hibrido": [
    ["Deye SUN-5K Hybrid Wechselrichter", "onduleur hybride Deye SUN-5K", ["Deye SUN-5K (Hybrid)", "Flexible, günstige Wahl für Solar mit Speicher: offenes System, funktioniert mit den meisten Akkus."], ["Deye SUN-5K (hybride)", "Choix souple et abordable pour le solaire avec batteries : écosystème ouvert, compatible avec la plupart des batteries."]],
    ["Victron MultiPlus-II 48/5000", "Victron MultiPlus-II 48/5000", ["Victron MultiPlus-II", "Die Referenz für netzunabhängige Häuser: tiefste Integration mit Lithium-Akkus und sehr feine Steuerung; teurer."], ["Victron MultiPlus-II", "La référence pour les maisons autonomes : intégration la plus poussée avec les batteries lithium et pilotage très fin ; plus cher."]],
  ],
  "baterias-litio-lfp": [
    ["LiThink 280Ah LiFePO4", "LiThink 280Ah LiFePO4", ["LiThink 280Ah LiFePO4", "Lieferte in einem Test mit 22 Modellen 110 % der angegebenen Kapazität; gewählt für 12-V-Anlagen mit großer Kapazität."], ["LiThink 280Ah LiFePO4", "A fourni 110 % de sa capacité annoncée lors d’un test de 22 modèles ; retenue pour les installations 12 V de grande capacité."]],
    null,
  ],
  "regulador-de-carga-mppt": [
    ["Victron SmartSolar MPPT 100/30", "Victron SmartSolar MPPT 100/30", ["Victron SmartSolar MPPT 100/30", "Erster in einem unabhängigen Leistungstest, Bluetooth mit App und 5 Jahre Garantie."], ["Victron SmartSolar MPPT 100/30", "Premier d’un test de puissance indépendant, Bluetooth avec appli et 5 ans de garantie."]],
    ["EPEver Tracer 4210AN", "EPEver Tracer 4210AN", ["EPEver Tracer 4210AN", "Günstige Alternative: mehr Ampere pro Euro, 2 Jahre Garantie."], ["EPEver Tracer 4210AN", "Alternative économique : plus d’ampères par euro, 2 ans de garantie."]],
  ],
  "generador-auxiliar": [
    ["Honda EU22i", "Honda EU22i", ["Honda EU22i (Inverter-Stromerzeuger)", "Der Maßstab für Zuverlässigkeit bei kompakten Invertern: leise, rund 21 kg, Motor aus der Profi-Serie."], ["Honda EU22i (groupe inverter)", "La référence de fiabilité parmi les inverters compacts : silencieux, environ 21 kg, moteur de série professionnelle."]],
    ["Anker SOLIX C1000 Gen 2", "Anker SOLIX C1000 Gen 2", ["Anker SOLIX C1000 Gen 2 (Powerstation)", "Ohne Kraftstoff und geräuschlos für Stromausfälle und kleine Verbraucher; in Tests das beste Preis-Leistungs-Verhältnis für die meisten."], ["Anker SOLIX C1000 Gen 2 (station portable)", "Sans carburant ni bruit, pour les coupures et les petites charges ; meilleur rapport qualité-prix pour la plupart selon les tests."]],
    ["EcoFlow DELTA 3 Plus", "EcoFlow DELTA 3 Plus", ["EcoFlow DELTA 3 Plus (Powerstation)", "Eine weitere Top-Empfehlung 2026; erweiterbar mit Zusatzakkus und Solarladung."], ["EcoFlow DELTA 3 Plus (station portable)", "Autre modèle très recommandé en 2026 ; extensible avec des batteries supplémentaires et recharge solaire."]],
    ["Bluetti Elite 200 V2", "Bluetti Elite 200 V2", ["Bluetti Elite 200 V2 (Powerstation)", "Beste Powerstation insgesamt in den Tests von Popular Science."], ["Bluetti Elite 200 V2 (station portable)", "Meilleure station portable au global dans les tests de Popular Science."]],
  ],
  "kit-recogida-agua-lluvia": [
    ["GRAF Fallrohrfilter", "GRAF filtre collecteur", ["GRAF Fallrohrfilter", "Verbindet das Fallrohr mit dem Tank und filtert Laub und Schmutz; von einem Spezialisten für Regenwassernutzung."], ["Filtre collecteur GRAF", "Relie la descente de gouttière à la cuve en filtrant feuilles et saletés ; d’un spécialiste de la récupération d’eau de pluie."]],
  ],
  "deposito-de-agua": [
    ["GRAF Carat Zisterne", "cuve GRAF Carat", ["GRAF Carat (Erdtank)", "2.700 bis 56.000 l; der Klassiker zum Eingraben, für Regenwasser in Haus und Garten."], ["GRAF Carat (cuve enterrée)", "De 2 700 à 56 000 L ; la cuve enterrée classique pour l’eau de pluie de la maison et du jardin."]],
    ["GRAF Platin Flachtank", "cuve GRAF Platin", ["GRAF Platin (Flachtank)", "1.500 bis 50.000 l bei geringer Einbautiefe; nützlich bei felsigem Boden oder hohem Grundwasser."], ["GRAF Platin (cuve plate)", "De 1 500 à 50 000 L avec une faible profondeur de fouille ; utile en sol rocheux ou avec une nappe haute."]],
  ],
  "bomba-de-agua": [
    ["Gardena 6000/5 inox Tiefbrunnenpumpe", "Gardena 6000/5 inox pompe de puits", ["Gardena 6000/5 inox", "Tiefbrunnenpumpe: 6.000 l/h und 5 bar, Gehäuse aus Edelstahl."], ["Gardena 6000/5 inox", "Pompe pour puits profond : 6 000 l/h et 5 bar, corps en inox."]],
    ["Grundfos SQ 3-55", "Grundfos SQ 3-55", ["Grundfos SQ 3-55", "Brunnenpumpe in Profiqualität: Edelstahl, bis 3.000 l/h und 56 m Förderhöhe."], ["Grundfos SQ 3-55", "Pompe de puits de gamme professionnelle : inox, jusqu’à 3 000 l/h et 56 m de hauteur manométrique."]],
  ],
  "sistema-filtracion-agua": [
    ["Waterdrop King Tank", "Waterdrop King Tank", ["Waterdrop King Tank (Schwerkraftfilter)", "Bester Schwerkraftfilter in einem 6-wöchigen Test mit 7 Modellen; braucht keinen Strom."], ["Waterdrop King Tank (filtre par gravité)", "Meilleur filtre par gravité lors d’un test de 6 semaines sur 7 modèles ; sans électricité."]],
  ],
  "semillas-de-huerto": [null],
  "herramientas-de-huerto": [
    ["Fiskars Ergo Pflanzkelle", "Fiskars Ergo transplantoir", ["Fiskars Ergo (Pflanzkelle)", "Bestes Preis-Leistungs-Verhältnis in Tests: zuverlässig bei dicken Wurzeln und verdichtetem Boden."], ["Fiskars Ergo (transplantoir)", "Meilleur rapport qualité-prix dans les tests : fiable avec les grosses racines et les sols tassés."]],
    ["Felco 2 Gartenschere", "Felco 2 sécateur", ["Felco 2 (Gartenschere)", "Beste Gartenschere insgesamt in den Tests von Reviewed."], ["Felco 2 (sécateur)", "Meilleur sécateur au global dans les tests de Reviewed."]],
  ],
  "riego-por-goteo": [
    ["Gardena Micro-Drip Start-Set", "Gardena Micro-Drip kit de démarrage", ["Gardena Micro-Drip-System (Start-Set)", "Erweiterbar und kompatibel mit den Bewässerungscomputern der Marke; gut bewertet in Vergleichen."], ["Gardena Micro-Drip-System (kit de démarrage)", "Extensible et compatible avec les programmateurs d’arrosage de la marque ; bien noté dans les comparatifs."]],
  ],
  gallinero: [
    ["Omlet Eglu Cube", "Omlet Eglu Cube", ["Omlet Eglu Cube", "In mehreren Tests für Robustheit und leichte Reinigung gelobt; teuer, Zubehör kostet extra."], ["Omlet Eglu Cube", "Salué pour sa solidité et son nettoyage facile dans plusieurs tests ; cher, accessoires en supplément."]],
  ],
  "equipos-de-conservacion": [
    ["Excalibur Dörrautomat", "déshydrateur Excalibur", ["Excalibur (Dörrautomat)", "Klarer Sieger in den Tests von Cook's Illustrated; teuer, ohne Sichtfenster."], ["Excalibur (déshydrateur)", "Vainqueur net des tests de Cook's Illustrated ; cher, sans fenêtre."]],
    ["Weck Einmachgläser", "bocaux Weck", ["Weck-Gläser", "Geeignet zum Einkochen im Wasserbad und unter Druck; hochwertiges, wiederverwendbares Glas."], ["Bocaux Weck", "Adaptés aux conserves au bain-marie et sous pression ; verre de grande qualité et réutilisable."]],
    null, null, null,
  ],
  "calefaccion-de-biomasa": [
    ["Fiskars X27 Spaltaxt", "Fiskars X27 hache à fendre", ["Fiskars X27 (Spaltaxt)", "Beste Axt insgesamt in den Tests von Bob Vila (19 Äxte, 38 Stunden Holzspalten) und beste günstige Spaltaxt bei GearJunkie. Langer Stiel, passt zu großen Personen."], ["Fiskars X27 (hache à fendre)", "Meilleure hache au global dans les tests de Bob Vila (19 haches, 38 heures de fendage) et meilleure hache à fendre économique chez GearJunkie. Long manche, adapté aux grandes personnes."]],
    null,
  ],
  "equipamiento-rural": [
    ["Husqvarna 440 Kettensäge", "Husqvarna 440 tronçonneuse", ["Husqvarna 440 (Benzin-Kettensäge)", "Beste Benzin-Kettensäge in den Tests von Reviewed: passende Größe für ein Haus mit Grundstück, kräftig und leicht zu starten."], ["Husqvarna 440 (tronçonneuse thermique)", "Meilleure tronçonneuse thermique dans les tests de Reviewed : taille adaptée à une maison avec terrain, puissante et facile à démarrer."]],
    ["EGO Power+ CS1610E", "EGO Power+ CS1610E", ["EGO Power+ CS1610E (Akku-Kettensäge)", "Beste Akku-Kettensäge in den Tests von Reviewed (in den USA als CS1611): kein Benzingemisch, leiser und sofort startklar."], ["EGO Power+ CS1610E (tronçonneuse sans fil)", "Meilleure tronçonneuse sur batterie dans les tests de Reviewed (CS1611 aux États-Unis) : pas de mélange, moins de bruit, démarrage immédiat."]],
  ],
  "kit-de-herramientas": [
    ["Fluke 117", "Fluke 117", ["Fluke 117 (Multimeter)", "Bestes Multimeter insgesamt: True RMS, berührungslose Spannungsprüfung und 3 Jahre Garantie."], ["Fluke 117 (multimètre)", "Meilleur multimètre au global : True RMS, détection de tension sans contact et 3 ans de garantie."]],
    ["KAIWEETS HT118A", "KAIWEETS HT118A", ["KAIWEETS HT118A (Multimeter)", "Günstige True-RMS-Option für gelegentliche Nutzung zu Hause."], ["KAIWEETS HT118A (multimètre)", "Option True RMS économique pour un usage occasionnel à la maison."]],
  ],
};
for (const [slug, rows] of Object.entries(DE_FR_PICKS)) {
  rows.forEach((row, i) => {
    const m = AMAZON_PICKS[slug]?.[i];
    if (!m || !row) return;
    const [DE, FR, [deName, deWhy], [frName, frWhy]] = row;
    Object.assign(m.q, { DE, FR });
    Object.assign(m.name, { de: deName, fr: frName });
    Object.assign(m.why, { de: deWhy, fr: frWhy });
  });
}

/** Models that make particular sense in France. */
(AMAZON_PICKS["equipos-de-conservacion"] ??= []).push({
  name: { es: "Tarros Le Parfait (con junta)", en: "Le Parfait jars (rubber seal)", fr: "Bocaux Le Parfait (à joint)", de: "Le Parfait Gläser (mit Dichtring)" },
  why: {
    es: "El tarro de cierre con junta y estribo clásico en Francia para conservas esterilizadas. La junta de goma se cambia en cada esterilización, que debe llegar al menos a 100 °C.",
    en: "France's classic clamp-and-seal jar for sterilised preserves. Fit a new rubber seal every time, and sterilise at 100 °C or more.",
    fr: "Le bocal à joint et étrier de référence en France pour les conserves stérilisées. Le joint en caoutchouc se change à chaque utilisation, et la stérilisation doit atteindre au moins 100 °C.",
    de: "Das klassische französische Bügelglas für sterilisierte Konserven. Der Gummiring wird bei jedem Einkochen erneuert, und es muss mindestens 100 °C erreicht werden.",
  },
  source: { name: "Generali : stériliser des bocaux en verre", url: "https://www.generali.fr/actu/steriliser-bocaux-en-verre/" },
  q: { FR: "bocaux Le Parfait Super" },
});

/** Extended catalogue: searches, sourced models and existing models that fit the new products. */
Object.assign(AMAZON_SEARCHES, EXTRA_SEARCHES);
for (const [slug, picks] of Object.entries(EXTRA_PICKS)) (AMAZON_PICKS[slug] ??= []).push(...picks);
for (const [slug, from, needle] of SHARED_PICKS) {
  const m = AMAZON_PICKS[from]?.find((x) => x.name.en.includes(needle));
  if (m) (AMAZON_PICKS[slug] ??= []).push(m);
}

/**
 * Ireland: same plugs, voltage and everyday English as the UK, so it uses the UK search terms
 * and the UK selection of models (amazon.ie's catalogue is smaller: the search shows what's there).
 */
for (const list of [...Object.values(AMAZON_SEARCHES), ...Object.values(AMAZON_PICKS)]) {
  for (const entry of list) if (entry.q.UK && !entry.q.IE) entry.q.IE = entry.q.UK;
}

/** Irish wording where it differs from British English (attic, multi-fuel stove, polytunnel). */
AMAZON_SEARCHES.invernadero[0].q.IE = "polytunnel";
AMAZON_SEARCHES["aislamiento-termico"][0].q.IE = "attic insulation roll";
AMAZON_SEARCHES["climatizacion-eficiente"][1].q.IE = "multi fuel stove";
AMAZON_SEARCHES["calefaccion-de-biomasa"][0].q.IE = "multi fuel stove";

/** Models that make particular sense in Ireland (Irish brands and the Irish climate). */
const IRELAND_PICKS: Record<string, ModelPick[]> = {
  "climatizacion-eficiente": [
    { name: { es: "Waterford Stanley (estufa multicombustible)", en: "Waterford Stanley (multi-fuel stove)" }, why: { es: "Estufas fabricadas en Irlanda; muchos modelos cumplen Ecodesign 2022. Pide que un instalador revise chimenea y ventilación antes de comprar.", en: "Stoves made in Ireland; many models are Ecodesign 2022 compliant. Have an installer check the chimney and ventilation before buying." }, source: { name: "Passive House Plus: Waterford Stanley", url: "https://passivehouseplus.ie/waterford-stanley" }, q: { IE: "Waterford Stanley stove" } },
    { name: { es: "Dimplex (calefacción eléctrica)", en: "Dimplex (electric heating)" }, why: { es: "Marca del grupo irlandés Glen Dimplex, con una gama de bombas de calor diseñada para la normativa irlandesa; en Amazon encontrarás sobre todo sus radiadores eléctricos.", en: "Brand of the Irish Glen Dimplex group, with a heat pump range designed for Irish building regulations; on Amazon you'll mostly find its electric heaters." }, source: { name: "Engineers Ireland: Dimplex A-Class", url: "https://www.engineersireland.ie/Engineers-Journal/More/Energy/the-innovative-air-source-heat-pump" }, q: { IE: "Dimplex heater" } },
  ],
  invernadero: [
    { name: { es: "Túnel de cultivo (polytunnel) de estructura galvanizada", en: "Galvanised-frame polytunnel" }, why: { es: "Con el viento y la lluvia irlandeses se recomienda un túnel de estructura galvanizada resistente, bien anclado y ventilado.", en: "With Irish wind and rain, a sturdy galvanised frame that is well anchored and ventilated is recommended." }, source: { name: "Irish Times: is a polytunnel too much work?", url: "https://www.irishtimes.com/life-style/gardening/2023/08/19/your-gardening-questions-answered-is-a-polytunnel-too-much-work/" }, q: { IE: "polytunnel galvanised frame heavy duty" } },
  ],
};
for (const [slug, picks] of Object.entries(IRELAND_PICKS)) (AMAZON_PICKS[slug] ??= []).push(...picks);

/**
 * Canada: same 120 V plugs and North American products as the US, so it uses the US search terms
 * and the US selection of models (amazon.ca's catalogue differs: the search shows what's there).
 */
for (const list of [...Object.values(AMAZON_SEARCHES), ...Object.values(AMAZON_PICKS)]) {
  for (const entry of list) if (entry.q.US && !entry.q.CA) entry.q.CA = entry.q.US;
}

/** Canadian wording and climate: rain barrels, mineral wool batts, wood stoves for long winters. */
AMAZON_SEARCHES["kit-recogida-agua-lluvia"][0].q.CA = "rain barrel diverter kit";
AMAZON_SEARCHES["deposito-de-agua"][0].q.CA = "rain barrel";
AMAZON_SEARCHES["aislamiento-termico"][0].q.CA = "mineral wool insulation batts";
AMAZON_SEARCHES["climatizacion-eficiente"][0].q.CA = "cold climate mini split heat pump";
AMAZON_SEARCHES["climatizacion-eficiente"][1].q.CA = "wood stove";
AMAZON_SEARCHES["equipo-de-apicultura"][0].q.CA = "Langstroth beehive";

/** Models that make particular sense in Canada (Canadian brands and very cold winters). */
const CANADA_PICKS: Record<string, ModelPick[]> = {
  "climatizacion-eficiente": [
    { name: { es: "Drolet (estufa de leña)", en: "Drolet (wood stove)" }, why: { es: "Estufas de leña fabricadas en Quebec por SBI, el mayor fabricante de estufas de Canadá, con modelos certificados por la EPA pensados para inviernos fríos. Elige el tamaño según la superficie y el aislamiento de tu casa.", en: "Wood stoves made in Quebec by SBI, Canada's largest stove maker, with EPA-certified models built for cold winters. Size it to your home's floor area and insulation." }, source: { name: "HVACDirect: Drolet buying guide", url: "https://hvacdirect.com/info/drolet-wood-stoves--inserts-a-brand-buying-guide.html" }, q: { CA: "Drolet wood stove" } },
    { name: { es: "MRCOOL DIY Hyper Heat (bomba de calor para clima frío)", en: "MRCOOL DIY Hyper Heat (cold-climate heat pump)" }, why: { es: "La única gama de instalación propia (DIY) de MRCOOL con certificación ENERGY STAR para clima frío, anunciada para calentar hasta unos −30 °C. Por debajo de −25 °C conviene una calefacción de apoyo.", en: "The only MRCOOL DIY line that is ENERGY STAR Cold Climate certified, rated to heat down to about −22 °F (−30 °C). Keep a backup heat source for the coldest snaps." }, source: { name: "AC Direct: MRCOOL DIY cold-weather performance", url: "https://acdirect.com/blogs/learn/mrcool-diy-cold-weather-performance" }, q: { CA: "MRCOOL DIY Hyper Heat" } },
  ],
};
for (const [slug, picks] of Object.entries(CANADA_PICKS)) (AMAZON_PICKS[slug] ??= []).push(...picks);
for (const slug of US_ONLY_PICKS) for (const m of AMAZON_PICKS[slug] ?? []) delete m.q.CA;

export const searchesFor = (slug: string, market: Market) =>
  (AMAZON_SEARCHES[slug] ?? []).map((s, i) => ({ ...s, i })).filter((s) => s.q[market]);
export const picksFor = (slug: string, market: Market) =>
  (AMAZON_PICKS[slug] ?? []).map((m, i) => ({ ...m, i })).filter((m) => m.q[market]);

export function amazonUrl(market: Market, q: string) {
  const { host, tagEnv } = MARKETS[market];
  const url = new URL(`https://${host}/s`);
  url.searchParams.set("k", q);
  const tag = process.env[tagEnv];
  if (tag) url.searchParams.set("tag", tag);
  return url.toString();
}

/** Cookie where the visitor's chosen shopping country is kept (country selector in the header). */
export const MARKET_COOKIE = "selfree_market";
export const MARKET_LIST: Market[] = ["US", "ES", "DE", "FR", "CA", "UK", "IE", "AU"];
export const isMarket = (x: unknown): x is Market => typeof x === "string" && (MARKET_LIST as string[]).includes(x);

/** Markets with an Associates tag configured: the ones you're an affiliate of. */
export const enabledMarkets = (): Market[] => MARKET_LIST.filter((m) => !!process.env[MARKETS[m].tagEnv]);

/**
 * Store to send the shopper to. Order: country chosen in the selector (cookie) → country from
 * geolocation header (if a CDN such as Cloudflare provides it) → region in the browser language
 * (es-ES, en-US, en-CA, fr-CA, en-GB, en-AU, en-IE…) → site language. Only markets with a tag configured are used;
 * with no tag configured at all (local development) every market is allowed.
 */
const COUNTRY_TO_MARKET: Record<string, Market> = { ES: "ES", US: "US", CA: "CA", GB: "UK", UK: "UK", AU: "AU", IE: "IE", DE: "DE", AT: "DE", FR: "FR", BE: "FR", LU: "FR" };

export function marketFor(headers: Headers, lang: Locale): Market {
  const enabled = enabledMarkets();
  const allowed = (m: Market | undefined): m is Market => !!m && (enabled.length === 0 || enabled.includes(m));
  const chosen = /(?:^|;\s*)selfree_market=([A-Z]{2})/.exec(headers.get("cookie") ?? "")?.[1];
  if (isMarket(chosen) && allowed(chosen)) return chosen;
  const geo = (headers.get("cf-ipcountry") ?? headers.get("x-vercel-ip-country") ?? "").toUpperCase();
  let detected: Market | undefined = COUNTRY_TO_MARKET[geo];
  if (!detected && !geo) {
    const first = (headers.get("accept-language") ?? "").split(",")[0]?.trim().split(";")[0] ?? "";
    detected = COUNTRY_TO_MARKET[first.split("-")[1]?.toUpperCase() ?? ""];
  }
  if (allowed(detected)) return detected;
  const fallback = defaultMarket(lang);
  return allowed(fallback) ? fallback : enabled[0];
}
