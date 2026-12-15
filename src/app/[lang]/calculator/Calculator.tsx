"use client";

import { useMemo, useState, useTransition } from "react";
import { runCalculation } from "@/app/actions";
import type { CalcInput, CalcOutput, Goal } from "@/lib/calc/engine";
import { COUNTRY_DATA_KEYS, unitLabel, type DataKey, type MethodParams } from "@/lib/calc/params";
import type { CountryData } from "@/lib/db/schema";
import { INTL_LOCALE, L, LOCALE_META, currencySymbol, type Locale } from "@/lib/i18n/config";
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
  housing: { tenure: "own", setting: "rural", housingCostMonthly: null, hasLand: true, plotM2: 1000, roofM2: 100, needsLand: false, landToBuyM2: 0, improvementsBudget: 0 },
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
    countries.find((x) => x.code === prefill?.country) ?? countries.find((x) => x.code === LOCALE_META[lang].defaultCountry) ?? countries[0];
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
  // La factura se puede indicar en dinero o en kWh; el motor siempre recibe kWh.
  const [billMode, setBillMode] = useState<"money" | "kwh">(initial ? "kwh" : "money");
  const [billMoney, setBillMoney] = useState<number | null>(null);
  const [detailsOpen, setDetailsOpen] = useState(false);

  const country = countries.find((x) => x.code === input.country);
  const region = country?.regions.find((r) => r.code === input.region);
  const total = c.steps.length;
  const s = c.simple;

  const set = <K extends keyof CalcInput>(k: K, v: CalcInput[K]) => setInput((p) => ({ ...p, [k]: v }));
  const setIn = <S extends "housing" | "energy" | "water" | "food">(sec: S, patch: Partial<CalcInput[S]>) =>
    setInput((p) => ({ ...p, [sec]: { ...p[sec], ...patch } }));

  // Precio de la luz: el tuyo si lo has puesto, si no el de la región o el país.
  const refPrice = (() => {
    const o = input.overrides.electricityPricePerKwh;
    if (typeof o === "number" && o > 0) return o;
    const dp = region?.data.electricityPricePerKwh ?? country?.data.electricityPricePerKwh;
    return dp && dp.value !== null && dp.status !== "missing" && dp.value > 0 ? dp.value : null;
  })();
  const kwhFromBill = billMode === "money" && billMoney !== null && refPrice ? Math.round(billMoney / refPrice) : null;
  const effectiveKwh = billMode === "money" ? kwhFromBill : input.energy.monthlyKwh;
  const canContinue = step !== 1 || (effectiveKwh !== null && effectiveKwh > 0);

  const landLevel = !input.housing.hasLand ? "none" : input.housing.plotM2 <= 200 ? "small" : input.housing.plotM2 <= 2500 ? "medium" : "large";
  const setLand = (lv: "none" | "small" | "medium" | "large") =>
    setIn("housing", lv === "none" ? { hasLand: false, plotM2: 0 } : { hasLand: true, plotM2: lv === "small" ? 100 : lv === "medium" ? 1000 : 5000 });

  const submit = () => {
    setError(null);
    const finalInput: CalcInput = { ...input, energy: { ...input.energy, monthlyKwh: effectiveKwh } };
    setInput(finalInput);
    if (billMode === "money" && effectiveKwh !== null) setBillMode("kwh");
    start(async () => {
      const r = await runCalculation(finalInput, lang);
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
        onEdit={(st, details) => {
          setResult(null);
          setDetailsOpen(!!details);
          setStep(st ?? 0);
        }}
        onRestart={() => {
          setResult(null);
          setInput(defaultInput(country));
          setBillMode("money");
          setBillMoney(null);
          setStep(0);
        }}
      />
    );
  }

  const fmtPrice = (n: number) => `${n.toLocaleString(INTL_LOCALE[lang], { maximumFractionDigits: 3 })} ${currencySymbol(country?.currency, lang)}/kWh`;

  return (
    <div className="mx-auto max-w-3xl">
      {/* Progreso */}
      <ol className="mb-6 grid grid-cols-3 gap-2" aria-label={c.stepOf.replace("{n}", String(step + 1)).replace("{total}", String(total))}>
        {c.steps.map((label, i) => (
          <li key={label}>
            <button
              type="button"
              onClick={() => (i < step || canContinue ? setStep(i) : undefined)}
              aria-current={i === step ? "step" : undefined}
              className="group flex w-full flex-col items-start gap-2 text-left"
            >
              <span className={`h-2 w-full rounded-sm transition-colors ${i <= step ? "bg-forest" : "bg-sand-300"}`} />
              <span className={`font-display text-[15px] font-semibold ${i === step ? "text-forest" : "text-ink-muted group-hover:text-forest"}`}>
                {i + 1}. {label}
              </span>
            </button>
          </li>
        ))}
      </ol>

      <div className="card p-6 sm:p-10">
        <div className="space-y-8">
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
              </div>

              <Question title={s.household}>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Stepper label={c.household.adults} value={input.adults} min={1} onChange={(v) => set("adults", v)} />
                  <Stepper label={c.household.children} value={input.children} min={0} onChange={(v) => set("children", v)} />
                </div>
              </Question>

              <Question title={s.home}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Pills
                    value={input.housing.tenure}
                    onChange={(v) => setIn("housing", { tenure: v as "own" | "rent" })}
                    options={[
                      { v: "own", l: c.housing.own },
                      { v: "rent", l: c.housing.rent },
                    ]}
                  />
                  <Pills
                    value={input.housing.setting}
                    onChange={(v) => setIn("housing", { setting: v as "rural" | "urban" })}
                    options={[
                      { v: "rural", l: c.housing.rural },
                      { v: "urban", l: c.housing.urban },
                    ]}
                  />
                </div>
              </Question>

              <Question title={s.land} help={landLevel !== "none" ? s.landNote : undefined}>
                <Cards
                  value={landLevel}
                  onChange={(v) => setLand(v as "none" | "small" | "medium" | "large")}
                  options={[
                    { v: "none", l: s.landNone },
                    { v: "small", l: s.landSmall, h: s.landSmallHint },
                    { v: "medium", l: s.landMedium, h: s.landMediumHint },
                    { v: "large", l: s.landLarge, h: s.landLargeHint },
                  ]}
                />
              </Question>

              <Advanced title={s.advanced} help={s.advancedHelp} open={detailsOpen}>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label={c.household.dependents}>
                    <NumInput value={input.dependents} onChange={(v) => set("dependents", Math.min(20, v ?? 0))} />
                  </Field>
                  <Field label={c.location.costOfLiving} help={c.location.costOfLivingHelp}>
                    <NumInput value={input.costOfLivingMonthly ?? null} onChange={(v) => set("costOfLivingMonthly", v)} suffix={currencySymbol(country?.currency, lang)} />
                  </Field>
                  <Field label={c.housing.housingCost} help={c.housing.housingCostHelp}>
                    <NumInput value={input.housing.housingCostMonthly ?? null} onChange={(v) => setIn("housing", { housingCostMonthly: v })} suffix={currencySymbol(country?.currency, lang)} />
                  </Field>
                  <Field label={c.housing.roofM2} help={c.housing.roofHelp}>
                    <NumInput value={input.housing.roofM2} onChange={(v) => setIn("housing", { roofM2: v ?? 0 })} suffix="m²" />
                  </Field>
                  {input.housing.hasLand && (
                    <Field label={c.housing.plotM2}>
                      <NumInput value={input.housing.plotM2} onChange={(v) => setIn("housing", { plotM2: v ?? 0 })} suffix="m²" />
                    </Field>
                  )}
                  <Field label={c.housing.improvements} help={c.housing.improvementsHelp}>
                    <NumInput value={input.housing.improvementsBudget} onChange={(v) => setIn("housing", { improvementsBudget: v ?? 0 })} suffix={currencySymbol(country?.currency, lang)} />
                  </Field>
                </div>
                <Toggle label={c.housing.needsLand} checked={input.housing.needsLand} onChange={(v) => setIn("housing", { needsLand: v })} />
                {input.housing.needsLand && (
                  <Field label={c.housing.landToBuyM2}>
                    <NumInput value={input.housing.landToBuyM2} onChange={(v) => setIn("housing", { landToBuyM2: v ?? 0 })} suffix="m²" />
                  </Field>
                )}
                {country && <ReferenceData lang={lang} keys={STEP_DATA[0]} country={country} region={region} input={input} setInput={setInput} />}
              </Advanced>
              <p className="text-xs text-ink-muted">{c.location.noCountry}</p>
            </>
          )}

          {step === 1 && (
            <>
              <Question title={s.bill}>
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                  <div className="inline-flex shrink-0 rounded-xl bg-sand p-1" role="group">
                    {(["money", "kwh"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={billMode === m}
                        onClick={() => setBillMode(m)}
                        className={`min-h-11 rounded-lg px-4 text-sm font-semibold transition-colors ${billMode === m ? "bg-forest text-sand" : "text-forest hover:bg-sand-200"}`}
                      >
                        {m === "money" ? s.billEuro : s.billKwh}
                      </button>
                    ))}
                  </div>
                  <div className="w-full sm:max-w-xs">
                    {billMode === "money" ? (
                      <NumInput ariaLabel={s.bill} value={billMoney} onChange={setBillMoney} suffix={`${currencySymbol(country?.currency, lang)}/${L(lang, { es: "mes", en: "month", de: "Monat", fr: "mois" })}`} />
                    ) : (
                      <NumInput ariaLabel={s.bill} value={input.energy.monthlyKwh} onChange={(v) => setIn("energy", { monthlyKwh: v })} suffix={`kWh/${L(lang, { es: "mes", en: "month", de: "Monat", fr: "mois" })}`} />
                    )}
                  </div>
                </div>
                <p className="help mt-2">
                  {billMode === "kwh"
                    ? s.billHelpKwh
                    : !refPrice
                      ? s.billNoPrice
                      : kwhFromBill !== null
                        ? s.billConverted.replace("{kwh}", kwhFromBill.toLocaleString(INTL_LOCALE[lang])).replace("{price}", fmtPrice(refPrice))
                        : s.billHelpMoney}
                </p>
              </Question>

              <Question title={s.energyNow}>
                <Pills
                  value={input.energy.current}
                  onChange={(v) => setIn("energy", { current: v as CalcInput["energy"]["current"] })}
                  options={[
                    { v: "grid", l: s.energyNo },
                    { v: "solar_partial", l: s.energySome },
                    { v: "solar_full", l: s.energyFull },
                  ]}
                />
              </Question>

              <Question title={s.waterNow} help={s.waterHint}>
                <div className="flex flex-wrap gap-2">
                  {(["municipal", "well", "rain"] as const).map((src) => {
                    const on = input.water.sources.includes(src);
                    return (
                      <button
                        key={src}
                        type="button"
                        aria-pressed={on}
                        onClick={() => setIn("water", { sources: on ? input.water.sources.filter((x) => x !== src) : [...input.water.sources, src] })}
                        className={`lift-sm min-h-11 rounded-xl border px-4 text-sm font-semibold transition-colors ${on ? "border-forest bg-forest text-sand" : "border-sand-300 bg-white text-forest hover:border-forest"}`}
                      >
                        {c.water[src]}
                      </button>
                    );
                  })}
                </div>
              </Question>

              <Question title={s.foodNow}>
                <Pills
                  value={input.food.current}
                  onChange={(v) => setIn("food", { current: v as CalcInput["food"]["current"] })}
                  options={[
                    { v: "conventional", l: s.foodNone },
                    { v: "partial_garden", l: s.foodSome },
                    { v: "full_garden", l: s.foodMuch },
                  ]}
                />
              </Question>

              <Advanced title={s.advanced} help={s.advancedHelp} open={detailsOpen}>
                <div className="grid gap-5 sm:grid-cols-2">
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
                  <Field label={c.water.monthlyM3} help={c.water.monthlyM3Help}>
                    <NumInput value={input.water.monthlyM3} onChange={(v) => setIn("water", { monthlyM3: v })} suffix="m³" />
                  </Field>
                  {input.water.sources.includes("municipal") && (
                    <Field label={c.water.ownShare}>
                      <NumInput value={input.water.ownSharePct} onChange={(v) => setIn("water", { ownSharePct: Math.min(100, v ?? 0) })} suffix="%" />
                    </Field>
                  )}
                  <Field label={c.water.existingTank}>
                    <NumInput value={input.water.existingTankM3} onChange={(v) => setIn("water", { existingTankM3: v ?? 0 })} suffix="m³" />
                  </Field>
                  {input.food.current !== "conventional" && (
                    <>
                      <Field label={c.food.ownPct}>
                        <NumInput value={input.food.currentOwnPct} onChange={(v) => setIn("food", { currentOwnPct: Math.min(100, v ?? 0) })} suffix="%" />
                      </Field>
                      <Field label={c.food.existingGarden}>
                        <NumInput value={input.food.existingGardenM2} onChange={(v) => setIn("food", { existingGardenM2: v ?? 0 })} suffix="m²" />
                      </Field>
                    </>
                  )}
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Toggle label={c.energy.hasGenerator} checked={input.energy.hasGenerator} onChange={(v) => setIn("energy", { hasGenerator: v })} />
                  <Toggle
                    label={c.water.filtration}
                    checked={input.water.sources.includes("filtration")}
                    onChange={(v) => setIn("water", { sources: v ? [...input.water.sources, "filtration"] : input.water.sources.filter((x) => x !== "filtration") })}
                  />
                  <Toggle label={c.food.hasAnimals} checked={input.food.hasAnimals} onChange={(v) => setIn("food", { hasAnimals: v })} />
                  <Toggle label={c.food.hasPreservation} checked={input.food.hasPreservation} onChange={(v) => setIn("food", { hasPreservation: v })} />
                </div>
                {country && <ReferenceData lang={lang} keys={STEP_DATA[1]} country={country} region={region} input={input} setInput={setInput} />}
              </Advanced>
            </>
          )}

          {step === 2 && (
            <Question title={c.goal.title}>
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
            </Question>
          )}
        </div>

        {error && <p className="mt-6 rounded-xl bg-rose-50 px-4 py-3 text-sm text-rose-700">{d.quote.errors.generic} ({error})</p>}
        {step === 1 && !canContinue && <p className="mt-6 text-sm text-ink-muted">{s.required}</p>}

        <div className="mt-8 flex items-center justify-between border-t border-sand-200 pt-6">
          <button className="btn-secondary" onClick={() => setStep((x) => Math.max(0, x - 1))} disabled={step === 0}>
            {d.common.previous}
          </button>
          {step < total - 1 ? (
            <button className="btn-primary" onClick={() => setStep((x) => x + 1)} disabled={!input.country || !canContinue}>
              {d.common.next}
            </button>
          ) : (
            <button className="btn-primary" onClick={submit} disabled={pending || !input.country || effectiveKwh === null}>
              {pending ? c.calculating : c.calculate}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Bloques de pregunta ───────────────────────────────────────────────
function Question({ title, help, children }: { title: string; help?: string; children: React.ReactNode }) {
  return (
    <fieldset>
      <legend className="mb-3 font-display text-xl font-bold text-forest">{title}</legend>
      {children}
      {help && <p className="help mt-2">{help}</p>}
    </fieldset>
  );
}

function Advanced({ title, help, open, children }: { title: string; help: string; open?: boolean; children: React.ReactNode }) {
  return (
    <details className="group rounded-xl border border-sand-300" open={open}>
      <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-3 font-display font-bold text-forest hover:bg-sand [&::-webkit-details-marker]:hidden">
        {title}
        <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5 shrink-0 transition-transform duration-200 group-open:rotate-180"><path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </summary>
      <div className="space-y-5 px-5 pb-5">
        <p className="help">{help}</p>
        {children}
      </div>
    </details>
  );
}

function Pills({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { v: string; l: string }[] }) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={`lift-sm min-h-11 rounded-xl border px-4 text-sm font-semibold transition-colors ${value === o.v ? "border-forest bg-forest text-sand" : "border-sand-300 bg-white text-forest hover:border-forest"}`}
        >
          {o.l}
        </button>
      ))}
    </div>
  );
}

function Cards({ value, onChange, options }: { value: string; onChange: (v: string) => void; options: { v: string; l: string; h?: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup">
      {options.map((o) => (
        <button
          key={o.v}
          type="button"
          role="radio"
          aria-checked={value === o.v}
          onClick={() => onChange(o.v)}
          className={`lift-sm flex min-h-16 flex-col items-start justify-center rounded-xl border px-4 py-3 text-left transition-colors ${value === o.v ? "border-forest bg-forest text-sand" : "border-sand-300 bg-white text-forest hover:border-forest"}`}
        >
          <span className="text-sm font-semibold">{o.l}</span>
          {o.h && <span className={`text-xs ${value === o.v ? "text-sand/80" : "text-ink-muted"}`}>{o.h}</span>}
        </button>
      ))}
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
          const unit = unitLabel(meta[k].unit, currencySymbol(country.currency, lang), lang);
          const override = input.overrides[k];
          return (
            <div key={k} className="grid items-center gap-2 rounded-xl bg-white p-3 sm:grid-cols-[1fr_auto_200px]">
              <div>
                <p className="text-sm font-medium">{L(lang, meta[k])}</p>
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
                ariaLabel={L(lang, meta[k])}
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
