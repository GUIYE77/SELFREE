"use client";
import { useMemo, useState } from "react";
import { fmtMoney, fmtNum, fmtPct, t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { TOOL_TEXT } from "@/lib/tools/text";
import type { CountryPrices, Price } from "@/lib/tools/prices";
import type { Climate } from "@/lib/tools/climate-fetch";
import type { Place, ToolCountry } from "@/lib/tools/places";
import { gridSolar, offGridSolar, recommendedKwp, PANEL_W, type Appliance, type Range as R } from "@/lib/tools/solar";
import { Field, HowItWorks, LocationPicker, MonthChart, NumberInput, PriceRow, Range, Seg, Stat, Toggle, type Loc } from "./kit";

export type ElecPrice = { value: number | null; regions: Record<string, number>; status: "verified" | "estimate"; source: string; url: string; date: string } | null;

type Props = {
  lang: Locale;
  countries: { code: ToolCountry; name: string }[];
  places: Record<string, Place[]>;
  climate: Record<string, Climate>;
  prices: Record<string, CountryPrices>;
  elec: Record<string, ElecPrice>;
  initialCountry: ToolCountry;
  guide: { href: string; title: string } | null;
};

const C = { leaf: "#9cc3a4", forest: "#183D32", sun: "#d99a2b" };

const APPLIANCES: Appliance[] = [
  { id: "fridge", watts: 100, hours: 10, qty: 1, surge: 600 },
  { id: "freezer", watts: 100, hours: 8, qty: 0, surge: 600 },
  { id: "lights", watts: 10, hours: 5, qty: 6 },
  { id: "tv", watts: 100, hours: 5, qty: 1 },
  { id: "laptop", watts: 60, hours: 6, qty: 1 },
  { id: "washer", watts: 2000, hours: 0.5, qty: 1 },
  { id: "pump", watts: 750, hours: 0.5, qty: 0, surge: 2250 },
  { id: "microwave", watts: 1000, hours: 0.25, qty: 1 },
  { id: "other", watts: 0, hours: 0, qty: 1 },
];

const range = (p: Price | undefined, v: number | null): R | null => {
  if (v === null) return null;
  if (p && Math.abs(v - p.value) < 1e-9 && p.low !== undefined && p.high !== undefined) return { low: p.low, high: p.high };
  return { low: v, high: v };
};

export default function SolarTool({ lang, countries, places, climate, prices, elec, initialCountry, guide }: Props) {
  const T = TOOL_TEXT[lang];
  const S = T.solar;
  const first = places[initialCountry][0];
  const [loc, setLoc] = useState<Loc>({ country: initialCountry, placeId: first.id, name: first.name, lat: first.lat, region: first.region, climate: climate[`${initialCountry}:${first.id}`] });
  const P = prices[loc.country];
  const cur = P.currency;
  const E = elec[loc.country];
  const refElec = E ? (loc.region && E.regions[loc.region]) || E.value : null;

  const [mode, setMode] = useState<"grid" | "off">("grid");
  const [usageMode, setUsageMode] = useState<"kwh" | "bill">("kwh");
  const [annualKwh, setAnnualKwh] = useState(3500);
  const [bill, setBill] = useState(80);
  const [daytime, setDaytime] = useState(0.35);
  const [kwpUser, setKwpUser] = useState<number | null>(null);
  const [battery, setBattery] = useState(0);
  const [exportPrice, setExportPrice] = useState(0);
  const [elecUser, setElecUser] = useState<number | null | undefined>(undefined);
  const [pvUser, setPvUser] = useState<number | null | undefined>(undefined);
  const [batUser, setBatUser] = useState<number | null | undefined>(undefined);
  const [apps, setApps] = useState<Appliance[]>(APPLIANCES);
  const [autonomy, setAutonomy] = useState(3);
  const [chem, setChem] = useState<"lifepo4" | "lead">("lifepo4");
  const [gen, setGen] = useState(false);

  const changeLoc = (l: Loc) => {
    if (l.country !== loc.country) { setElecUser(undefined); setPvUser(undefined); setBatUser(undefined); setKwpUser(null); }
    setLoc(l);
  };
  const elecPrice = elecUser === undefined ? refElec : elecUser;
  const pvPrice = pvUser === undefined ? P.pvPerKwp?.value ?? null : pvUser;
  const batPrice = batUser === undefined ? P.batteryPerKwh?.value ?? null : batUser;
  const pv = loc.climate.pv;

  const kwhYear = usageMode === "kwh" ? annualKwh : elecPrice ? (bill * 12) / elecPrice : 0;
  const rec = recommendedKwp(kwhYear, pv);
  const kwp = kwpUser ?? rec;
  const grid = useMemo(
    () => gridSolar({ pv, annualKwh: kwhYear, daytimeShare: daytime, kwp, batteryKwh: battery, price: elecPrice, exportPrice, pvPerKwp: range(P.pvPerKwp, pvPrice), batteryPerKwh: range(P.batteryPerKwh, batPrice) }),
    [pv, kwhYear, daytime, kwp, battery, elecPrice, exportPrice, P, pvPrice, batPrice],
  );

  const dailyKwh = apps.reduce((a, x) => a + (x.watts * x.hours * x.qty) / 1000, 0);
  const loads = apps.filter((x) => x.qty > 0 && x.watts > 0).map((x) => x.watts * x.qty).sort((a, b) => b - a);
  const peakW = (loads[0] ?? 0) + loads.slice(1).reduce((a, b) => a + b, 0) * 0.5;
  const surgeW = Math.max(0, ...apps.filter((x) => x.qty > 0).map((x) => x.surge ?? x.watts));
  const off = useMemo(
    () => offGridSolar({ pv, dailyKwh, peakW, surgeW, autonomyDays: autonomy, chemistry: chem, generator: gen, pvPerKwp: range(P.pvPerKwp, pvPrice), batteryPerKwh: range(P.batteryPerKwh, batPrice), price: elecPrice }),
    [pv, dailyKwh, peakW, surgeW, autonomy, chem, gen, P, pvPrice, batPrice, elecPrice],
  );

  const money = (n: number | null | undefined) => fmtMoney(n, cur, lang, n != null && Math.abs(n) < 20 ? 2 : 0);
  const moneyRange = (r: R | null) => (r ? (Math.round(r.low) === Math.round(r.high) ? money(r.low) : t(T.range, { low: money(r.low), high: money(r.high) })) : "—");
  const yearsRange = (r: R | null) => (r ? t(T.years, { n: Math.round(r.low) === Math.round(r.high) ? fmtNum(r.low, lang, 0) : `${fmtNum(r.low, lang, 0)}–${fmtNum(r.high, lang, 0)}` }) : "—");
  const setApp = (i: number, patch: Partial<Appliance>) => setApps((a) => a.map((x, k) => (k === i ? { ...x, ...patch } : x)));

  const elecRef: Price | null = E && refElec !== null ? { value: refElec, status: E.status, source: E.source, url: E.url, date: E.date } : null;

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
      <div className="space-y-7">
        <LocationPicker T={T} countries={countries} places={places} climate={climate} loc={loc} onChange={changeLoc} />
        <Seg label={S.mode} value={mode} onChange={setMode} options={[{ v: "grid", label: S.grid, help: S.gridHelp }, { v: "off", label: S.off, help: S.offHelp }]} />

        {mode === "grid" ? (
          <>
            <div className="space-y-3">
              <Seg label={S.usage} value={usageMode} onChange={setUsageMode} options={[{ v: "kwh", label: S.byKwh }, { v: "bill", label: S.byBill }]} />
              {usageMode === "kwh" ? (
                <Range label={S.byKwh} help={S.kwhHelp} value={annualKwh} onChange={setAnnualKwh} min={500} max={15000} step={100} format={(v) => `${fmtNum(v, lang, 0)} kWh`} />
              ) : (
                <Range label={S.byBill} help={S.billHelp} value={bill} onChange={setBill} min={10} max={400} step={5} format={(v) => money(v)} />
              )}
            </div>
            <Range label={S.daytime} help={S.daytimeHelp} value={daytime} onChange={setDaytime} min={0.15} max={0.7} step={0.05} format={(v) => fmtPct(v, lang)} />
            <Range label={S.size} value={kwp} onChange={(v) => setKwpUser(v)} min={0.5} max={15} step={0.5} format={(v) => `${fmtNum(v, lang, 1)} kWp`} mark={{ value: rec, label: t(S.recommended, { v: `${fmtNum(rec, lang, 1)} kWp` }) }} />
            <Range label={S.battery} value={battery} onChange={setBattery} min={0} max={20} step={1} format={(v) => (v ? `${v} kWh` : S.noBattery)} />
            <Field label={S.exportPrice} help={S.exportHelp}>
              <div className="w-44"><NumberInput value={exportPrice} step={0.01} onChange={setExportPrice} suffix={`${cur}/kWh`} label={S.exportPrice} /></div>
            </Field>
          </>
        ) : (
          <>
            <div>
              <p className="label">{S.appliances}</p>
              <p className="help !mt-0 mb-3">{S.appliancesHelp}</p>
              <div className="overflow-hidden rounded-xl border border-sand-300 bg-white">
                <div className="grid grid-cols-[minmax(0,1fr)_4.5rem_4rem_3.5rem] gap-2 border-b border-sand-200 bg-sand px-3 py-2 text-[12px] font-semibold text-ink-muted">
                  <span />
                  <span>{S.watts}</span>
                  <span>{S.hours}</span>
                  <span>{S.qty}</span>
                </div>
                {apps.map((a, i) => (
                  <div key={a.id} className={`grid grid-cols-[minmax(0,1fr)_4.5rem_4rem_3.5rem] items-center gap-2 border-b border-sand-200 px-3 py-1.5 last:border-0 ${a.qty === 0 ? "opacity-60" : ""}`}>
                    <span className="text-[14px] font-medium">{S.appl[a.id as keyof typeof S.appl]}</span>
                    <input aria-label={`${S.appl[a.id as keyof typeof S.appl]} ${S.watts}`} type="number" min={0} step={10} value={a.watts} onChange={(e) => setApp(i, { watts: Math.max(0, Number(e.target.value)) })} className="input !min-h-9 !px-2 !py-1 text-[14px] tabular-nums" />
                    <input aria-label={`${S.appl[a.id as keyof typeof S.appl]} ${S.hours}`} type="number" min={0} max={24} step={0.25} value={a.hours} onChange={(e) => setApp(i, { hours: Math.min(24, Math.max(0, Number(e.target.value))) })} className="input !min-h-9 !px-2 !py-1 text-[14px] tabular-nums" />
                    <input aria-label={`${S.appl[a.id as keyof typeof S.appl]} ${S.qty}`} type="number" min={0} max={50} step={1} value={a.qty} onChange={(e) => setApp(i, { qty: Math.max(0, Math.round(Number(e.target.value))) })} className="input !min-h-9 !px-2 !py-1 text-[14px] tabular-nums" />
                  </div>
                ))}
                <div className="flex items-baseline justify-between bg-leaf-100/60 px-3 py-2.5">
                  <span className="font-display font-semibold text-forest">{S.dailyKwh}</span>
                  <span className="font-display text-lg font-bold tabular-nums text-forest">{fmtNum(dailyKwh, lang, 2)} kWh</span>
                </div>
              </div>
            </div>
            <Range label={S.autonomy} help={S.autonomyHelp} value={autonomy} onChange={setAutonomy} min={1} max={5} step={1} format={(v) => `${v}`} />
            <Seg label={S.chemistry} value={chem} onChange={setChem} options={[{ v: "lifepo4", label: S.lifepo4 }, { v: "lead", label: S.lead }]} />
            <Toggle label={S.generator} help={S.generatorHelp} checked={gen} onChange={(v) => { setGen(v); if (v && autonomy > 2) setAutonomy(2); }} />
          </>
        )}

        <div className="card px-5 py-2">
          <h2 className="pt-3 font-display text-[15px] font-semibold text-forest">{T.sources}</h2>
          <PriceRow label={S.elecPrice} price={elecRef} value={elecPrice} onChange={setElecUser} currency={cur} unit="kWh" lang={lang} T={T} />
          <PriceRow label={S.pvCost} price={P.pvPerKwp} value={pvPrice} onChange={setPvUser} currency={cur} unit="kWp" lang={lang} T={T} />
          {(mode === "off" || battery > 0) && <PriceRow label={S.batCost} price={P.batteryPerKwh} value={batPrice} onChange={setBatUser} currency={cur} unit="kWh" lang={lang} T={T} />}
          <p className="pb-3 pt-2 text-[12.5px] text-ink-muted">PVGIS 5.3 · {loc.name} · {fmtNum(loc.climate.pvYear, lang, 0)} kWh/kWp · {loc.climate.angle}°</p>
        </div>
      </div>

      <div className="space-y-5 lg:sticky lg:top-24" aria-live="polite">
        {mode === "grid" ? (
          <>
            <div className="grid gap-3 sm:grid-cols-2">
              <Stat tone="strong" label={S.selfSuff} value={fmtPct(grid.selfSufficiency, lang)} sub={`${fmtNum(grid.self, lang, 0)} kWh ${T.perYear}`} />
              <Stat label={S.size} value={`${fmtNum(kwp, lang, 1)} kWp`} sub={t(S.panels, { n: grid.panels, w: PANEL_W })} />
              <Stat label={S.savings} value={grid.savings === null ? "—" : money(grid.savings)} sub={T.perYear} />
              <Stat label={S.cost} value={moneyRange(grid.cost)} sub={grid.payback ? `${S.payback} ${yearsRange(grid.payback)}` : undefined} />
            </div>
            <MonthChart
              title={S.chartGrid}
              months={T.months}
              unit="kWh"
              lang={lang}
              series={[
                { label: S.legendProd, values: grid.months.map((m) => m.prod), kind: "bar", color: C.leaf },
                { label: S.legendSelf, values: grid.months.map((m) => m.self), kind: "bar2", color: C.forest },
                { label: S.legendCons, values: grid.months.map((m) => m.cons), kind: "line", color: C.sun },
              ]}
            />
          </>
        ) : (
          <>
            <div className="grid gap-3 sm:grid-cols-3">
              <Stat tone="strong" label={S.arrayLabel} value={`${fmtNum(off.kwp, lang, 1)} kWp`} sub={t(S.panels, { n: off.panels, w: PANEL_W })} />
              <Stat label={S.batteryLabel} value={`${fmtNum(off.batteryKwh, lang, 1)} kWh`} sub={t(S.batteryUsable, { kwh: fmtNum(off.batteryKwh * (chem === "lifepo4" ? 0.9 : 0.5), lang, 1), ah: fmtNum(off.batteryAh48, lang, 0) })} />
              <Stat label={S.inverterLabel} value={`${fmtNum(off.inverterW, lang, 0)} W`} sub={S.inverterHelp} />
            </div>
            <p className="rounded-lg bg-leaf-100/60 px-4 py-3 text-[14.5px] text-forest">
              {t(gen ? S.designMonthGen : S.designMonth, { m: T.monthsLong[off.designMonth] })}
              {gen && off.deficit > 1 ? `. ${t(S.deficit, { kwh: fmtNum(off.deficit, lang, 0) })}.` : "."}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              <Stat label={S.cost} value={off.cost ? moneyRange(off.cost) : "—"} sub={off.cost ? undefined : S.noCost} />
              <Stat label={S.gridEquivalent} value={off.gridEquivalent === null ? "—" : money(off.gridEquivalent)} sub={`${fmtNum(dailyKwh * 365, lang, 0)} kWh ${T.perYear}`} />
            </div>
            <MonthChart
              title={S.chartOff}
              months={T.months}
              unit="kWh"
              lang={lang}
              series={[
                { label: S.legendProd, values: off.months.map((m) => m.prod), kind: "bar", color: C.leaf },
                { label: S.legendCons, values: off.months.map((m) => m.cons), kind: "line", color: C.sun },
              ]}
            />
          </>
        )}
        <HowItWorks T={T} items={S.how} guide={guide} />
      </div>
    </div>
  );
}
