/**
 * Calculadora solar: autoconsumo con red o instalación aislada.
 * Producción: PVGIS (kWh/kWp por mes, ya con un 14 % de pérdidas del sistema).
 * Dimensionado aislado: mes más desfavorable, días de autonomía y profundidad de descarga
 * (método de Penn State AE 868 y Morningstar).
 */
export const DAYS_IN_MONTH = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
export const PANEL_W = 450;
/** Rendimiento de carga y descarga de la batería con el inversor (≈ 90 %). */
export const BATTERY_EFF = 0.9;
export const INVERTER_SIZES = [800, 1000, 1500, 2000, 3000, 4000, 5000, 6000, 8000, 10000, 12000, 15000];

export type Range = { low: number; high: number };

export type GridInput = {
  pv: number[]; // kWh/kWp por mes
  annualKwh: number;
  daytimeShare: number; // 0–1, parte del consumo en horas de sol
  kwp: number;
  batteryKwh: number;
  price: number | null; // precio de la luz por kWh
  exportPrice: number; // lo que te pagan por kWh vertido (0 si nada)
  pvPerKwp: Range | null;
  batteryPerKwh: Range | null;
};

export function recommendedKwp(annualKwh: number, pv: number[]) {
  const y = pv.reduce((a, b) => a + b, 0);
  if (!y) return 0;
  return Math.max(0.5, Math.round((annualKwh / y) * 2) / 2);
}

export function gridSolar(i: GridInput) {
  const monthlyCons = i.annualKwh / 12;
  const usable = i.batteryKwh * 0.9;
  const months = i.pv.map((kwhPerKwp, m) => {
    const prod = kwhPerKwp * i.kwp;
    const days = DAYS_IN_MONTH[m];
    const direct = Math.min(prod, monthlyCons * i.daytimeShare);
    const surplus = prod - direct;
    const night = monthlyCons - direct;
    const fromBattery = Math.min(usable * BATTERY_EFF * days, surplus * BATTERY_EFF, night);
    const self = direct + fromBattery;
    const exported = Math.max(0, surplus - fromBattery / BATTERY_EFF);
    return { prod, cons: monthlyCons, self, exported, grid: monthlyCons - self };
  });
  const sum = (k: keyof (typeof months)[number]) => months.reduce((a, m) => a + m[k], 0);
  const prod = sum("prod");
  const self = sum("self");
  const exported = sum("exported");
  const savings = i.price === null ? null : self * i.price + exported * i.exportPrice;
  const cost =
    i.pvPerKwp && (i.batteryKwh === 0 || i.batteryPerKwh)
      ? {
          low: i.kwp * i.pvPerKwp.low + i.batteryKwh * (i.batteryPerKwh?.low ?? 0),
          high: i.kwp * i.pvPerKwp.high + i.batteryKwh * (i.batteryPerKwh?.high ?? 0),
        }
      : null;
  return {
    months,
    prod,
    self,
    exported,
    panels: Math.ceil((i.kwp * 1000) / PANEL_W),
    selfSufficiency: i.annualKwh ? self / i.annualKwh : 0,
    selfConsumption: prod ? self / prod : 0,
    savings,
    cost,
    payback: cost && savings && savings > 0 ? { low: cost.low / savings, high: cost.high / savings } : null,
  };
}

export type Appliance = { id: string; watts: number; hours: number; qty: number; surge?: number };

export type OffGridInput = {
  pv: number[];
  dailyKwh: number;
  peakW: number; // potencia de los aparatos que pueden ir a la vez
  surgeW: number; // arranque más exigente (motores, compresores)
  autonomyDays: number;
  chemistry: "lifepo4" | "lead";
  generator: boolean;
  pvPerKwp: Range | null;
  batteryPerKwh: Range | null;
  price: number | null;
};

export const DOD = { lifepo4: 0.9, lead: 0.5 } as const;

export function offGridSolar(i: OffGridInput) {
  const perDay = i.pv.map((v, m) => v / DAYS_IN_MONTH[m]);
  const sorted = [...perDay].sort((a, b) => a - b);
  // Sin generador: el mes peor. Con generador: el tercer mes peor (el generador cubre los dos más oscuros).
  const designDaily = i.generator ? sorted[2] : sorted[0];
  const designMonth = perDay.indexOf(designDaily);
  const need = i.dailyKwh / BATTERY_EFF;
  const kwp = designDaily > 0 ? Math.ceil((need / designDaily) * 10) / 10 : 0;
  const batteryKwh = Math.ceil(((i.dailyKwh * i.autonomyDays) / (DOD[i.chemistry] * BATTERY_EFF)) * 10) / 10;
  const inverterW = INVERTER_SIZES.find((s) => s >= Math.max(i.peakW * 1.25, i.surgeW / 2)) ?? INVERTER_SIZES[INVERTER_SIZES.length - 1];
  const months = i.pv.map((v, m) => {
    const prod = v * kwp;
    const cons = need * DAYS_IN_MONTH[m];
    return { prod, cons, deficit: Math.max(0, cons - prod), surplus: Math.max(0, prod - cons) };
  });
  const deficit = months.reduce((a, m) => a + m.deficit, 0);
  const cost =
    i.pvPerKwp && i.batteryPerKwh
      ? { low: kwp * i.pvPerKwp.low + batteryKwh * i.batteryPerKwh.low, high: kwp * i.pvPerKwp.high + batteryKwh * i.batteryPerKwh.high }
      : null;
  return {
    kwp,
    panels: Math.ceil((kwp * 1000) / PANEL_W),
    batteryKwh,
    batteryAh48: Math.round((batteryKwh * 1000) / 48),
    inverterW,
    designMonth,
    months,
    deficit,
    cost,
    gridEquivalent: i.price === null ? null : i.dailyKwh * 365 * i.price,
  };
}
