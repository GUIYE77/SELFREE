"use client";

import Link from "next/link";
import { useState } from "react";
import { recommendedKinds, type CalcInput, type CalcOutput, type ScenarioId, type ScenarioResult } from "@/lib/calc/engine";
import { COUNTRY_DATA_KEYS, METHOD_PARAM_LABELS, unitLabel, type MethodParams } from "@/lib/calc/params";
import { L, path, type Locale } from "@/lib/i18n/config";
import { fmtDate, fmtMoney, fmtNum, fmtPct, getDict, t } from "@/lib/i18n";
import type { CountryOption } from "./Calculator";
import { STEP_FOR_INPUT, stepForKey } from "./steps";
import { DataBadge } from "@/components/badges";

export type ProductLite = {
  id: number;
  slug: string;
  area: string;
  kind: string;
  name: string;
  desc: string;
  imageUrl: string | null;
  price: number | null;
  currency: string | null;
  priceSource: string | null;
  priceUpdatedAt: string | null;
  markets: string[];
};

const SCENARIOS: ScenarioId[] = ["economic", "balanced", "complete"];

export default function Results({
  lang,
  input,
  output,
  resultId,
  country,
  products,
  onEdit,
  onRestart,
}: {
  lang: Locale;
  input: CalcInput;
  output: CalcOutput;
  resultId: string;
  country: CountryOption;
  products: ProductLite[];
  onEdit: (step?: number, details?: boolean) => void;
  onRestart: () => void;
}) {
  const d = getDict(lang);
  const R = d.calc.results;
  const [sid, setSid] = useState<ScenarioId>("balanced");
  const [copied, setCopied] = useState(false);
  const s = output.scenarios[sid];
  const cur = country.currency;
  const money = (n: number | null | undefined) => fmtMoney(n, cur, lang);
  const goalLabel = { reduce: d.calc.goal.reduce, "25": d.calc.goal.g25, "50": d.calc.goal.g50, "75": d.calc.goal.g75, "100": d.calc.goal.g100 }[input.goal];

  const allMissing = new Set<string>(SCENARIOS.flatMap((x) => output.scenarios[x].missing));
  const keyMeta = Object.fromEntries(COUNTRY_DATA_KEYS.map((k) => [k.key, k]));

  const recs = recommendedKinds(s, input);
  const recProducts = recs
    .map((r) => ({ r, p: products.find((p) => p.kind === r.kind && (p.markets.length === 0 || p.markets.includes(country.code))) }))
    .filter((x) => x.p) as { r: (typeof recs)[number]; p: ProductLite }[];
  const reasonText = (reason: string) =>
    t(R.reasons[reason as keyof typeof R.reasons] ?? "", {
      kwp: fmtNum(s.sizing.pvKwpNew, lang),
      kwh: fmtNum(s.sizing.batteryKwhNew, lang),
      m2: fmtNum(s.sizing.gardenM2, lang, 0),
    });

  const quoteArea = s.sizing.pvKwpNew > 0 || s.sizing.batteryKwhNew > 0 ? "energy" : s.sizing.tankM3New > 0 ? "water" : "food";
  const quoteHref = `${path(lang, "quote")}?area=${quoteArea}&country=${country.code}${input.region ? `&region=${encodeURIComponent(input.region)}` : ""}${input.energy.monthlyKwh ? `&kwh=${input.energy.monthlyKwh}` : ""}&calc=${resultId}`;

  return (
    <div className="space-y-10">
      {/* Cabecera */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="mt-2 text-3xl font-bold sm:text-4xl">{R.title}</h2>
          <p className="mt-2 text-ink-muted">{t(R.subtitle, { country: country.name, persons: output.persons, goal: goalLabel })}</p>
        </div>
        <div className="no-print flex flex-wrap gap-2">
          <button className="btn-secondary !py-2.5" onClick={() => onEdit(0)}>{d.calc.edit}</button>
          <button
            className="btn-secondary !py-2.5"
            onClick={async () => {
              await navigator.clipboard.writeText(window.location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 2000);
            }}
          >
            {copied ? R.copied : R.share}
          </button>
          <button className="btn-secondary !py-2.5" onClick={() => window.print()}>{R.print}</button>
          <button className="btn-secondary !py-2.5" onClick={onRestart}>{d.calc.restart}</button>
        </div>
      </div>

      {/* Avisos de datos faltantes */}
      {(allMissing.size > 0 || output.missingInputs.length > 0) && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
          <p className="font-display font-bold text-amber-900">{R.missingTitle}</p>
          <p className="mt-1 text-sm text-amber-900/80">{R.missingText}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {output.missingInputs.map((k) => (
              <li key={k}>
                <button className="chip lift-sm bg-white text-amber-900 ring-1 ring-amber-200 hover:ring-amber-400" onClick={() => onEdit(STEP_FOR_INPUT[k] ?? 0, k !== "monthlyKwh")}>
                  {R.missingInputs[k as keyof typeof R.missingInputs] ?? k}
                </button>
              </li>
            ))}
            {[...allMissing].map((k) => (
              <li key={k}>
                <button className="chip lift-sm bg-white text-amber-900 ring-1 ring-amber-200 hover:ring-amber-400" onClick={() => onEdit(stepForKey(k), true)}>
                  {(keyMeta[k] ? L(lang, keyMeta[k]) : undefined) ?? k}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Selector de escenario */}
      <div className="no-print grid gap-3 md:grid-cols-3" role="tablist" aria-label={R.compareTitle}>
        {SCENARIOS.map((id) => (
          <button
            key={id}
            role="tab"
            aria-selected={sid === id}
            onClick={() => setSid(id)}
            className={`lift rounded-xl p-5 text-left ${sid === id ? "bg-forest text-white shadow-lift" : "border border-sand-300 bg-white hover:border-forest"}`}
          >
            <p className={`font-display text-lg font-bold ${sid === id ? "text-white" : "text-forest"}`}>{R.scenarios[id]}</p>
            <p className={`mt-1 text-xs leading-5 ${sid === id ? "text-white/75" : "text-ink-muted"}`}>{R.scenarioDesc[id]}</p>
            <p className={`mt-3 font-display text-xl font-bold ${sid === id ? "text-white" : "text-forest"}`}>
              {output.scenarios[id].investment.total !== null ? money(output.scenarios[id].investment.total) : "—"}
            </p>
          </button>
        ))}
      </div>

      {/* KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Kpi label={R.kpi.investment} value={s.investment.total !== null ? money(s.investment.total) : R.incomplete} muted={s.investment.total === null} />
        <Kpi label={R.kpi.monthly} value={s.monthlyAfter.total !== null ? money(s.monthlyAfter.total) + d.common.perMonth : R.incomplete} muted={s.monthlyAfter.total === null}
          sub={s.monthlyBefore.total !== null ? `${R.before}: ${money(s.monthlyBefore.total)}${d.common.perMonth}` : undefined} />
        <Kpi
          label={R.kpi.income}
          value={s.recommendedIncome.sustain !== null ? money(s.recommendedIncome.sustain) + d.common.perMonth : R.incomplete}
          muted={s.recommendedIncome.sustain === null}
          sub={[
            s.recommendedIncome.withSavingsPlan !== null ? t(R.incomeWithPlan, { amount: money(s.recommendedIncome.withSavingsPlan), years: output.params.savingsHorizonYears }) : null,
            s.wageRatio !== null ? t(R.wageCompare, { ratio: fmtNum(s.wageRatio, lang, 2), wage: money(output.data.netWageMonthly?.value) }) : null,
          ].filter(Boolean).join(" ")}
        />
        <Kpi label={R.kpi.savings} value={s.netSavingsMonthly !== null ? money(s.netSavingsMonthly) + d.common.perMonth : R.incomplete} muted={s.netSavingsMonthly === null} accent />
        <Kpi
          label={R.kpi.payback}
          value={s.paybackYears !== null ? `${fmtNum(s.paybackYears, lang, 1)} ${d.common.years}` : s.netSavingsMonthly !== null ? R.paybackNever : R.incomplete}
          muted={s.paybackYears === null}
        />
        <Kpi label={R.kpi.selfSufficiency} value={fmtPct(s.coverage.overall, lang)} accent />
      </div>

      {/* Gráficos */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={R.breakdownTitle}>
          <InvestmentBars s={s} lang={lang} money={money} />
        </Panel>
        <Panel title={R.coverageTitle}>
          <div className="space-y-5">
            {(["energy", "water", "food"] as const).map((k) => (
              <Meter key={k} label={R.lines[k]} value={s.coverage[k]} lang={lang} />
            ))}
            <div className="border-t border-sand-200 pt-5">
              <Meter label={R.kpi.selfSufficiency} value={s.coverage.overall} lang={lang} strong />
            </div>
          </div>
        </Panel>
      </div>

      <Panel title={R.monthlyTitle}>
        <MonthlyChart s={s} lang={lang} money={money} />
      </Panel>

      {/* Comparativa */}
      <Panel title={R.compareTitle}>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b-2 border-sand-300 text-left">
                <th className="py-2 pr-4 font-semibold text-forest" scope="col"></th>
                {SCENARIOS.map((id) => (
                  <th key={id} scope="col" className={`px-3 py-2 text-right font-semibold ${id === sid ? "text-forest" : "text-ink-muted"}`}>{R.scenarios[id]}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(
                [
                  [R.kpi.investment, (x: ScenarioResult) => money(x.investment.total)],
                  [R.kpi.monthly, (x: ScenarioResult) => money(x.monthlyAfter.total)],
                  [R.kpi.savings, (x: ScenarioResult) => money(x.netSavingsMonthly)],
                  [R.kpi.payback, (x: ScenarioResult) => (x.paybackYears !== null ? `${fmtNum(x.paybackYears, lang)} ${d.common.years}` : "—")],
                  [R.kpi.income, (x: ScenarioResult) => money(x.recommendedIncome.sustain)],
                  [R.lines.energy, (x: ScenarioResult) => fmtPct(x.coverage.energy, lang)],
                  [R.lines.water, (x: ScenarioResult) => fmtPct(x.coverage.water, lang)],
                  [R.lines.food, (x: ScenarioResult) => fmtPct(x.coverage.food, lang)],
                  [R.kpi.selfSufficiency, (x: ScenarioResult) => fmtPct(x.coverage.overall, lang)],
                ] as [string, (x: ScenarioResult) => string][]
              ).map(([label, f]) => (
                <tr key={label} className="border-b border-sand-200">
                  <th scope="row" className="py-2.5 pr-4 text-left font-medium">{label}</th>
                  {SCENARIOS.map((id) => (
                    <td key={id} className={`px-3 py-2.5 text-right tabular-nums ${id === sid ? "font-semibold text-forest" : ""}`}>{f(output.scenarios[id])}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Panel>

      {/* Dimensionado y notas */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={R.sizingTitle}>
          <dl className="grid grid-cols-2 gap-3 text-sm">
            {(
              [
                [R.sizing.pv, s.sizing.pvKwpNew > 0 ? `${fmtNum(s.sizing.pvKwpNew, lang)} kWp` : null],
                [R.sizing.battery, s.sizing.batteryKwhNew > 0 ? `${fmtNum(s.sizing.batteryKwhNew, lang)} kWh` : null],
                [R.sizing.generator, s.sizing.generator ? L(lang, { es: "Sí", en: "Yes", de: "Ja", fr: "Oui" }) : null],
                [R.sizing.rain, s.sizing.rainYieldM3Year !== null ? `${fmtNum(s.sizing.rainYieldM3Year, lang, 0)} m³/${L(lang, { es: "año", en: "yr", de: "Jahr", fr: "an" })}` : null],
                [R.sizing.tank, s.sizing.tankM3New > 0 ? `${fmtNum(s.sizing.tankM3New, lang)} m³` : null],
                [R.sizing.filtration, s.sizing.filtration ? L(lang, { es: "Sí", en: "Yes", de: "Ja", fr: "Oui" }) : null],
                [R.sizing.well, s.sizing.well ? L(lang, { es: "Sí", en: "Yes", de: "Ja", fr: "Oui" }) : null],
                [R.sizing.garden, s.sizing.gardenM2 > 0 ? `${fmtNum(s.sizing.gardenM2, lang, 0)} m²` : null],
                [R.sizing.greenhouse, s.sizing.greenhouse ? L(lang, { es: "Sí", en: "Yes", de: "Ja", fr: "Oui" }) : null],
                [R.sizing.animals, s.sizing.animals ? L(lang, { es: "Sí", en: "Yes", de: "Ja", fr: "Oui" }) : null],
                [R.sizing.preservation, s.sizing.preservation ? L(lang, { es: "Sí", en: "Yes", de: "Ja", fr: "Oui" }) : null],
                [R.sizing.land, s.sizing.landM2 > 0 ? `${fmtNum(s.sizing.landM2, lang, 0)} m²` : null],
              ] as [string, string | null][]
            )
              .filter(([, v]) => v)
              .map(([k, v]) => (
                <div key={k} className="rounded-xl bg-sand/70 p-3">
                  <dt className="text-xs text-ink-muted">{k}</dt>
                  <dd className="mt-0.5 font-display font-bold text-forest">{v}</dd>
                </div>
              ))}
          </dl>
        </Panel>
        <Panel title={R.limitationsTitle}>
          <ul className="space-y-2 text-sm">
            {[...output.warnings.map((w) => R.warnings[w as keyof typeof R.warnings]), ...s.notes.map((n) => R.notes[n as keyof typeof R.notes])]
              .filter(Boolean)
              .map((n) => (
                <li key={n} className="flex gap-2 rounded-xl bg-amber-50 px-3 py-2 text-amber-900"><svg viewBox="0 0 16 16" className="mt-0.5 h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden><path d="M8 2.5 14.5 13.5h-13L8 2.5Z" /><path d="M8 6.5v3.2M8 11.6v.1" strokeLinecap="round" /></svg>{n}</li>
              ))}
            {R.limitations.map((l) => (
              <li key={l} className="flex gap-2 text-ink-muted"><span aria-hidden className="text-leaf">•</span>{l}</li>
            ))}
          </ul>
        </Panel>
      </div>

      {/* Fuentes y supuestos */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Panel title={R.sourcesTitle}>
          <ul className="divide-y divide-sand-200 text-sm">
            {Object.values(output.data).map((r) =>
              r ? (
                <li key={r.key} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <span>
                    {keyMeta[r.key] ? L(lang, keyMeta[r.key]) : null}
                    {r.source && (
                      <span className="block text-[11px] text-ink-muted">
                        {r.sourceUrl ? <a href={r.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">{r.source}</a> : r.source}
                        {r.updatedAt ? ` · ${fmtDate(r.updatedAt, lang)}` : ""}
                      </span>
                    )}
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="tabular-nums">{r.value !== null ? `${fmtNum(r.value, lang, 3)} ${unitLabel(keyMeta[r.key]?.unit ?? "", cur, lang)}` : "—"}</span>
                    <StatusChip status={r.status} labels={d.dataStatus} />
                  </span>
                </li>
              ) : null,
            )}
            {output.waterM3Estimated && (
              <li className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                <span>{d.calc.water.monthlyM3}</span>
                <span className="flex items-center gap-2">
                  <span className="tabular-nums">{fmtNum(output.waterM3Month, lang)} m³</span>
                  <StatusChip status="assumption" labels={d.dataStatus} />
                </span>
              </li>
            )}
          </ul>
        </Panel>
        <Panel title={R.assumptionsTitle}>
          <ul className="divide-y divide-sand-200 text-sm">
            {(Object.keys(METHOD_PARAM_LABELS) as (keyof MethodParams)[]).map((k) => (
              <li key={k} className="flex items-center justify-between gap-3 py-2">
                <span className="text-ink-muted">{L(lang, METHOD_PARAM_LABELS[k])}</span>
                <span className="tabular-nums font-medium">{fmtNum(output.params[k], lang, 3)}</span>
              </li>
            ))}
          </ul>
          <Link href={path(lang, "methodology")} className="mt-4 inline-block text-sm font-semibold text-forest underline">{d.footer.methodology}</Link>
        </Panel>
      </div>

      {/* Productos */}
      <section>
        <h3 className="text-2xl font-bold">{R.productsTitle}</h3>
        <p className="mt-1 text-ink-muted">{t(R.productsSubtitle, { scenario: R.scenarios[sid] })}</p>
        {(["energy", "water", "food", "housing"] as const).map((area) => {
          const items = recProducts.filter((x) => x.p.area === area);
          if (!items.length) return null;
          return (
            <div key={area} className="mt-8">
              <h4 className="font-display text-[1.3rem] font-bold text-forest">{d.areas[area].short}</h4>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {items.map(({ r, p }) => (
                  <Link key={p.id + r.kind} href={path(lang, "products", p.slug)} className="card lift group p-5 hover:border-forest">
                    <p className="font-display text-[14px] font-semibold text-leaf">{d.products.kinds[p.kind] ?? p.kind}</p>
                    <p className="mt-1 font-display font-bold text-forest group-hover:text-leaf">{p.name}</p>
                    <p className="mt-1 text-xs font-semibold text-leaf">{reasonText(r.reason)}</p>
                    {p.price !== null && p.currency && (
                      <p className="mt-3 text-xs text-ink-muted">{`${fmtMoney(p.price, p.currency, lang, 2)} · ${t(d.products.priceAt, { date: fmtDate(p.priceUpdatedAt, lang), source: p.priceSource ?? "—" })}`}</p>
                    )}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </section>

      {/* CTA */}
      <div className="no-print flex flex-col items-start justify-between gap-6 rounded-xl bg-forest p-8 text-white sm:flex-row sm:items-center sm:p-10">
        <div>
          <p className="font-display text-2xl font-bold">{d.companies.title}</p>
          <p className="mt-1 text-white/75">{d.companies.subtitle}</p>
        </div>
        <Link href={quoteHref} className="btn-light shrink-0">{R.companiesCta}</Link>
      </div>
    </div>
  );
}

// ── Piezas visuales ───────────────────────────────────────────────────
function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card p-6 sm:p-8">
      <h3 className="text-lg font-bold">{title}</h3>
      <div className="mt-5">{children}</div>
    </section>
  );
}

function Kpi({ label, value, sub, muted, accent }: { label: string; value: string; sub?: string; muted?: boolean; accent?: boolean }) {
  return (
    <div className={`rounded-xl p-6 ${accent ? "bg-leaf-100" : "bg-white border border-sand-300"}`}>
      <p className="font-display text-[15px] font-semibold text-ink-muted">{label}</p>
      <p className={`mt-2 font-display text-3xl font-bold tabular-nums ${muted ? "!text-xl text-amber-700" : "text-forest"}`}>{value}</p>
      {sub && <p className="mt-2 text-xs leading-5 text-ink-muted">{sub}</p>}
    </div>
  );
}

function StatusChip({ status, labels }: { status: string; labels: Record<string, string> }) {
  const known = ["verified", "estimate", "user", "missing", "assumption"] as const;
  const st = (known as readonly string[]).includes(status) ? (status as (typeof known)[number]) : "assumption";
  return <DataBadge status={st} label={labels[status] ?? status} />;
}

function Meter({ label, value, lang, strong }: { label: string; value: number | null; lang: Locale; strong?: boolean }) {
  const pct = value === null ? 0 : Math.round(value * 100);
  return (
    <div>
      <div className="flex items-baseline justify-between">
        <span className={`text-sm ${strong ? "font-bold text-forest" : "font-medium"}`}>{label}</span>
        <span className={`tabular-nums ${strong ? "font-display text-xl font-bold text-forest" : "text-sm font-semibold"}`}>{fmtPct(value, lang)}</span>
      </div>
      <div className="mt-2 h-3 rounded-full bg-sand" role="meter" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={label}>
        <div className={`h-3 rounded-full transition-all duration-700 ${strong ? "bg-forest" : "bg-leaf"}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function InvestmentBars({ s, lang, money }: { s: ScenarioResult; lang: Locale; money: (n: number | null) => string }) {
  const R = getDict(lang).calc.results;
  const rows = (["energy", "water", "food", "tools", "land", "housing"] as const).map((k) => ({ k, label: R.lines[k], v: s.investment[k] }));
  const max = Math.max(1, ...rows.map((r) => r.v ?? 0));
  const [hover, setHover] = useState<string | null>(null);
  return (
    <div className="space-y-3">
      {rows.map((r) => (
        <div key={r.k} className="grid grid-cols-[150px_1fr_auto] items-center gap-3 text-sm" onMouseEnter={() => setHover(r.k)} onMouseLeave={() => setHover(null)}>
          <span className="truncate text-ink-muted">{r.label}</span>
          <div className="relative h-6 rounded-md bg-sand/60">
            {r.v !== null ? (
              <div className={`h-6 rounded-r-[4px] transition-all duration-700 ${hover === r.k ? "bg-forest-700" : "bg-forest"}`} style={{ width: `${Math.max(r.v > 0 ? 1.5 : 0, (r.v / max) * 100)}%` }} />
            ) : (
              <div className="h-6 rounded-md border border-dashed border-amber-400 bg-amber-50" />
            )}
          </div>
          <span className={`w-28 text-right tabular-nums ${r.v === null ? "text-xs text-amber-700" : "font-semibold"}`}>{r.v === null ? R.incomplete.split(":")[0] : money(r.v)}</span>
        </div>
      ))}
      <div className="flex justify-between border-t border-sand-200 pt-3 text-sm font-bold text-forest">
        <span>{R.lines.total}</span>
        <span className="tabular-nums">{money(s.investment.total)}</span>
      </div>
    </div>
  );
}

function MonthlyChart({ s, lang, money }: { s: ScenarioResult; lang: Locale; money: (n: number | null) => string }) {
  const R = getDict(lang).calc.results;
  const keys = ["energy", "water", "food", "maintenance"] as const;
  const vals = keys.flatMap((k) => [s.monthlyBefore[k] ?? 0, s.monthlyAfter[k] ?? 0]);
  const max = Math.max(1, ...vals);
  const [tip, setTip] = useState<{ k: string; which: "before" | "after" } | null>(null);
  return (
    <div>
      <div className="mb-4 flex gap-5 text-xs font-medium text-ink">
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-series-before" /> {R.before}</span>
        <span className="flex items-center gap-2"><span className="h-3 w-3 rounded-sm bg-series-after" /> {R.after}</span>
      </div>
      <div className="grid grid-cols-4 gap-x-4 gap-y-6">
        {keys.map((k) => {
          const b = s.monthlyBefore[k];
          const a = s.monthlyAfter[k];
          return (
            <div key={k} className="flex flex-col items-center">
              <div className="relative flex h-40 w-full items-end justify-center gap-[2px] border-b border-sand-300">
                {(
                  [
                    ["before", b, "bg-series-before"],
                    ["after", a, "bg-series-after"],
                  ] as const
                ).map(([which, v, cls]) => (
                  <div
                    key={which}
                    className="relative flex h-full w-5 items-end"
                    onMouseEnter={() => setTip({ k, which })}
                    onMouseLeave={() => setTip(null)}
                    onFocus={() => setTip({ k, which })}
                    onBlur={() => setTip(null)}
                    tabIndex={0}
                    aria-label={`${R.lines[k]} · ${which === "before" ? R.before : R.after}: ${money(v)}`}
                  >
                    {v === null ? (
                      <div className="h-full w-full rounded-t-[4px] border border-dashed border-amber-400" />
                    ) : (
                      <div className={`w-full rounded-t-[4px] ${cls} transition-all duration-700`} style={{ height: `${(v / max) * 100}%`, minHeight: v > 0 ? 2 : 0 }} />
                    )}
                    {tip?.k === k && tip.which === which && (
                      <span className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-ink px-2.5 py-1.5 text-xs text-white shadow-lift">
                        {which === "before" ? R.before : R.after}: <b>{money(v)}</b>
                      </span>
                    )}
                  </div>
                ))}
              </div>
              <span className="mt-2 text-center text-xs text-ink-muted">{R.lines[k]}</span>
            </div>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-ink-muted">
        {R.lines.housing}: {money(s.monthlyAfter.housing)} · {R.lines.other}: {money(s.monthlyAfter.other)} — {L(lang, { es: "no cambian con el proyecto", en: "unchanged by the project", de: "ändern sich durch das Projekt nicht", fr: "inchangés par le projet" })}
      </p>
      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
        <div className="rounded-xl bg-sand/70 p-3"><span className="text-ink-muted">{R.before}</span> <b className="float-right tabular-nums text-forest">{money(s.monthlyBefore.total)}</b></div>
        <div className="rounded-xl bg-leaf-100 p-3"><span className="text-ink-muted">{R.after}</span> <b className="float-right tabular-nums text-forest">{money(s.monthlyAfter.total)}</b></div>
      </div>
    </div>
  );
}
