import type { DataKey } from "@/lib/calc/params";

/** Qué datos de referencia se muestran/editan en cada paso (dentro de «Afinar con más datos»). */
export const STEP_DATA: Record<number, DataKey[]> = {
  0: ["costOfLivingPerAdult", "netWageMonthly", "rentMonthly", "ruralLandPricePerM2"],
  1: [
    "electricityPricePerKwh", "pvYieldKwhPerKwp", "pvInstalledCostPerKwp", "batteryCostPerKwh", "generatorCost",
    "waterPricePerM3", "annualRainfallMm", "rainTankCostPerM3", "filtrationSystemCost", "wellCost",
    "foodPerAdultMonthly", "gardenSetupCostPerM2", "greenhouseCost", "chickenCoopCost", "preservationEquipmentCost", "baseToolkitCost",
  ],
};
export const stepForKey = (k: string) => Number(Object.entries(STEP_DATA).find(([, ks]) => (ks as string[]).includes(k))?.[0] ?? 0);
export const STEP_FOR_INPUT: Record<string, number> = { monthlyKwh: 1, costOfLiving: 0, housingCost: 0 };
