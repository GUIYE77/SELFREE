/**
 * Datos y parámetros que usa la calculadora.
 *
 * Hay DOS tipos de valores, y la interfaz los distingue siempre:
 *
 * 1. DATOS DE PAÍS (precios, salarios, clima): se guardan en `countries.data`
 *    con estado `verified | estimate | missing`, fuente y fecha. No se incluye
 *    ningún valor por defecto: si falta, la calculadora pide al usuario que lo
 *    introduzca (estado `user`).
 *
 * 2. SUPUESTOS DE MÉTODO (coeficientes técnicos): reglas de dimensionado que no
 *    son precios. Son editables por el administrador en «Parámetros de cálculo»
 *    y se muestran en el informe como «supuesto».
 */

export type DataKey = (typeof COUNTRY_DATA_KEYS)[number]["key"];

export const COUNTRY_DATA_KEYS = [
  // Coste de vida e ingresos
  { key: "costOfLivingPerAdult", group: "living", unit: "currency/month", es: "Coste de vida mensual por adulto (sin vivienda)", en: "Monthly cost of living per adult (excl. housing)" },
  { key: "netWageMonthly", group: "living", unit: "currency/month", es: "Salario neto medio mensual", en: "Average net monthly wage" },
  { key: "rentMonthly", group: "living", unit: "currency/month", es: "Alquiler medio mensual de una vivienda", en: "Average monthly rent for a home" },
  { key: "foodPerAdultMonthly", group: "living", unit: "currency/month", es: "Gasto en alimentación por adulto al mes", en: "Monthly food spending per adult" },
  { key: "ruralLandPricePerM2", group: "living", unit: "currency/m2", es: "Precio del terreno rústico por m²", en: "Rural land price per m²" },
  // Energía
  { key: "electricityPricePerKwh", group: "energy", unit: "currency/kWh", es: "Precio de la electricidad (con impuestos) por kWh", en: "Electricity price (incl. taxes) per kWh" },
  { key: "pvYieldKwhPerKwp", group: "energy", unit: "kWh/kWp/year", es: "Producción solar anual por kWp instalado", en: "Annual solar yield per installed kWp" },
  { key: "pvInstalledCostPerKwp", group: "energy", unit: "currency/kWp", es: "Coste de instalación solar por kWp (llave en mano)", en: "Installed solar cost per kWp (turnkey)" },
  { key: "batteryCostPerKwh", group: "energy", unit: "currency/kWh", es: "Coste de batería instalada por kWh", en: "Installed battery cost per kWh" },
  { key: "generatorCost", group: "energy", unit: "currency", es: "Coste de un generador auxiliar", en: "Backup generator cost" },
  // Agua
  { key: "waterPricePerM3", group: "water", unit: "currency/m3", es: "Precio del agua municipal por m³", en: "Municipal water price per m³" },
  { key: "annualRainfallMm", group: "water", unit: "mm/year", es: "Precipitación anual media", en: "Average annual rainfall" },
  { key: "rainTankCostPerM3", group: "water", unit: "currency/m3", es: "Coste de depósito de agua por m³ de capacidad", en: "Water tank cost per m³ of capacity" },
  { key: "filtrationSystemCost", group: "water", unit: "currency", es: "Coste de un sistema de filtración doméstico", en: "Home filtration system cost" },
  { key: "wellCost", group: "water", unit: "currency", es: "Coste de construir un pozo", en: "Cost of drilling a well" },
  // Alimentación
  { key: "gardenSetupCostPerM2", group: "food", unit: "currency/m2", es: "Coste de preparar huerto (riego, herramientas, semillas) por m²", en: "Garden setup cost (irrigation, tools, seeds) per m²" },
  { key: "greenhouseCost", group: "food", unit: "currency", es: "Coste de un invernadero", en: "Greenhouse cost" },
  { key: "chickenCoopCost", group: "food", unit: "currency", es: "Coste de gallinero y animales iniciales", en: "Chicken coop and starter flock cost" },
  { key: "preservationEquipmentCost", group: "food", unit: "currency", es: "Equipos de conservación (congelador, deshidratador, envasado)", en: "Preservation equipment (freezer, dehydrator, canning)" },
  // Herramientas
  { key: "baseToolkitCost", group: "tools", unit: "currency", es: "Herramientas y equipamiento básico", en: "Basic tools and equipment" },
] as const;

