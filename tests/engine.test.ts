import { test } from "node:test";
import assert from "node:assert/strict";
import { calculate, recommendedKinds, type CalcInput } from "../src/lib/calc/engine";
import type { CountryData } from "../src/lib/db/schema";

// Valores de PRUEBA (no son datos reales de ningún país).
const dp = (value: number) => ({ value, status: "estimate" as const, source: "test" });
const testCountry: CountryData = {
  electricityPricePerKwh: dp(0.2),
  pvYieldKwhPerKwp: dp(1500),
  pvInstalledCostPerKwp: dp(1000),
  batteryCostPerKwh: dp(500),
  generatorCost: dp(1000),
  waterPricePerM3: dp(2),
  annualRainfallMm: dp(600),
  rainTankCostPerM3: dp(200),
  filtrationSystemCost: dp(400),
  wellCost: dp(5000),
  foodPerAdultMonthly: dp(200),
  costOfLivingPerAdult: dp(800),
  netWageMonthly: dp(1500),
  gardenSetupCostPerM2: dp(5),
  greenhouseCost: dp(1000),
  chickenCoopCost: dp(400),
  preservationEquipmentCost: dp(600),
  baseToolkitCost: dp(500),
  ruralLandPricePerM2: dp(2),
};

const base: CalcInput = {
  country: "XX",
  currency: "EUR",
  adults: 2,
  children: 1,
  dependents: 0,
  housing: { tenure: "own", setting: "rural", housingCostMonthly: 0, hasLand: true, plotM2: 1000, roofM2: 100, needsLand: false, landToBuyM2: 0, improvementsBudget: 0 },
  energy: { current: "grid", monthlyKwh: 300, existingKwp: 0, existingBatteryKwh: 0, hasGenerator: false },
  water: { sources: ["municipal"], monthlyM3: 10, ownSharePct: 0, existingTankM3: 0 },
  food: { current: "conventional", currentOwnPct: 0, existingGardenM2: 0, hasAnimals: false, hasPreservation: false },
  goal: "50",
  overrides: {},
};

test("escala OCDE y personas", () => {
  const r = calculate(base, testCountry);
  assert.equal(r.persons, 3);
  assert.ok(Math.abs(r.equivalentAdults - 1.8) < 1e-9);
});

test("energía: dimensionado solar equilibrado al 50 %", () => {
  const r = calculate(base, testCountry).scenarios.balanced;
  // 3600 kWh/año * 0.5 / 1500 = 1.2 kWp
  assert.ok(Math.abs(r.sizing.pvKwpNew - 1.2) < 1e-9);
  assert.ok(r.sizing.batteryKwhNew > 0);
  assert.equal(r.coverage.energy, 0.5);
  assert.ok(Math.abs((r.monthlyBefore.energy ?? 0) - 60) < 1e-9);
  assert.ok(Math.abs((r.monthlyAfter.energy ?? 0) - 30) < 1e-9);
});

test("económico sin batería limita el autoconsumo", () => {
  const r = calculate(base, testCountry).scenarios.economic;
  assert.equal(r.sizing.batteryKwhNew, 0);
  assert.equal(r.coverage.energy, 0.35);
});

test("datos faltantes no se inventan", () => {
  const { pvInstalledCostPerKwp: _, ...partial } = testCountry;
  const r = calculate(base, partial).scenarios.balanced;
  assert.equal(r.investment.energy, null);
  assert.equal(r.investment.total, null);
  assert.ok(r.missing.includes("pvInstalledCostPerKwp"));
});

test("valores del usuario tienen prioridad", () => {
  const r = calculate({ ...base, overrides: { electricityPricePerKwh: 0.4 } }, testCountry);
  assert.equal(r.data.electricityPricePerKwh?.status, "user");
  assert.ok(Math.abs((r.scenarios.balanced.monthlyBefore.energy ?? 0) - 120) < 1e-9);
});

test("ahorro, amortización e ingreso recomendado coherentes", () => {
  const r = calculate(base, testCountry).scenarios.balanced;
  assert.ok((r.savingsMonthly ?? 0) > 0);
  assert.ok(r.paybackYears !== null && r.paybackYears > 0);
  assert.ok((r.recommendedIncome.sustain ?? 0) > (r.monthlyAfter.total ?? 0));
  assert.ok((r.monthlyAfter.total ?? 0) < (r.monthlyBefore.total ?? 0) + (r.monthlyAfter.maintenance ?? 0));
});

test("completo al 100 % añade generador y supera al equilibrado", () => {
  const r = calculate({ ...base, goal: "100" }, testCountry).scenarios;
  assert.equal(r.complete.sizing.generator, true);
  assert.ok((r.complete.investment.total ?? 0) > (r.balanced.investment.total ?? 0));
  assert.ok((r.complete.coverage.overall ?? 0) >= (r.balanced.coverage.overall ?? 0));
});

test("terreno insuficiente limita el huerto", () => {
  const r = calculate({ ...base, goal: "100", housing: { ...base.housing, plotM2: 20 } }, testCountry).scenarios.complete;
  assert.ok(r.sizing.gardenM2 <= 20);
  assert.ok(r.notes.includes("garden_limited_by_land"));
});

test("recomendaciones de producto", () => {
  const input = { ...base, goal: "100" as const };
  const kinds = recommendedKinds(calculate(input, testCountry).scenarios.complete, input).map((k) => k.kind);
  for (const k of ["solar_panel", "battery", "generator", "water_tank", "seeds", "greenhouse"]) assert.ok(kinds.includes(k), k);
});
