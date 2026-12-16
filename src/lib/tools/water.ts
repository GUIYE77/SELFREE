/**
 * Calculadora de agua de lluvia: captación = superficie × lluvia × coeficiente del tejado × 0,9
 * (primer lavado y filtro). Depósito: balance mes a mes (modelo de comportamiento mensual).
 */
import { DAYS_IN_MONTH } from "./solar";

export const ROOFS = { metal: 0.9, tile: 0.8, shingle: 0.75, flat: 0.6 } as const;
export type Roof = keyof typeof ROOFS;
export const FILTER_EFF = 0.9;
export const TANKS = [1000, 2000, 3000, 5000, 8000, 10000, 15000, 20000, 30000, 50000];

export type Use = "toilet" | "laundry" | "garden" | "animals" | "other";
/** Litros por persona y día (inodoro, lavadora), por m² y día de riego en temporada, por ave y día. */
export const USE_RATES = { toilet: 25, laundry: 15, gardenPerM2: 3.6, hen: 0.3, duck: 1 } as const;

export type WaterInput = {
  rain: number[]; // mm por mes
  roofM2: number;
  roof: Roof;
  people: number;
  uses: { toilet: boolean; laundry: boolean; gardenM2: number; hens: number; ducks: number; otherLDay: number };
  southern: boolean;
  waterPrice: number | null; // por m³
};

export function demandMonths(i: WaterInput) {
  // Temporada de riego: mayo–septiembre en el norte, noviembre–marzo en el sur.
  const season = i.southern ? [10, 11, 0, 1, 2] : [4, 5, 6, 7, 8];
  return DAYS_IN_MONTH.map((d, m) => {
    const perDay =
      (i.uses.toilet ? USE_RATES.toilet * i.people : 0) +
      (i.uses.laundry ? USE_RATES.laundry * i.people : 0) +
      (season.includes(m) ? USE_RATES.gardenPerM2 * i.uses.gardenM2 : 0) +
      USE_RATES.hen * i.uses.hens +
      USE_RATES.duck * i.uses.ducks +
      i.uses.otherLDay;
    return perDay * d;
  });
}

/** Lluvia de un mes repartida en episodios de ~10 mm, separados por igual (entre 1 y 12 al mes). */
export const RAIN_EVENT_MM = 10;

/** Balance diario del depósito durante cuatro años, empezando vacío; se devuelve el último (ya estabilizado). */
export function simulate(collect: number[], rainMm: number[], demand: number[], tank: number) {
  let level = 0;
  let used = 0;
  let overflow = 0;
  let levels: number[] = [];
  for (let y = 0; y < 4; y++) {
    used = 0;
    overflow = 0;
    levels = [];
    for (let m = 0; m < 12; m++) {
      const days = Math.round(DAYS_IN_MONTH[m]);
      const events = Math.min(12, Math.max(1, Math.round(rainMm[m] / RAIN_EVENT_MM)));
      const every = days / events;
      const perEvent = collect[m] / events;
      const perDay = demand[m] / days;
      for (let d = 0; d < days; d++) {
        if (Math.floor(d % every) === 0 && Math.floor(d / every) < events) level += perEvent;
        if (level > tank) {
          overflow += level - tank;
          level = tank;
        }
        const take = Math.min(level, perDay);
        level -= take;
        used += take;
      }
      levels.push(level);
    }
  }
  return { used, overflow, levels };
}

export function water(i: WaterInput) {
  const coef = ROOFS[i.roof] * FILTER_EFF;
  const collect = i.rain.map((mm) => mm * i.roofM2 * coef);
  const demand = demandMonths(i);
  const collectYear = collect.reduce((a, b) => a + b, 0);
  const demandYear = demand.reduce((a, b) => a + b, 0);
  const curve = TANKS.map((t) => ({ tank: t, ...simulate(collect, i.rain, demand, t) }));
  const best = Math.max(...curve.map((c) => c.used));
  const rec = curve.find((c) => c.used >= best * 0.95) ?? curve[curve.length - 1];
  const savingYear = i.waterPrice === null ? null : (rec.used / 1000) * i.waterPrice;
  return {
    collect,
    demand,
    collectYear,
    demandYear,
    curve,
    tank: rec.tank,
    used: rec.used,
    levels: rec.levels,
    coverage: demandYear ? rec.used / demandYear : 0,
    savingYear,
  };
}
