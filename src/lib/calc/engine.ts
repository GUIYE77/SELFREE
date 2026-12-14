/**
 * Motor de cálculo de autosuficiencia de SELFREE.
 *
 * Función pura: no accede a la base de datos ni inventa valores. Recibe
 *  - las respuestas del usuario (CalcInput),
 *  - los datos del país/región con su estado y fuente (CountryData),
 *  - los supuestos de método (MethodParams),
 * y devuelve tres escenarios con todos los importes, la procedencia de cada dato
 * y la lista de datos que faltan. Si falta un dato, el concepto afectado se
 * devuelve como `null` y se informa en `missing`; nunca se sustituye por un valor
 * inventado.
 */
import type { CountryData, DataPoint } from "../db/schema";
import { DEFAULT_METHOD_PARAMS, type DataKey, type MethodParams } from "./params";

export type Goal = "reduce" | "25" | "50" | "75" | "100";
export type ScenarioId = "economic" | "balanced" | "complete";
export type WaterSource = "municipal" | "well" | "rain" | "filtration" | "tanks";

export type CalcInput = {
  country: string;
  region?: string;
  currency: string;
  /** Coste de vida mensual del hogar SIN vivienda. Si se omite se usa el dato del país × escala OCDE. */
  costOfLivingMonthly?: number | null;
  adults: number;
  children: number;
  dependents: number;
  housing: {
    tenure: "own" | "rent";
    setting: "rural" | "urban";
    housingCostMonthly?: number | null; // alquiler o hipoteca
    hasLand: boolean;
    plotM2: number; // terreno cultivable disponible
    roofM2: number; // superficie de cubierta para captación
    needsLand: boolean;
    landToBuyM2: number;
    improvementsBudget: number; // aislamiento, climatización… (importe del usuario)
  };
  energy: {
    current: "grid" | "solar_partial" | "solar_full";
    monthlyKwh: number | null;
    existingKwp: number;
    existingBatteryKwh: number;
    hasGenerator: boolean;
  };
  water: {
    sources: WaterSource[];
    monthlyM3: number | null; // null → estimación por persona (supuesto)
    ownSharePct: number; // % del agua que ya se obtiene por medios propios
    existingTankM3: number;
  };
  food: {
    current: "conventional" | "partial_garden" | "full_garden";
    currentOwnPct: number; // % del gasto en comida ya cubierto
    existingGardenM2: number;
    hasAnimals: boolean;
    hasPreservation: boolean;
  };
  goal: Goal;
  /** Valores introducidos manualmente por el usuario: tienen prioridad. */
  overrides: Partial<Record<DataKey, number>>;
};

export type ResolvedStatus = DataPoint["status"] | "user";
export type Resolved = { key: DataKey; value: number | null; status: ResolvedStatus; source?: string; sourceUrl?: string; updatedAt?: string };

type Money = number | null;

export type Breakdown = { energy: Money; water: Money; food: Money; housing: Money; other: Money; maintenance: Money; total: Money };

export type ScenarioResult = {
  id: ScenarioId;
  sizing: {
    pvKwpNew: number;
    pvKwpTotal: number;
    batteryKwhNew: number;
    generator: boolean;
    rainYieldM3Year: number | null;
    tankM3New: number;
    filtration: boolean;
    well: boolean;
    gardenM2: number;
    gardenM2New: number;
    greenhouse: boolean;
    animals: boolean;
    preservation: boolean;
    landM2: number;
  };
  coverage: { energy: number | null; water: number | null; food: number | null; overall: number | null };
  investment: { energy: Money; water: Money; food: Money; land: Money; housing: Money; tools: Money; total: Money; complete: boolean };
  monthlyBefore: Breakdown;
  monthlyAfter: Breakdown;
  savingsMonthly: Money; // ahorro bruto (antes de mantenimiento)
  netSavingsMonthly: Money; // ahorro - mantenimiento
  paybackYears: number | null;
  recommendedIncome: { sustain: Money; withSavingsPlan: Money };
  wageRatio: number | null;
  missing: DataKey[];
  notes: string[]; // códigos de aviso (traducidos en la interfaz)
};

export type CalcOutput = {
  version: 1;
  goalFraction: number;
  persons: number;
  equivalentAdults: number;
  waterM3Month: number | null;
  waterM3Estimated: boolean;
  data: Partial<Record<DataKey, Resolved>>;
  params: MethodParams;
  scenarios: Record<ScenarioId, ScenarioResult>;
  warnings: string[];
  missingInputs: string[];
};

