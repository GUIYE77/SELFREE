import { test } from "node:test";
import assert from "node:assert/strict";
import { calcInputSchema } from "../src/lib/calc/schema";

const input = {
  country: "ES", region: undefined, currency: "EUR", costOfLivingMonthly: 1800, adults: 2, children: 1, dependents: 0,
  housing: { tenure: "own", setting: "rural", housingCostMonthly: null, hasLand: true, plotM2: 500, roofM2: 100, needsLand: false, landToBuyM2: 0, improvementsBudget: 0 },
  energy: { current: "grid", monthlyKwh: 300, existingKwp: 0, existingBatteryKwh: 0, hasGenerator: false },
  water: { sources: ["municipal"], monthlyM3: null, ownSharePct: 0, existingTankM3: 0 },
  food: { current: "conventional", currentOwnPct: 0, existingGardenM2: 0, hasAnimals: false, hasPreservation: false },
  goal: "75", overrides: { electricityPricePerKwh: 0.2 },
};

test("schema acepta entrada válida con overrides parciales", () => {
  const r = calcInputSchema.safeParse(input);
  assert.ok(r.success, JSON.stringify(r.error?.issues));
});
test("schema rechaza claves de override desconocidas", () => {
  assert.equal(calcInputSchema.safeParse({ ...input, overrides: { hack: 1 } }).success, false);
});
test("schema rechaza valores negativos", () => {
  assert.equal(calcInputSchema.safeParse({ ...input, adults: -1 }).success, false);
});
