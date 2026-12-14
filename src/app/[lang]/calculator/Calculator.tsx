"use client";

import { useMemo, useState, useTransition } from "react";
import { runCalculation } from "@/app/actions";
import type { CalcInput, CalcOutput, Goal } from "@/lib/calc/engine";
import { COUNTRY_DATA_KEYS, unitLabel, type DataKey, type MethodParams } from "@/lib/calc/params";
import type { CountryData } from "@/lib/db/schema";
import type { Locale } from "@/lib/i18n/config";
import { getDict } from "@/lib/i18n";
import Results, { type ProductLite } from "./Results";
import { STEP_DATA } from "./steps";
import { DataBadge } from "@/components/badges";

export type CountryOption = {
  code: string;
  name: string;
  currency: string;
  units: "metric" | "imperial";
  data: CountryData;
  regions: { code: string; name: string; data: CountryData }[];
};

const defaultInput = (country?: CountryOption): CalcInput => ({
  country: country?.code ?? "",
  region: undefined,
  currency: country?.currency ?? "EUR",
  costOfLivingMonthly: null,
  adults: 2,
  children: 0,
  dependents: 0,
  housing: { tenure: "own", setting: "rural", housingCostMonthly: null, hasLand: true, plotM2: 500, roofM2: 100, needsLand: false, landToBuyM2: 0, improvementsBudget: 0 },
  energy: { current: "grid", monthlyKwh: null, existingKwp: 0, existingBatteryKwh: 0, hasGenerator: false },
  water: { sources: ["municipal"], monthlyM3: null, ownSharePct: 0, existingTankM3: 0 },
  food: { current: "conventional", currentOwnPct: 0, existingGardenM2: 0, hasAnimals: false, hasPreservation: false },
  goal: "50",
  overrides: {},
});

