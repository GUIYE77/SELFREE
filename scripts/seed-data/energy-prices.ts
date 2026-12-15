/**
 * Precio de la electricidad para hogares (impuestos incluidos, moneda local por kWh), por país y región.
 * Cada dato lleva su fuente y fecha. «verified»: publicado por el organismo oficial; «estimate»: cifra
 * de una fuente secundaria o de un tramo tarifario típico. El seed solo lo escribe si el dato falta o si
 * sigue siendo el que cargó el propio seed (misma URL de fuente): nunca pisa lo que se edite en el panel.
 * Países sin dato fiable (México, Argentina, Colombia, Perú, Costa Rica) se dejan sin cargar: la
 * calculadora pide entonces el consumo en kWh o el precio al usuario.
 */
import type { DataPoint } from "../../src/lib/db/schema";

const EUROSTAT: Omit<DataPoint, "value"> = {
  status: "verified",
  source: "Eurostat nrg_pc_204 · 2026-S1 · hogares 2.500–4.999 kWh/año · todos los impuestos",
  sourceUrl: "https://ec.europa.eu/eurostat/databrowser/view/nrg_pc_204/default/table",
  updatedAt: "2026-06-30",
};
const EIA: Omit<DataPoint, "value"> = {
  status: "verified",
  source: "U.S. EIA Electric Power Monthly, tabla 5.6.A · precio medio residencial · septiembre 2026",
  sourceUrl: "https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epm_table_5_06_a",
  updatedAt: "2026-09-30",
};
const AER: Omit<DataPoint, "value"> = {
  status: "estimate",
  source: "Tarifa regulada de referencia 2026–27 (AER Default Market Offer / Synergy / Aurora), GST incluido, vía Solar Analytica",
  sourceUrl: "https://solaranalytica.com/regulated-electricity-prices",
  updatedAt: "2026-07-01",
};

export const ENERGY_PRICES: { country: string; value?: number; dp?: Omit<DataPoint, "value">; regions?: Record<string, number>; regionDp?: Omit<DataPoint, "value"> }[] = [
  { country: "ES", value: 0.2509, dp: EUROSTAT },
  { country: "PT", value: 0.2367, dp: EUROSTAT },
  { country: "FR", value: 0.2485, dp: EUROSTAT },
  { country: "IT", value: 0.3142, dp: EUROSTAT },
  { country: "DE", value: 0.3618, dp: EUROSTAT },
  { country: "IE", value: 0.3871, dp: EUROSTAT },
  {
    country: "US", value: 0.1817, dp: EIA, regionDp: EIA,
    regions: {
    "Alabama": 0.1664,
    "Alaska": 0.28,
    "Arizona": 0.1492,
    "Arkansas": 0.1454,
    "California": 0.3086,
    "Colorado": 0.1788,
    "Connecticut": 0.2709,
    "Delaware": 0.1889,
    "Florida": 0.1474,
    "Georgia": 0.1627,
    "Hawaii": 0.4831,
    "Idaho": 0.1439,
    "Illinois": 0.1914,
    "Indiana": 0.1705,
    "Iowa": 0.1499,
    "Kansas": 0.1583,
    "Kentucky": 0.1354,
    "Louisiana": 0.1333,
    "Maine": 0.3129,
    "Maryland": 0.2154,
    "Massachusetts": 0.3097,
    "Michigan": 0.2317,
    "Minnesota": 0.1737,
    "Mississippi": 0.1447,
    "Missouri": 0.1601,
    "Montana": 0.1569,
    "Nebraska": 0.1387,
    "Nevada": 0.1325,
    "New Hampshire": 0.2917,
    "New Jersey": 0.2464,
    "New Mexico": 0.1696,
    "New York": 0.2842,
    "North Carolina": 0.1541,
    "North Dakota": 0.1429,
    "Ohio": 0.1909,
    "Oklahoma": 0.1522,
    "Oregon": 0.1573,
    "Pennsylvania": 0.222,
    "Rhode Island": 0.2993,
    "South Carolina": 0.165,
    "South Dakota": 0.1631,
    "Tennessee": 0.1329,
    "Texas": 0.1591,
    "Utah": 0.1341,
    "Vermont": 0.2483,
    "Virginia": 0.1774,
    "Washington": 0.15,
    "West Virginia": 0.1623,
    "Wisconsin": 0.1942,
    "Wyoming": 0.1496,
    },
  },
  {
    country: "GB", value: 0.2632,
    dp: { status: "verified", source: "Ofgem, límite de precio oct–dic 2026 · tarifa variable con domiciliación · sin IVA en este periodo", sourceUrl: "https://www.ofgem.gov.uk/your-energy-supply/your-energy-bill/energy-price-cap-unit-rates-and-standing-charges", updatedAt: "2026-10-01" },
  },
  {
    country: "AU", regionDp: AER,
    regions: { "New South Wales": 0.3314, Queensland: 0.2797, "Western Australia": 0.3326, "South Australia": 0.4191, Tasmania: 0.2475 },
  },
  {
    country: "NZ", value: 0.393,
    dp: { status: "estimate", source: "Media nacional con GST según la encuesta trimestral del MBIE (febrero 2026), vía calculate.co.nz", sourceUrl: "https://www.calculate.co.nz/electricity-cost-calculator.php", updatedAt: "2026-02-15" },
  },
  {
    country: "CA", value: 0.166,
    dp: { status: "estimate", source: "GlobalPetrolPrices, precio residencial medio con impuestos (marzo 2026); varía mucho por provincia", sourceUrl: "https://www.globalpetrolprices.com/Canada/electricity_prices/", updatedAt: "2026-03-31" },
  },
  {
    country: "EC", value: 0.10,
    dp: { status: "estimate", source: "ARCONEL: tarifa residencial media 2026 (≈ 0,10 USD/kWh), vía El Universo", sourceUrl: "https://www.eluniverso.com/noticias/economia/tarifa-electrica-ecuador-2026-arconel-servicio-basico-nota/", updatedAt: "2026-01-01" },
  },
  {
    country: "CL", value: 257.31,
    dp: { status: "estimate", source: "Promedio nacional tarifa BT1 (junio 2026), vía Reporte Minero", sourceUrl: "https://www.reporteminero.cl/noticia/noticias/2026/06/costo-calefaccion-electrica-chile-tarifa-luz", updatedAt: "2026-06-30" },
  },
  {
    country: "UY", value: 10.31,
    dp: { status: "estimate", source: "UTE Tarifa Residencial Simple 2026, tramo 101–600 kWh con IVA 22 % (sin cargo fijo), vía datosuruguay.com", sourceUrl: "https://datosuruguay.com/tarifa-electrica/residencial-simple", updatedAt: "2026-01-01" },
  },
];
