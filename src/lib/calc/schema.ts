import { z } from "zod";
import { COUNTRY_DATA_KEYS } from "./params";

const num = (min = 0, max = 1e9) => z.coerce.number().min(min).max(max);
const optNum = (max = 1e9) => z.union([z.null(), z.coerce.number().min(0).max(max)]).optional().default(null);

export const calcInputSchema = z.object({
  country: z.string().length(2),
  region: z.string().max(80).optional(),
  currency: z.string().length(3),
  costOfLivingMonthly: optNum(),
  adults: num(1, 20),
  children: num(0, 20),
  dependents: num(0, 20),
  housing: z.object({
    tenure: z.enum(["own", "rent"]),
    setting: z.enum(["rural", "urban"]),
    housingCostMonthly: optNum(),
    hasLand: z.boolean(),
    plotM2: num(0, 1e8),
    roofM2: num(0, 1e6),
    needsLand: z.boolean(),
    landToBuyM2: num(0, 1e8),
    improvementsBudget: num(0, 1e9),
  }),
  energy: z.object({
    current: z.enum(["grid", "solar_partial", "solar_full"]),
    monthlyKwh: optNum(1e6),
    existingKwp: num(0, 1e4),
    existingBatteryKwh: num(0, 1e5),
    hasGenerator: z.boolean(),
  }),
  water: z.object({
    sources: z.array(z.enum(["municipal", "well", "rain", "filtration", "tanks"])).max(5),
    monthlyM3: optNum(1e5),
    ownSharePct: num(0, 100),
    existingTankM3: num(0, 1e5),
  }),
  food: z.object({
    current: z.enum(["conventional", "partial_garden", "full_garden"]),
    currentOwnPct: num(0, 100),
    existingGardenM2: num(0, 1e8),
    hasAnimals: z.boolean(),
    hasPreservation: z.boolean(),
  }),
  goal: z.enum(["reduce", "25", "50", "75", "100"]),
  overrides: z.partialRecord(z.enum(COUNTRY_DATA_KEYS.map((k) => k.key) as [string, ...string[]]), z.number().min(0).max(1e9)).default({}),
});
