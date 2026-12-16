/**
 * Precios por país para las calculadoras, cada uno con su fuente y fecha.
 * «verified»: cifra publicada por un organismo oficial (estadística o regulador).
 * «estimate»: cifra de una fuente secundaria (comparadores, tiendas, prensa) o un rango de presupuestos.
 * Si un país no tiene dato fiable se deja sin valor: la calculadora pide entonces el precio al usuario.
 * El precio de la luz no está aquí: se lee de la ficha del país en la base de datos (Eurostat, EIA, Ofgem…).
 */
import type { ToolCountry } from "./places";

export type Price = {
  value: number;
  /** Rango de presupuestos cuando la fuente da un rango (el valor es el punto medio). */
  low?: number;
  high?: number;
  status: "verified" | "estimate";
  source: string;
  url: string;
  date: string;
};

export type CountryPrices = {
  currency: "EUR" | "USD" | "GBP" | "CAD" | "AUD";
  /** Instalación solar sobre tejado, llave en mano, por kWp. */
  pvPerKwp?: Price;
  /** Batería de litio instalada, por kWh de capacidad. */
  batteryPerKwh?: Price;
  /** Docena de huevos en tienda. */
  eggsDozen?: Price;
  /** Pienso de ponedoras, por kg. */
  feedKg?: Price;
  /** Agua de red (suministro + saneamiento) por m³. */
  waterM3?: Price;
};

const mid = (low: number, high: number) => Math.round(((low + high) / 2) * 100) / 100;