export type MethodParams = {
  /** Escala OCDE modificada: 1 primer adulto, 0,5 resto de ≥14 años, 0,3 niños. */
  oecdOtherAdult: number;
  oecdChild: number;
  /** Fracción del consumo que una instalación solar sin batería puede autoconsumir. */
  selfConsumptionNoBattery: number;
  /** Días de autonomía de batería por escenario. */
  batteryDaysBalanced: number;
  batteryDaysComplete: number;
  /** Profundidad de descarga útil de la batería. */
  batteryDoD: number;
  /** Sobredimensionado solar en escenario completo (pérdidas invernales). */
  pvOversizeComplete: number;
  /** Coeficiente de escorrentía de cubierta para recogida de lluvia. */
  roofRunoff: number;
  /** Litros por persona y día cuando el usuario no indica consumo de agua. */
  waterLitersPerPersonDay: number;
  /** Meses de reserva para dimensionar el depósito de agua. */
  waterStorageMonths: number;
  /** Fracción máxima del gasto en alimentación cubrible por escenario. */
  foodCapEconomic: number;
  foodCapBalanced: number;
  foodCapComplete: number;
  /** m² de huerto por persona-equivalente para cubrir el 100 % del tope de alimentación. */
  gardenM2PerPersonAtCap: number;
  /** Mantenimiento anual como fracción de la inversión en equipos. */
  annualMaintenanceRate: number;
  /** Colchón de seguridad sobre los gastos para el ingreso recomendado. */
  incomeBuffer: number;
  /** Años en los que se ahorraría la inversión para el ingreso recomendado. */
  savingsHorizonYears: number;
  /** Multiplicador del kit de herramientas básico por escenario. */
  toolkitFactorEconomic: number;
  toolkitFactorBalanced: number;
  toolkitFactorComplete: number;
};

/**
 * Valores iniciales de los supuestos de método. Son reglas de dimensionado
 * ampliamente utilizadas, NO precios; el administrador puede cambiarlas y todas
 * aparecen en el informe de resultados.
 */
export const DEFAULT_METHOD_PARAMS: MethodParams = {
  oecdOtherAdult: 0.5,
  oecdChild: 0.3,
  selfConsumptionNoBattery: 0.35,
  batteryDaysBalanced: 1,
  batteryDaysComplete: 2,
  batteryDoD: 0.9,
  pvOversizeComplete: 1.25,
  roofRunoff: 0.8,
  waterLitersPerPersonDay: 130,
  waterStorageMonths: 1,
  foodCapEconomic: 0.15,
  foodCapBalanced: 0.35,
  foodCapComplete: 0.6,
  gardenM2PerPersonAtCap: 150,
  annualMaintenanceRate: 0.015,
  incomeBuffer: 0.1,
  savingsHorizonYears: 5,
  toolkitFactorEconomic: 0.5,
  toolkitFactorBalanced: 1,
  toolkitFactorComplete: 1.5,
};

export const METHOD_PARAM_LABELS: Record<keyof MethodParams, { es: string; en: string }> = {
  oecdOtherAdult: { es: "Escala OCDE: peso de cada adulto adicional", en: "OECD scale: weight of each additional adult" },
  oecdChild: { es: "Escala OCDE: peso de cada niño", en: "OECD scale: weight of each child" },
  selfConsumptionNoBattery: { es: "Autoconsumo máximo sin batería", en: "Max self-consumption without battery" },
  batteryDaysBalanced: { es: "Días de autonomía (equilibrado)", en: "Days of autonomy (balanced)" },
  batteryDaysComplete: { es: "Días de autonomía (completo)", en: "Days of autonomy (complete)" },
  batteryDoD: { es: "Profundidad de descarga útil de la batería", en: "Usable battery depth of discharge" },
  pvOversizeComplete: { es: "Sobredimensionado solar (completo)", en: "Solar oversizing (complete)" },
  roofRunoff: { es: "Coeficiente de escorrentía de cubierta", en: "Roof runoff coefficient" },
  waterLitersPerPersonDay: { es: "Litros de agua por persona y día", en: "Water liters per person per day" },
  waterStorageMonths: { es: "Meses de reserva de agua", en: "Months of water storage" },
  foodCapEconomic: { es: "Tope de cobertura alimentaria (económico)", en: "Food coverage cap (economic)" },
  foodCapBalanced: { es: "Tope de cobertura alimentaria (equilibrado)", en: "Food coverage cap (balanced)" },
  foodCapComplete: { es: "Tope de cobertura alimentaria (completo)", en: "Food coverage cap (complete)" },
  gardenM2PerPersonAtCap: { es: "m² de huerto por persona al tope de cobertura", en: "Garden m² per person at coverage cap" },
  annualMaintenanceRate: { es: "Mantenimiento anual (fracción de la inversión)", en: "Annual maintenance (share of investment)" },
  incomeBuffer: { es: "Colchón de seguridad sobre gastos", en: "Safety buffer over expenses" },
  savingsHorizonYears: { es: "Años para ahorrar la inversión", en: "Years to save for the investment" },
  toolkitFactorEconomic: { es: "Factor de herramientas (económico)", en: "Toolkit factor (economic)" },
  toolkitFactorBalanced: { es: "Factor de herramientas (equilibrado)", en: "Toolkit factor (balanced)" },
  toolkitFactorComplete: { es: "Factor de herramientas (completo)", en: "Toolkit factor (complete)" },
};

/** Unidad legible y localizada ("currency/month" → "EUR/mes"). */
export function unitLabel(unit: string, currency: string, lang: "es" | "en" | "de" | "fr") {
  const u = unit.replace("currency", currency).replace("m2", "m²").replace("m3", "m³");
  const [yr, mo] = { es: ["año", "mes"], en: ["yr", "mo"], de: ["Jahr", "Monat"], fr: ["an", "mois"] }[lang];
  return u.replace("/year", `/${yr}`).replace("/month", `/${mo}`);
}