export const GOAL_FRACTION: Record<Goal, number> = { reduce: 0.25, "25": 0.25, "50": 0.5, "75": 0.75, "100": 1 };

const clamp01 = (n: number) => Math.max(0, Math.min(1, n));
const add = (...xs: Money[]): Money => (xs.some((x) => x === null) ? null : xs.reduce<number>((a, b) => a + (b as number), 0));
/** Suma ignorando nulos (para totales parciales marcados como incompletos). */
const addKnown = (...xs: Money[]): number => xs.reduce<number>((a, b) => a + (b ?? 0), 0);
const mul = (a: number | null, b: number | null): Money => (a === null || b === null ? null : a * b);

export function resolveData(country: CountryData, region: CountryData | undefined, overrides: CalcInput["overrides"]) {
  return (key: DataKey): Resolved => {
    const o = overrides[key];
    if (typeof o === "number" && Number.isFinite(o)) return { key, value: o, status: "user" };
    const dp = region?.[key] ?? country[key];
    if (dp && dp.value !== null && dp.status !== "missing") return { key, ...dp } as Resolved;
    return { key, value: null, status: "missing" };
  };
}

export function calculate(
  input: CalcInput,
  countryData: CountryData,
  regionData?: CountryData,
  params: MethodParams = DEFAULT_METHOD_PARAMS,
): CalcOutput {
  const P = { ...DEFAULT_METHOD_PARAMS, ...params };
  const get = resolveData(countryData, regionData, input.overrides);
  const used: Partial<Record<DataKey, Resolved>> = {};
  const v = (k: DataKey) => {
    const r = get(k);
    used[k] = r;
    return r.value;
  };

  const warnings: string[] = [];
  const missingInputs: string[] = [];
  const goalF = GOAL_FRACTION[input.goal];

  const adults = Math.max(1, Math.round(input.adults));
  const children = Math.max(0, Math.round(input.children));
  const dependents = Math.max(0, Math.round(input.dependents));
  const persons = adults + children + dependents;
  // Personas dependientes se ponderan como adultos (consumo comparable).
  const eq = 1 + P.oecdOtherAdult * (adults - 1 + dependents) + P.oecdChild * children;

  // ── Datos base ─────────────────────────────────────────────────────
  const elecPrice = v("electricityPricePerKwh");
  const pvYield = v("pvYieldKwhPerKwp");
  const pvCost = v("pvInstalledCostPerKwp");
  const batCost = v("batteryCostPerKwh");
  const waterPrice = input.water.sources.includes("municipal") ? v("waterPricePerM3") : 0;
  const rainfall = v("annualRainfallMm");
  const foodPerAdult = v("foodPerAdultMonthly");
  const netWage = v("netWageMonthly");

  const monthlyKwh = input.energy.monthlyKwh;
  if (monthlyKwh === null || !(monthlyKwh >= 0)) missingInputs.push("monthlyKwh");

  let waterM3 = input.water.monthlyM3;
  let waterEstimated = false;
  if (waterM3 === null || !(waterM3 >= 0)) {
    waterM3 = (persons * P.waterLitersPerPersonDay * 30) / 1000;
    waterEstimated = true;
  }

  // Coste de vida sin vivienda
  let costOfLiving: Money;
  if (typeof input.costOfLivingMonthly === "number" && input.costOfLivingMonthly > 0) costOfLiving = input.costOfLivingMonthly;
  else {
    const perAdult = v("costOfLivingPerAdult");
    costOfLiving = perAdult === null ? null : perAdult * eq;
  }

  // Vivienda
  let housingMonthly: Money;
  if (typeof input.housing.housingCostMonthly === "number" && input.housing.housingCostMonthly >= 0)
    housingMonthly = input.housing.housingCostMonthly;
  else if (input.housing.tenure === "rent") housingMonthly = v("rentMonthly");
  else housingMonthly = 0;

  if (input.housing.tenure === "rent") warnings.push("rent_permission");
  if (input.housing.setting === "urban" && goalF >= 0.75) warnings.push("urban_high_goal");

  // ── Situación actual (gastos antes) ────────────────────────────────
  const annualKwh = monthlyKwh !== null ? monthlyKwh * 12 : null;
  const existingPvKwh = pvYield !== null ? input.energy.existingKwp * pvYield : input.energy.existingKwp > 0 ? null : 0;
  const existingEnergyCap = input.energy.existingBatteryKwh > 0 ? 1 : P.selfConsumptionNoBattery;
  const existingEnergyCov =
    annualKwh === null || existingPvKwh === null ? null : annualKwh === 0 ? 1 : Math.min(existingEnergyCap, existingPvKwh / annualKwh);

  const energyGross = mul(monthlyKwh, elecPrice);
  const energyBefore = energyGross === null || existingEnergyCov === null ? null : energyGross * (1 - existingEnergyCov);

  const waterOwn = clamp01(input.water.sources.includes("municipal") ? input.water.ownSharePct / 100 : 1);
  const waterGross = mul(waterM3, waterPrice);
  const waterBefore = waterGross === null ? null : waterGross * (1 - waterOwn);

  const foodOwn = clamp01(input.food.currentOwnPct / 100);
  const foodGross = foodPerAdult === null ? null : foodPerAdult * eq;
  const foodBefore = foodGross === null ? null : foodGross * (1 - foodOwn);

  const otherMonthly: Money =
    costOfLiving === null ? null : Math.max(0, costOfLiving - addKnown(energyBefore, waterBefore, foodBefore));

  const before: Breakdown = {
    energy: energyBefore,
    water: waterBefore,
    food: foodBefore,
    housing: housingMonthly,
    other: otherMonthly,
    maintenance: 0,
    total: add(energyBefore, waterBefore, foodBefore, housingMonthly, otherMonthly),
  };

  const rainYieldYear = rainfall === null ? null : (input.housing.roofM2 * rainfall * P.roofRunoff) / 1000;

  // ── Escenarios ─────────────────────────────────────────────────────
  const scenario = (id: ScenarioId): ScenarioResult => {
    const missing = new Set<DataKey>();
    const need = (k: DataKey) => {
      const val = v(k);
      if (val === null) missing.add(k);
      return val;
    };
    const notes: string[] = [];

    // Energía
    let eCov: number | null = null;
    let pvNew = 0;
    let pvTotal = input.energy.existingKwp;
    let batNew = 0;
    let generator = false;
    let eInv: Money = 0;
    if (annualKwh !== null && existingEnergyCov !== null) {
      const target =
        id === "economic" ? Math.min(goalF, P.selfConsumptionNoBattery) : goalF;
      eCov = Math.max(existingEnergyCov, target);
      const needsBattery = eCov > P.selfConsumptionNoBattery;
      if (eCov > existingEnergyCov) {
        const yieldV = need("pvYieldKwhPerKwp");
        if (yieldV !== null && yieldV > 0) {
          const oversize = id === "complete" ? P.pvOversizeComplete : 1;
          const req = (annualKwh * eCov * oversize) / yieldV;
          pvNew = Math.max(0, req - input.energy.existingKwp);
          pvTotal = input.energy.existingKwp + pvNew;
        }
        if (needsBattery) {
          const days = id === "complete" ? P.batteryDaysComplete : P.batteryDaysBalanced;
          const req = ((annualKwh / 365) * eCov * days) / P.batteryDoD;
          batNew = Math.max(0, req - input.energy.existingBatteryKwh);
        }
        generator = id === "complete" && goalF >= 0.75 && !input.energy.hasGenerator;
        const pvC = pvNew > 0 ? mul(pvNew, need("pvInstalledCostPerKwp")) : 0;
        const batC = batNew > 0 ? mul(batNew, need("batteryCostPerKwh")) : 0;
        const genC = generator ? need("generatorCost") : 0;
        eInv = add(pvC, batC, genC);
      }
      if (goalF >= 1 && id !== "complete") notes.push("offgrid_needs_backup");
    } else {
      eInv = null;
    }
    const energyAfter = energyGross === null || eCov === null ? null : energyGross * (1 - eCov);

    // Agua
    const waterTarget = id === "economic" ? Math.min(goalF, 0.5) : goalF;
    const rainCov = rainYieldYear === null || waterM3 === null || waterM3 === 0 ? null : Math.min(1, rainYieldYear / (waterM3 * 12));
    const hasWell = input.water.sources.includes("well");
    const hasRain = input.water.sources.includes("rain");
    let wCov: number | null = waterOwn;
    let well = false;
    let tankNew = 0;
    let filtration = false;
    let wInv: Money = 0;
    if (waterOwn < waterTarget) {
      const items: Money[] = [];
      let fromRain = 0;
      if (rainCov === null) {
        if (rainfall === null) missing.add("annualRainfallMm");
      } else {
        fromRain = Math.min(waterTarget - waterOwn, rainCov);
      }
      let reached = waterOwn + fromRain;
      if (id === "complete" && reached < waterTarget && !hasWell && input.housing.setting === "rural") {
        well = true;
        items.push(need("wellCost"));
        reached = waterTarget;
        notes.push("well_feasibility");
      }
      wCov = rainCov === null && !well ? null : clamp01(reached);
      if (fromRain > 0) {
        const tankReq = waterM3! * fromRain * 12 * (P.waterStorageMonths / 12);
        tankNew = Math.max(0, tankReq - input.water.existingTankM3);
        if (tankNew > 0) items.push(mul(tankNew, need("rainTankCostPerM3")));
        if (!hasRain) notes.push("rain_installation");
      }
      if (id !== "economic" && !input.water.sources.includes("filtration") && (fromRain > 0 || well)) {
        filtration = true;
        items.push(need("filtrationSystemCost"));
      }
      if (rainCov !== null && waterOwn + rainCov < waterTarget && !well) notes.push("rain_insufficient");
      wInv = add(...items);
    }
    const waterAfter = waterGross === null || wCov === null ? null : waterGross * (1 - wCov);

    // Alimentación
    const cap = id === "economic" ? P.foodCapEconomic : id === "balanced" ? P.foodCapBalanced : P.foodCapComplete;
    let fCov = Math.max(foodOwn, Math.min(goalF, cap));
    let gardenM2 = (fCov / cap) * eq * P.gardenM2PerPersonAtCap;
    const availableM2 = input.housing.plotM2 + (input.housing.needsLand ? input.housing.landToBuyM2 : 0);
    if (gardenM2 > availableM2) {
      if (availableM2 <= 0) {
        notes.push("no_land_for_garden");
      } else notes.push("garden_limited_by_land");
      const limited = Math.max(input.food.existingGardenM2, availableM2);
      fCov = Math.max(foodOwn, (limited / (eq * P.gardenM2PerPersonAtCap)) * cap);
      gardenM2 = limited;
    }
    if (goalF > cap) notes.push("food_cap");
    const gardenNew = Math.max(0, gardenM2 - input.food.existingGardenM2);
    const greenhouse = id === "complete" || (id === "balanced" && goalF >= 0.75);
    const animals = id !== "economic" && !input.food.hasAnimals && input.housing.setting === "rural";
    const preservation = id === "complete" && !input.food.hasPreservation;
    const fInv = add(
      gardenNew > 0 ? mul(gardenNew, need("gardenSetupCostPerM2")) : 0,
      greenhouse ? need("greenhouseCost") : 0,
      animals ? need("chickenCoopCost") : 0,
      preservation ? need("preservationEquipmentCost") : 0,
    );
    const foodAfter = foodGross === null ? null : foodGross * (1 - fCov);

    // Terreno y vivienda
    const landM2 = input.housing.needsLand ? input.housing.landToBuyM2 : 0;
    const landInv = landM2 > 0 ? mul(landM2, need("ruralLandPricePerM2")) : 0;
    const housingInv = Math.max(0, input.housing.improvementsBudget || 0);

    // Herramientas
    const tf = id === "economic" ? P.toolkitFactorEconomic : id === "balanced" ? P.toolkitFactorBalanced : P.toolkitFactorComplete;
    const tk = need("baseToolkitCost");
    const toolsInv = tk === null ? null : tk * tf;

    const equipment = add(eInv, wInv, fInv, toolsInv);
    const invTotal = add(equipment, landInv, housingInv);
    const maintenance = equipment === null ? null : (equipment * P.annualMaintenanceRate) / 12;

    const after: Breakdown = {
      energy: energyAfter,
      water: waterAfter,
      food: foodAfter,
      housing: housingMonthly,
      other: otherMonthly,
      maintenance,
      total: add(energyAfter, waterAfter, foodAfter, housingMonthly, otherMonthly, maintenance),
    };

    const savings = add(
      energyBefore === null || energyAfter === null ? null : energyBefore - energyAfter,
      waterBefore === null || waterAfter === null ? null : waterBefore - waterAfter,
      foodBefore === null || foodAfter === null ? null : foodBefore - foodAfter,
    );
    const netSavings = savings === null || maintenance === null ? null : savings - maintenance;
    const payback = netSavings === null || equipment === null || netSavings <= 0 ? null : equipment / (netSavings * 12);

    // Autosuficiencia global ponderada por el gasto bruto de cada recurso
    const parts: [number | null, number | null][] = [
      [eCov, energyGross],
      [wCov, input.water.sources.includes("municipal") ? waterGross : 1],
      [fCov, foodGross],
    ];
    const known = parts.filter(([c]) => c !== null) as [number, number | null][];
    let overall: number | null = null;
    if (known.length) {
      const weighted = known.every(([, w]) => w !== null && w > 0);
      overall = weighted
        ? known.reduce((a, [c, w]) => a + c * (w as number), 0) / known.reduce((a, [, w]) => a + (w as number), 0)
        : known.reduce((a, [c]) => a + c, 0) / known.length;
    }

    const sustain = after.total === null ? null : after.total * (1 + P.incomeBuffer);
    const withPlan = sustain === null || invTotal === null ? null : sustain + invTotal / (P.savingsHorizonYears * 12);

    return {
      id,
      sizing: {
        pvKwpNew: pvNew,
        pvKwpTotal: pvTotal,
        batteryKwhNew: batNew,
        generator,
        rainYieldM3Year: rainYieldYear,
        tankM3New: tankNew,
        filtration,
        well,
        gardenM2,
        gardenM2New: gardenNew,
        greenhouse,
        animals,
        preservation,
        landM2,
      },
      coverage: { energy: eCov, water: wCov, food: fCov, overall },
      investment: {
        energy: eInv,
        water: wInv,
        food: fInv,
        land: landInv,
        housing: housingInv,
        tools: toolsInv,
        total: invTotal,
        complete: invTotal !== null,
      },
      monthlyBefore: before,
      monthlyAfter: after,
      savingsMonthly: savings,
      netSavingsMonthly: netSavings,
      paybackYears: payback,
      recommendedIncome: { sustain, withSavingsPlan: withPlan },
      wageRatio: sustain === null || netWage === null || netWage <= 0 ? null : sustain / netWage,
      missing: [...missing],
      notes,
    };
  };

  const scenarios = { economic: scenario("economic"), balanced: scenario("balanced"), complete: scenario("complete") };

  if (costOfLiving === null) missingInputs.push("costOfLiving");
  if (housingMonthly === null) missingInputs.push("housingCost");

  return {
    version: 1,
    goalFraction: goalF,
    persons,
    equivalentAdults: eq,
    waterM3Month: waterM3,
    waterM3Estimated: waterEstimated,
    data: used,
    params: P,
    scenarios,
    warnings,
    missingInputs,
  };
}