export const TOOL_PRICES: Record<ToolCountry, CountryPrices> = {
  ES: {
    currency: "EUR",
    pvPerKwp: { value: mid(1000, 1400), low: 1000, high: 1400, status: "estimate", source: "Rango de presupuestos 2026 de instaladores y comparadores (APPA Renovables cita 6.682 € de media para 5,5 kW)", url: "https://solarplus.es/blog/presupuesto-placas-solares-2026", date: "2026" },
    batteryPerKwh: { value: mid(450, 1000), low: 450, high: 1000, status: "estimate", source: "Rango de presupuestos 2026 de instaladores en España", url: "https://www.cambioenergetico.com/blog/precio-placas-solares/", date: "2026" },
    eggsDozen: { value: 3.03, status: "estimate", source: "Estudio de consumo citado por El Folio: docena M de gallinas en suelo, marzo 2026 (camperas: 3,77 €)", url: "https://elfolio.es/precio-de-los-huevos-en-espana/", date: "2026-03" },
    feedKg: { value: 0.4, status: "verified", source: "Eurostat apri_ap_ina: pienso completo para ponedoras en sacos, precio pagado por el agricultor, 2024 (en tienda suele costar más)", url: "https://ec.europa.eu/eurostat/databrowser/view/apri_ap_ina/default/table", date: "2024" },
    waterM3: { value: 2.02, status: "verified", source: "INE, Estadística sobre el Suministro y Saneamiento del Agua 2024: coste medio del abastecimiento y el saneamiento (sin IVA)", url: "https://www.ine.es/dyngs/Prensa/ESSA2024.htm", date: "2024" },
  },
  DE: {
    currency: "EUR",
    pvPerKwp: { value: mid(1200, 1800), low: 1200, high: 1800, status: "estimate", source: "Rango de presupuestos 2026; la Verbraucherzentrale cita una mediana de 1.410 €/kWp para 9–10 kWp", url: "https://42watt.de/magazin/photovoltaik-im-einfamilienhaus", date: "2026" },
    batteryPerKwh: { value: mid(400, 700), low: 400, high: 700, status: "estimate", source: "Rango de precios instalados 2026 (Verbraucherzentrale vía 42watt y clever-bauen)", url: "https://clever-bauen.de/ratgeber/photovoltaik-speicher-kosten/", date: "2026" },
    eggsDozen: { value: 3.59, status: "estimate", source: "Precio de supermercado, noviembre 2026: 10 huevos camperos a 2,99 € (Aldi), pasado a docena", url: "https://www.markendetektive.de/2026/11/17/eierpreise-plaetzchen-backen-kosten/", date: "2026-11" },
    feedKg: { value: 0.8, status: "estimate", source: "Precio en tiendas online de sacos de 25 kg de pienso para ponedoras (19–23 €), 2026", url: "https://www.testbericht.de/produkte/deuka", date: "2026" },
    waterM3: { value: 4.77, status: "verified", source: "Destatis, 1 de enero de 2025: agua potable 2,06 €/m³ + aguas residuales 2,71 €/m³ (sin cuotas fijas)", url: "https://www.destatis.de/DE/Themen/Gesellschaft-Umwelt/Umwelt/Wasserwirtschaft/_inhalt.html", date: "2025-01" },
  },
  FR: {
    currency: "EUR",
    pvPerKwp: { value: mid(1500, 2200), low: 1500, high: 2200, status: "estimate", source: "Rango de presupuestos 2026 con instalación e IVA (comparadores e instaladores franceses)", url: "https://www.greenter.fr/blog/cout-installation-panneaux-solaires", date: "2026" },
    batteryPerKwh: { value: mid(700, 1300), low: 700, high: 1300, status: "estimate", source: "Rango 2026 para baterías de litio instaladas", url: "https://www.les-energies-renouvelables.eu/conseils/autoconsommation/batterie-stockage-electricite-panneau-solaire-photovoltaique/prix/", date: "2026" },
    eggsDozen: { value: 3.46, status: "estimate", source: "Les Marchés (Réussir), precio medio de compra de huevos camperos, marzo 2026: 28,8 € por 100", url: "https://www.reussir.fr/lesmarches/oeufs-les-oeufs-plus-chers-en-rayon", date: "2026-03" },
    feedKg: { value: 0.53, status: "estimate", source: "Precio en tiendas online de sacos de 20–25 kg de granulado para ponedoras (0,49–0,56 €/kg)", url: "https://www.zoomalia.com/animalerie/aliment-pour-poule-pondeuse-c-950-g-3906-1.html", date: "2026" },
    waterM3: { value: 4.89, status: "verified", source: "Observatorio SISPEA (OFB), precio medio con IVA a 1 de enero de 2025: agua potable 2,50 + saneamiento 2,39 €/m³", url: "https://www.services.eaufrance.fr/chiffres/1", date: "2025-01" },
  },
  GB: {
    currency: "GBP",
    pvPerKwp: { value: mid(1546, 2109), low: 1546, high: 2109, status: "verified", source: "DESNZ, Solar PV cost data 2025/26 (registro MCS): mediana 1.546 £/kW (4–10 kW); media en viviendas existentes hasta 2.109 £/kW (≤4 kW)", url: "https://www.gov.uk/government/statistics/solar-pv-cost-data", date: "2026-03" },
    batteryPerKwh: { value: mid(400, 1000), low: 400, high: 1000, status: "estimate", source: "Rango de guías de precios 2026 (400–1.000 £/kWh instalado)", url: "https://jouleio.com/blog/home-battery-cost-per-kwh/", date: "2026" },
    eggsDozen: { value: 2.85, status: "estimate", source: "Tesco, 12 huevos camperos medianos (precio de tienda, 2026)", url: "https://www.tesco.com/groceries/en-GB/products/260298462", date: "2026" },
    feedKg: { value: 0.8, status: "estimate", source: "Precio en tiendas de sacos de 20 kg de layers pellets (15,55–17,89 £), 2026", url: "https://www.wynnstay.co.uk/allen-page-layers-pellets-20kg.html", date: "2026" },
    waterM3: { value: 4.69, status: "estimate", source: "Varía según la compañía. Ejemplo: Dŵr Cymru 2026/27, agua 1,95 + saneamiento 2,74 £/m³", url: "https://corporate.dwrcymru.com/-/media/project/files/page-documents/corporate/library/our-charges/scheme-of-charges/scheme-of-charges-2026-2027.ashx", date: "2026-04" },
  },
  IE: {
    currency: "EUR",
    pvPerKwp: { value: mid(1500, 2000), low: 1500, high: 2000, status: "estimate", source: "Banda de coste de SEAI citada por comparadores irlandeses (antes de la ayuda de hasta 1.800 €)", url: "https://saveonheat.ie/solar-panel-cost-ireland/", date: "2026" },
    batteryPerKwh: { value: mid(500, 900), low: 500, high: 900, status: "estimate", source: "Batería instalada de 3.500–5.500 € según SEAI (citado por comparadores), repartido entre 6–7 kWh", url: "https://climatejargonbuster.ie/solar-panels-ireland/", date: "2026" },
    eggsDozen: { value: 4.0, status: "estimate", source: "RTÉ, marzo 2026: la docena de huevos camperos medianos cuesta algo más de 4 € en la mayoría de supermercados", url: "https://www.rte.ie/news/business/2026/0330/1565943-eggs-shortage/", date: "2026-03" },
    feedKg: { value: 0.53, status: "verified", source: "Eurostat apri_ap_ina: pienso completo para ponedoras en sacos, precio pagado por el agricultor, 2023 (en tienda suele costar más)", url: "https://ec.europa.eu/eurostat/databrowser/view/apri_ap_ina/default/table", date: "2023" },
    waterM3: { value: 0, status: "verified", source: "Uisce Éireann: los hogares no pagan el agua de uso doméstico (el cargo por consumo excesivo no se aplica)", url: "https://water.ie/help/domestic-account/household-conservation-charge", date: "2026" },
  },
  US: {
    currency: "USD",
    pvPerKwp: { value: mid(2580, 3600), low: 2580, high: 3600, status: "estimate", source: "Media de presupuestos de EnergySage 2026 (2,58–2,60 $/W) hasta la mediana de Berkeley Lab 2025 (3,60 $/W), sin incentivos", url: "https://emp.lbl.gov/tracking-the-sun", date: "2026" },
    batteryPerKwh: { value: 1159, low: 998, high: 1159, status: "estimate", source: "EnergySage, mercado 1.er semestre 2026: 1.159 $/kWh de media (Powerwall 3: 998 $/kWh), sin incentivos", url: "https://jouleio.com/blog/home-battery-cost-per-kwh/", date: "2026" },
    eggsDozen: { value: 2.3, status: "verified", source: "BLS, precio medio de la docena de huevos grado A grandes, noviembre 2026", url: "https://fred.stlouisfed.org/series/APU0000708111", date: "2026-11" },
    feedKg: { value: 0.84, status: "estimate", source: "Tractor Supply, saco de 50 lb de pienso de ponedoras 16 % (18,49–19,49 $), 2026", url: "https://www.tractorsupply.com/tsc/catalog/poultry-feed", date: "2026" },
    waterM3: { value: 4.95, status: "verified", source: "EPA WaterSense: media nacional residencial de agua + aguas residuales, 18,72 $ por 1.000 galones", url: "https://www.epa.gov/watersense/data-and-information-used-watersense", date: "2026" },
  },
  CA: {
    currency: "CAD",
    pvPerKwp: { value: mid(2500, 3500), low: 2500, high: 3500, status: "estimate", source: "Rango nacional 2026 de guías canadienses (2,50–3,50 $/W antes de incentivos)", url: "https://greenbuildingcanada.ca/solar-panels-cost-canada/", date: "2026" },
    eggsDozen: { value: 4.78, status: "verified", source: "Statistics Canada, tabla 18-10-0245-01: precio medio de la docena de huevos, octubre 2026", url: "https://www150.statcan.gc.ca/t1/tbl1/en/tv.action?pid=1810024501", date: "2026-10" },
    feedKg: { value: 1.05, status: "estimate", source: "BMR, saco de 20 kg de pienso de ponedoras Agrizone (20,98 $), 2026", url: "https://www.bmr.ca/en/agrizone-poultry-feed-20-kg-layer-001-3760.html", date: "2026" },
    waterM3: { value: 4.86, status: "estimate", source: "Tarifa 2026 de Toronto (agua y saneamiento, 4,8629 $/m³); cada municipio fija la suya", url: "https://www.toronto.ca/legdocs/mmis/2026/mpb/bgrd/backgroundfile-284291.pdf", date: "2026-01" },
  },
  AU: {
    currency: "AUD",
    pvPerKwp: { value: mid(950, 1400), low: 950, high: 1400, status: "estimate", source: "Índice de precios de Solar Choice 2026 (después del descuento STC): de ~1.377 $/kW en 3 kW a ~981 $/kW en 10 kW", url: "https://solarscorecard.com.au/solar-panels-cost/", date: "2026" },
    batteryPerKwh: { value: mid(950, 1340), low: 950, high: 1340, status: "estimate", source: "Índice de baterías de Solar Choice, agosto 2026 (antes del descuento federal)", url: "https://solarpowersavings.com.au/solar-battery-prices/", date: "2026-08" },
    eggsDozen: { value: 7.19, status: "estimate", source: "Numbeo (datos de usuarios), octubre 2026: media de una docena", url: "https://aussiecamps.app/guides/australia-grocery-prices-2026/", date: "2026-10" },
    feedKg: { value: 1.6, status: "estimate", source: "Bunnings y tiendas de mascotas, sacos de 20 kg de layer pellets (26,50–41,99 $), 2026", url: "https://www.bunnings.com.au/brands/l/laucke-mills", date: "2026" },
    waterM3: { value: 3.41, status: "estimate", source: "Sydney Water 2026–27: precio por kL consumido (cada compañía fija el suyo)", url: "https://www.sydneywater.com.au/accounts-billing/paying-your-bill/our-prices/residential-pricing.html", date: "2026-07" },
  },
};