export default function Calculator({
  lang,
  countries,
  products,
  params,
  initial,
  prefill,
}: {
  lang: Locale;
  countries: CountryOption[];
  products: ProductLite[];
  params: MethodParams;
  initial: { id: string; input: CalcInput; output: CalcOutput } | null;
  prefill?: { country?: string; adults?: number; children?: number };
}) {
  const d = getDict(lang);
  const c = d.calc;
  const defaultCountry =
    countries.find((x) => x.code === prefill?.country) ?? countries.find((x) => x.code === (lang === "es" ? "ES" : "US")) ?? countries[0];
  const hasPrefill = !initial && prefill?.country !== undefined && defaultCountry?.code === prefill.country;
  const [input, setInput] = useState<CalcInput>(
    initial?.input ?? {
      ...defaultInput(defaultCountry),
      ...(hasPrefill && prefill?.adults !== undefined ? { adults: prefill.adults } : {}),
      ...(hasPrefill && prefill?.children !== undefined ? { children: prefill.children } : {}),
    },
  );
  const [step, setStep] = useState(0);
  const [result, setResult] = useState<{ id: string; output: CalcOutput } | null>(initial ? { id: initial.id, output: initial.output } : null);
  const [error, setError] = useState<string | null>(null);
  const [pending, start] = useTransition();

  const country = countries.find((x) => x.code === input.country);
  const region = country?.regions.find((r) => r.code === input.region);
  const total = c.steps.length;

  const set = <K extends keyof CalcInput>(k: K, v: CalcInput[K]) => setInput((p) => ({ ...p, [k]: v }));
  const setIn = <S extends "housing" | "energy" | "water" | "food">(s: S, patch: Partial<CalcInput[S]>) =>
    setInput((p) => ({ ...p, [s]: { ...p[s], ...patch } }));

  const submit = () => {
    setError(null);
    start(async () => {
      const r = await runCalculation(input, lang);
      if (!r.ok) {
        setError(r.error);
        return;
      }
      setResult({ id: r.id, output: r.output });
      const url = new URL(window.location.href);
      url.searchParams.set("r", r.id);
      window.history.replaceState(null, "", url);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  };

  if (result && country) {
    return (
      <Results
        lang={lang}
        input={input}
        output={result.output}
        resultId={result.id}
        country={country}
        products={products}
        onEdit={(s) => {
          setResult(null);
          setStep(s ?? 0);
        }}
        onRestart={() => {
          setResult(null);
          setInput(defaultInput(country));
          setStep(0);
        }}
      />
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[260px_1fr]">
      {/* Progreso */}
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <p className="font-display text-[15px] font-semibold text-ink-muted">{c.stepOf.replace("{n}", String(step + 1)).replace("{total}", String(total))}</p>
        <div className="mt-3 flex gap-1.5 lg:hidden" aria-hidden>
          {c.steps.map((s, i) => (
            <span key={s} className={`h-2 flex-1 rounded-sm ${i <= step ? "bg-forest" : "bg-sand-300"}`} />
          ))}
        </div>
        <ol className="relative mt-4 hidden lg:block">
          <span className="absolute top-5 bottom-5 left-[29px] border-l-[3px] border-dashed border-sand-300" aria-hidden />
          {c.steps.map((s, i) => (
            <li key={s} className="relative">
              <button
                onClick={() => setStep(i)}
                aria-current={i === step ? "step" : undefined}
                className={`lift-sm flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left font-display text-[16px] font-semibold hover:bg-sand ${i === step ? "text-forest" : i < step ? "text-forest/85" : "text-ink-muted"}`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[14px] font-bold ring-4 ring-white ${i === step ? "bg-forest text-sand" : i < step ? "bg-leaf text-white" : "bg-sand-200 text-ink-muted"}`}
                >
                  {i < step ? <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M3.5 8.5l3 3 6-6.5" /></svg> : i + 1}
                </span>
                <span className={i === step ? "underline decoration-leaf decoration-2 underline-offset-[6px]" : ""}>{s}</span>
              </button>
            </li>
          ))}
        </ol>
      </aside>

      <div className="card p-6 sm:p-10">
        <h2 className="text-[2rem] leading-tight font-bold">{c.steps[step]}</h2>
        <div className="mt-8 space-y-7">
          {step === 0 && (
            <>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={c.location.country}>
                  <select
                    className="input"
                    value={input.country}
                    onChange={(e) => {
                      const nc = countries.find((x) => x.code === e.target.value);
                      setInput((p) => ({ ...p, country: e.target.value, region: undefined, currency: nc?.currency ?? p.currency }));
                    }}
                  >
                    {countries.map((x) => (
                      <option key={x.code} value={x.code}>
                        {x.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={c.location.region}>
                  <select className="input" value={input.region ?? ""} onChange={(e) => set("region", e.target.value || undefined)} disabled={!country?.regions.length}>
                    <option value="">{c.location.regionNone}</option>
                    {country?.regions.map((r) => (
                      <option key={r.code} value={r.code}>
                        {r.name}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label={c.location.currency}>
                  <input className="input bg-sand/50" value={country?.currency ?? ""} readOnly />
                </Field>
                <Field label={c.location.costOfLiving} help={c.location.costOfLivingHelp}>
                  <NumInput value={input.costOfLivingMonthly ?? null} onChange={(v) => set("costOfLivingMonthly", v)} suffix={country?.currency} />
                </Field>
              </div>
              <p className="text-xs text-ink-muted">{c.location.noCountry}</p>
            </>
          )}

          {step === 1 && (
            <>
              <div className="grid gap-5 sm:grid-cols-3">
                <Stepper label={c.household.adults} value={input.adults} min={1} onChange={(v) => set("adults", v)} />
                <Stepper label={c.household.children} value={input.children} min={0} onChange={(v) => set("children", v)} />
                <Stepper label={c.household.dependents} value={input.dependents} min={0} onChange={(v) => set("dependents", v)} />
              </div>
              <p className="help">{c.household.help}</p>
            </>
          )}

          {step === 2 && (
            <>
              <Choice
                label={c.housing.tenure}
                value={input.housing.tenure}
                onChange={(v) => setIn("housing", { tenure: v as "own" | "rent" })}
                options={[
                  { v: "own", l: c.housing.own },
                  { v: "rent", l: c.housing.rent },
                ]}
              />
              <Choice
                label={c.housing.setting}
                value={input.housing.setting}
                onChange={(v) => setIn("housing", { setting: v as "rural" | "urban" })}
                options={[
                  { v: "rural", l: c.housing.rural },
                  { v: "urban", l: c.housing.urban },
                ]}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={c.housing.housingCost} help={c.housing.housingCostHelp}>
                  <NumInput value={input.housing.housingCostMonthly ?? null} onChange={(v) => setIn("housing", { housingCostMonthly: v })} suffix={country?.currency} />
                </Field>
                <Field label={c.housing.roofM2} help={c.housing.roofHelp}>
                  <NumInput value={input.housing.roofM2} onChange={(v) => setIn("housing", { roofM2: v ?? 0 })} suffix="m²" />
                </Field>
              </div>
              <Toggle label={c.housing.hasLand} checked={input.housing.hasLand} onChange={(v) => setIn("housing", { hasLand: v, plotM2: v ? input.housing.plotM2 : 0 })} />
              {input.housing.hasLand && (
                <Field label={c.housing.plotM2}>
                  <NumInput value={input.housing.plotM2} onChange={(v) => setIn("housing", { plotM2: v ?? 0 })} suffix="m²" />
                </Field>
              )}
              <Toggle label={c.housing.needsLand} checked={input.housing.needsLand} onChange={(v) => setIn("housing", { needsLand: v })} />
              {input.housing.needsLand && (
                <Field label={c.housing.landToBuyM2}>
                  <NumInput value={input.housing.landToBuyM2} onChange={(v) => setIn("housing", { landToBuyM2: v ?? 0 })} suffix="m²" />
                </Field>
              )}
              <Field label={c.housing.improvements} help={c.housing.improvementsHelp}>
                <NumInput value={input.housing.improvementsBudget} onChange={(v) => setIn("housing", { improvementsBudget: v ?? 0 })} suffix={country?.currency} />
              </Field>
            </>
          )}

          {step === 3 && (
            <>
              <Choice
                label={c.energy.current}
                value={input.energy.current}
                onChange={(v) => setIn("energy", { current: v as CalcInput["energy"]["current"] })}
                options={(["grid", "solar_partial", "solar_full"] as const).map((v) => ({ v, l: c.energy[v] }))}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={c.energy.monthlyKwh} help={c.energy.monthlyKwhHelp} required>
                  <NumInput value={input.energy.monthlyKwh} onChange={(v) => setIn("energy", { monthlyKwh: v })} suffix="kWh" />
                </Field>
                {input.energy.current !== "grid" && (
                  <>
                    <Field label={c.energy.existingKwp}>
                      <NumInput value={input.energy.existingKwp} onChange={(v) => setIn("energy", { existingKwp: v ?? 0 })} suffix="kWp" />
                    </Field>
                    <Field label={c.energy.existingBattery}>
                      <NumInput value={input.energy.existingBatteryKwh} onChange={(v) => setIn("energy", { existingBatteryKwh: v ?? 0 })} suffix="kWh" />
                    </Field>
                  </>
                )}
              </div>
              <Toggle label={c.energy.hasGenerator} checked={input.energy.hasGenerator} onChange={(v) => setIn("energy", { hasGenerator: v })} />
            </>
          )}

          {step === 4 && (
            <>
              <fieldset>
                <legend className="label">{c.water.sources}</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(["municipal", "well", "rain", "filtration", "tanks"] as const).map((s) => (
                    <label key={s} className="option">
                      <input
                        type="checkbox"
                        className="mt-0.5 h-4 w-4 accent-forest"
                        checked={input.water.sources.includes(s)}
                        onChange={(e) =>
                          setIn("water", {
                            sources: e.target.checked ? [...input.water.sources, s] : input.water.sources.filter((x) => x !== s),
                          })
                        }
                      />
                      <span className="text-sm font-medium">{c.water[s]}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label={c.water.monthlyM3} help={c.water.monthlyM3Help}>
                  <NumInput value={input.water.monthlyM3} onChange={(v) => setIn("water", { monthlyM3: v })} suffix="m³" />
                </Field>
                {input.water.sources.includes("municipal") && (
                  <Field label={c.water.ownShare}>
                    <NumInput value={input.water.ownSharePct} onChange={(v) => setIn("water", { ownSharePct: Math.min(100, v ?? 0) })} suffix="%" />
                  </Field>
                )}
                {input.water.sources.includes("tanks") && (
                  <Field label={c.water.existingTank}>
                    <NumInput value={input.water.existingTankM3} onChange={(v) => setIn("water", { existingTankM3: v ?? 0 })} suffix="m³" />
                  </Field>
                )}
              </div>
            </>
          )}

          {step === 5 && (
            <>
              <Choice
                label={c.food.current}
                value={input.food.current}
                onChange={(v) => setIn("food", { current: v as CalcInput["food"]["current"] })}
                options={(["conventional", "partial_garden", "full_garden"] as const).map((v) => ({ v, l: c.food[v] }))}
              />
              {input.food.current !== "conventional" && (
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={c.food.ownPct}>
                    <NumInput value={input.food.currentOwnPct} onChange={(v) => setIn("food", { currentOwnPct: Math.min(100, v ?? 0) })} suffix="%" />
                  </Field>
                  <Field label={c.food.existingGarden}>
                    <NumInput value={input.food.existingGardenM2} onChange={(v) => setIn("food", { existingGardenM2: v ?? 0 })} suffix="m²" />
                  </Field>
                </div>
              )}
              <Toggle label={c.food.hasAnimals} checked={input.food.hasAnimals} onChange={(v) => setIn("food", { hasAnimals: v })} />
              <Toggle label={c.food.hasPreservation} checked={input.food.hasPreservation} onChange={(v) => setIn("food", { hasPreservation: v })} />
            </>
          )}

          {step === 6 && (
            <fieldset>
              <legend className="label">{c.goal.title}</legend>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {(
                  [
                    ["reduce", c.goal.reduce, c.goal.reduceDesc],
                    ["25", c.goal.g25, c.goal.g25Desc],
                    ["50", c.goal.g50, c.goal.g50Desc],
                    ["75", c.goal.g75, c.goal.g75Desc],
                    ["100", c.goal.g100, c.goal.g100Desc],
                  ] as [Goal, string, string][]
                ).map(([v, l, desc]) => (
                  <label key={v} className="option flex-col !gap-1">
                    <input type="radio" name="goal" className="sr-only" checked={input.goal === v} onChange={() => set("goal", v)} />
                    <span className="font-display text-lg font-bold text-forest">{l}</span>
                    <span className="text-xs text-ink-muted">{desc}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          )}

          {country && STEP_DATA[step] && (
            <ReferenceData lang={lang} keys={STEP_DATA[step]} country={country} region={region} input={input} setInput={setInput} />
          )}
        </div>

        {error && <p className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{d.quote.errors.generic} ({error})</p>}

        <div className="mt-10 flex items-center justify-between border-t border-sand-200 pt-6">
          <button className="btn-secondary" onClick={() => setStep((s) => Math.max(0, s - 1))} disabled={step === 0}>
            ← {d.common.previous}
          </button>
          {step < total - 1 ? (
            <button className="btn-primary" onClick={() => setStep((s) => s + 1)} disabled={!input.country}>
              {d.common.next}
            </button>
          ) : (
            <button className="btn-primary" onClick={submit} disabled={pending || !input.country}>
              {pending ? c.calculating : c.calculate}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Datos de referencia editables ─────────────────────────────────────
function ReferenceData({
  lang,
  keys,
  country,
  region,
  input,
  setInput,
}: {
  lang: Locale;
  keys: DataKey[];
  country: CountryOption;
  region?: CountryOption["regions"][number];
  input: CalcInput;
  setInput: React.Dispatch<React.SetStateAction<CalcInput>>;
}) {
  const d = getDict(lang);
  const meta = useMemo(() => Object.fromEntries(COUNTRY_DATA_KEYS.map((k) => [k.key, k])), []);
  return (
    <details className="group rounded-xl bg-sand/70 p-5" open={keys.some((k) => !(region?.data[k] ?? country.data[k])?.value)}>
      <summary className="flex cursor-pointer list-none items-center justify-between font-display font-bold text-forest">
        {d.calc.manual.title}
        <span className="text-xs font-normal text-ink-muted group-open:hidden">▾</span>
      </summary>
      <p className="mt-1 text-xs text-ink-muted">{d.calc.manual.help}</p>
      <div className="mt-4 space-y-3">
        {keys.map((k) => {
          const dp = region?.data[k] ?? country.data[k];
          const has = dp && dp.value !== null && dp.status !== "missing";
          const unit = unitLabel(meta[k].unit, country.currency, lang);
          const override = input.overrides[k];
          return (
            <div key={k} className="grid items-center gap-2 rounded-xl bg-white p-3 sm:grid-cols-[1fr_auto_200px]">
              <div>
                <p className="text-sm font-medium">{meta[k][lang]}</p>
                {has && dp?.source && <p className="text-[11px] text-ink-muted">{dp.source}{dp.updatedAt ? ` · ${dp.updatedAt}` : ""}</p>}
              </div>
              <div className="text-right text-sm">
                {override !== undefined ? (
                  <DataBadge status="user" label={d.dataStatus.user} />
                ) : has ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="font-semibold tabular-nums">{dp!.value} {unit}</span>
                    <DataBadge status={dp!.status === "verified" ? "verified" : "estimate"} label={d.dataStatus[dp!.status as "verified" | "estimate"]} />
                  </span>
                ) : (
                  <DataBadge status="missing" label={d.dataStatus.missing} />
                )}
              </div>
              <NumInput
                ariaLabel={meta[k][lang]}
                value={override ?? null}
                placeholder={has ? d.calc.manual.useMine : d.calc.manual.placeholderMissing}
                suffix={unit}
                onChange={(v) =>
                  setInput((p) => {
                    const o = { ...p.overrides };
                    if (v === null) delete o[k];
                    else o[k] = v;
                    return { ...p, overrides: o };
                  })
                }
              />
            </div>
          );
        })}
      </div>
    </details>
  );
}

// ── Controles ─────────────────────────────────────────────────────────
function Field({ label, help, required, children }: { label: string; help?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">
        {label} {required && <span className="text-rose-600">*</span>}
      </span>
      {children}
      {help && <span className="help block">{help}</span>}
    </label>
  );
}

function NumInput({ value, onChange, suffix, placeholder, ariaLabel }: { value: number | null; onChange: (v: number | null) => void; suffix?: string; placeholder?: string; ariaLabel?: string }) {
  return (
    <div className="relative">
      <input
        className={`input ${suffix ? "pr-20" : ""}`}
        type="number"
        aria-label={ariaLabel}
        inputMode="decimal"
        min={0}
        step="any"
        value={value ?? ""}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value === "" ? null : Math.max(0, Number(e.target.value)))}
      />
      {suffix && <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-ink-muted">{suffix}</span>}
    </div>
  );
}

function Stepper({ label, value, min, onChange }: { label: string; value: number; min: number; onChange: (v: number) => void }) {
  return (
    <div className="rounded-xl border border-sand-300 p-4">
      <p className="text-sm font-semibold text-forest">{label}</p>
      <div className="mt-3 flex items-center justify-between">
        <button className="lift-sm h-11 w-11 rounded-lg bg-sand text-xl font-bold text-forest hover:bg-sand-200" onClick={() => onChange(Math.max(min, value - 1))} aria-label={`${label} −1`}>
          −
        </button>
        <span className="font-display text-3xl font-bold text-forest" aria-live="polite">{value}</span>
        <button className="lift-sm h-11 w-11 rounded-lg bg-sand text-xl font-bold text-forest hover:bg-sand-200" onClick={() => onChange(Math.min(20, value + 1))} aria-label={`${label} +1`}>
          +
        </button>
      </div>
    </div>
  );
}

function Choice({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) {
  return (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className={`grid gap-3 ${options.length === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {options.map((o) => (
          <label key={o.v} className="option items-center">
            <input type="radio" className="h-4 w-4 accent-forest" checked={value === o.v} onChange={() => onChange(o.v)} />
            <span className="text-sm font-medium">{o.l}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 rounded-xl border border-sand-300 px-4 py-3">
      <span className="text-sm font-medium">{label}</span>
      <span className="relative">
        <input type="checkbox" className="peer sr-only" checked={checked} onChange={(e) => onChange(e.target.checked)} />
        <span className="block h-6 w-11 rounded-full bg-sand-300 transition peer-checked:bg-leaf" />
        <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition peer-checked:translate-x-5" />
      </span>
    </label>
  );
}