/** Tipos de producto recomendados para un escenario (usado por el catálogo personalizado). */
export function recommendedKinds(s: ScenarioResult, input: CalcInput): { area: string; kind: string; reason: string }[] {
  const out: { area: string; kind: string; reason: string }[] = [];
  const z = s.sizing;
  if (z.pvKwpNew > 0) {
    out.push({ area: "energy", kind: "solar_panel", reason: "pv" });
    out.push({ area: "energy", kind: "inverter", reason: "pv" });
  }
  if (z.batteryKwhNew > 0) {
    out.push({ area: "energy", kind: "battery", reason: "battery" });
    out.push({ area: "energy", kind: "charge_controller", reason: "battery" });
  }
  if (z.generator) out.push({ area: "energy", kind: "generator", reason: "generator" });
  if (z.tankM3New > 0) {
    out.push({ area: "water", kind: "rain_kit", reason: "rain" });
    out.push({ area: "water", kind: "water_tank", reason: "rain" });
    out.push({ area: "water", kind: "water_pump", reason: "rain" });
  }
  if (z.filtration) out.push({ area: "water", kind: "water_filter", reason: "filtration" });
  if (z.well) out.push({ area: "water", kind: "water_pump", reason: "well" });
  if (z.gardenM2New > 0 || input.food.current !== "conventional") {
    out.push({ area: "food", kind: "seeds", reason: "garden" });
    out.push({ area: "food", kind: "garden_tools", reason: "garden" });
    out.push({ area: "food", kind: "drip_irrigation", reason: "garden" });
  }
  if (z.greenhouse) out.push({ area: "food", kind: "greenhouse", reason: "greenhouse" });
  if (z.animals) out.push({ area: "food", kind: "chicken_coop", reason: "animals" });
  if (z.preservation) out.push({ area: "food", kind: "preservation", reason: "preservation" });
  if (input.housing.improvementsBudget > 0) {
    out.push({ area: "housing", kind: "insulation", reason: "improvements" });
    out.push({ area: "housing", kind: "heating", reason: "improvements" });
  }
  if (input.housing.setting === "rural") out.push({ area: "housing", kind: "rural_equipment", reason: "rural" });
  out.push({ area: "housing", kind: "toolkit", reason: "tools" });
  const seen = new Set<string>();
  return out.filter((r) => (seen.has(r.kind) ? false : (seen.add(r.kind), true)));
}
