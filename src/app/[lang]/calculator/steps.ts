import type { DataKey } from "@/lib/calc/params";

/** Qué datos de referencia se muestran/editan en cada paso. */
export const STEP_DATA: Record<number, DataKey[]> = {
  0: ["costOfLivingPerAdult", "netWageMonthly"],
  2: ["rentMonthly", "ruralLandPricePerM2"],
  3: ["electricityPricePerKwh", "pvYieldKwhPerKwp", "pvInstalledCostPerKwp", "batteryCostPerKwh", "generatorCost"],
  4: ["waterPricePerM3", "annualRainfallMm", "rainTankCostPerM3", "filtrationSystemCost", "wellCost"],
  5: ["foodPerAdultMonthly", "gardenSetupCostPerM2", "greenhouseCost", "chickenCoopCost", "preservationEquipmentCost", "baseToolkitCost"],
};
export const stepForKey = (k: string) => Number(Object.entries(STEP_DATA).find(([, ks]) => (ks as string[]).includes(k))?.[0] ?? 0);
export const STEP_FOR_INPUT: Record<string, number> = { monthlyKwh: 3, costOfLiving: 0, housingCost: 2 };

