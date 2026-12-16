"use client";
import { useMemo, useState } from "react";
import { fmtMoney, fmtNum, fmtPct, t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { TOOL_TEXT } from "@/lib/tools/text";
import type { CountryPrices } from "@/lib/tools/prices";
import type { Climate } from "@/lib/tools/climate-fetch";
import type { Place, ToolCountry } from "@/lib/tools/places";
import { ROOFS, water, type Roof } from "@/lib/tools/water";
import { Field, HowItWorks, LocationPicker, MonthChart, NumberInput, PriceRow, Range, Seg, Stat, Toggle, type Loc } from "./kit";

type Props = {
  lang: Locale;
  countries: { code: ToolCountry; name: string }[];
  places: Record<string, Place[]>;
  climate: Record<string, Climate>;
  prices: Record<string, CountryPrices>;
  initialCountry: ToolCountry;
  guide: { href: string; title: string } | null;
};

const C = { leaf: "#9cc3a4", forest: "#183D32", sun: "#d99a2b" };

export default function WaterTool({ lang, countries, places, climate, prices, initialCountry, guide }: Props) {
  const T = TOOL_TEXT[lang];
  const W = T.water;
  const first = places[initialCountry][0];
  const [loc, setLoc] = useState<Loc>({ country: initialCountry, placeId: first.id, name: first.name, lat: first.lat, region: first.region, climate: climate[`${initialCountry}:${first.id}`] });
  const P = prices[loc.country];
  const cur = P.currency;
  const baseRain = Math.round(loc.climate.rainYear);

  const [roofM2, setRoofM2] = useState(80);
  const [roof, setRoof] = useState<Roof>("tile");
  const [rainUser, setRainUser] = useState<number | null>(null);
  const [people, setPeople] = useState(3);
  const [toilet, setToilet] = useState(true);
  const [laundry, setLaundry] = useState(false);
  const [gardenM2, setGardenM2] = useState(20);
  const [hens, setHens] = useState(0);
  const [ducks, setDucks] = useState(0);
  const [other, setOther] = useState(0);
  const [waterUser, setWaterUser] = useState<number | null | undefined>(undefined);
  const [tankPrice, setTankPrice] = useState(0);

  const changeLoc = (l: Loc) => {
    if (l.country !== loc.country) setWaterUser(undefined);
    setRainUser(null);
    setLoc(l);
  };
  const rainYear = rainUser ?? baseRain;
  const scale = baseRain ? rainYear / baseRain : 1;
  const rain = loc.climate.rain.map((mm) => mm * scale);
  const waterPrice = waterUser === undefined ? P.waterM3?.value ?? null : waterUser;
  const r = useMemo(
    () => water({ rain, roofM2, roof, people, uses: { toilet, laundry, gardenM2, hens, ducks, otherLDay: other }, southern: loc.lat < 0, waterPrice }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rain.join(","), roofM2, roof, people, toilet, laundry, gardenM2, hens, ducks, other, loc.lat, waterPrice],
  );
  const m3 = (l: number) => t(W.m3, { v: fmtNum(l / 1000, lang, l < 10000 ? 1 : 0) });
  const L = (l: number) => `${fmtNum(l, lang, 0)} L`;
  const payback = tankPrice > 0 && r.savingYear ? tankPrice / r.savingYear : null;
  const ie = loc.country === "IE";
  const maxUsed = Math.max(...r.curve.map((c) => c.used), 1);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
      <div className="space-y-7">
        <LocationPicker T={T} countries={countries} places={places} climate={climate} loc={loc} onChange={changeLoc} />
        <Range label={W.roof} help={W.roofHelp} value={roofM2} onChange={setRoofM2} min={10} max={400} step={5} format={(v) => `${v} m²`} />
        <Seg label={W.roofType} value={roof} onChange={setRoof} options={(Object.keys(ROOFS) as Roof[]).map((k) => ({ v: k, label: W.roofs[k], help: `× ${fmtNum(ROOFS[k], lang, 2)}` }))} />
        <Range label={W.rain} help={W.rainHelp} value={rainYear} onChange={setRainUser} min={100} max={Math.max(2500, baseRain)} step={10} format={(v) => `${fmtNum(v, lang, 0)} mm`} mark={{ value: baseRain, label: `NASA POWER · ${loc.name}` }} />
        <div className="space-y-3">
          <p className="label !mb-0">{W.uses}</p>
          <Range label={W.people} value={people} onChange={setPeople} min={1} max={10} format={(v) => `${v}`} />
          <div className="grid gap-2 sm:grid-cols-2">
            <Toggle label={W.toilet} checked={toilet} onChange={setToilet} />
            <Toggle label={W.laundry} checked={laundry} onChange={setLaundry} />
          </div>
          <Range label={W.garden} value={gardenM2} onChange={setGardenM2} min={0} max={300} step={5} format={(v) => `${v} m²`} />
          <div className="grid grid-cols-3 gap-3">
            <Field label={W.hens}><NumberInput value={hens} onChange={setHens} max={100} label={W.hens} /></Field>
            <Field label={W.ducks}><NumberInput value={ducks} onChange={setDucks} max={100} label={W.ducks} /></Field>
            <Field label={W.other}><NumberInput value={other} onChange={setOther} max={2000} step={10} label={W.other} /></Field>
          </div>
        </div>
        <div className="card px-5 py-2">
          <h2 className="pt-3 font-display text-[15px] font-semibold text-forest">{T.sources}</h2>
          <PriceRow label={W.waterPrice} price={P.waterM3} value={waterPrice} onChange={setWaterUser} currency={cur} unit="m³" lang={lang} T={T} />
          <div className="border-t border-sand-200 py-3">
            <Field label={W.tankPrice} help={W.tankPriceHelp}>
              <div className="w-44"><NumberInput value={tankPrice} onChange={setTankPrice} step={50} suffix={cur} label={W.tankPrice} /></div>
            </Field>
          </div>
        </div>
      </div>

      <div className="space-y-5 lg:sticky lg:top-24" aria-live="polite">
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat tone="strong" label={W.tank} value={L(r.tank)} sub={`${W.coverage}: ${fmtPct(r.coverage, lang)}`} />
          <Stat label={W.collect} value={m3(r.collectYear)} sub={`${W.demand}: ${m3(r.demandYear)} ${T.perYear}`} />
          <Stat label={W.saving} value={ie ? fmtMoney(0, cur, lang) : fmtMoney(r.savingYear, cur, lang)} sub={ie ? W.noSavingIE : `${m3(r.used)} ${T.perYear}`} />
          <Stat label={W.payback} value={payback ? t(T.years, { n: fmtNum(payback, lang, payback < 10 ? 1 : 0) }) : "—"} sub={payback ? undefined : W.tankPriceHelp} />
        </div>
        <MonthChart
          title={W.chart}
          months={T.months}
          unit="L"
          lang={lang}
          series={[
            { label: W.legendCollect, values: r.collect, kind: "bar", color: C.leaf },
            { label: W.legendDemand, values: r.demand, kind: "line", color: C.sun },
            { label: W.legendLevel, values: r.levels, kind: "line", color: C.forest },
          ]}
        />
        <div className="card p-5">
          <h3 className="font-display text-[15px] font-semibold text-forest">{W.curve}</h3>
          <p className="text-[13.5px] text-ink-muted">{W.curveHelp}</p>
          <ul className="mt-4 space-y-1.5">
            {r.curve.map((c) => {
              const on = c.tank === r.tank;
              return (
                <li key={c.tank} className="grid grid-cols-[4.5rem_minmax(0,1fr)_3.5rem] items-center gap-3 text-[13.5px]">
                  <span className={`tabular-nums ${on ? "font-bold text-forest" : "text-ink-muted"}`}>{fmtNum(c.tank, lang, 0)} L</span>
                  <span className="h-3 overflow-hidden rounded-full bg-sand-200">
                    <span className={`block h-full rounded-full transition-[width] duration-300 ${on ? "bg-forest" : "bg-leaf/70"}`} style={{ width: `${(c.used / maxUsed) * 100}%` }} />
                  </span>
                  <span className={`text-right tabular-nums ${on ? "font-bold text-forest" : "text-ink-muted"}`}>{r.demandYear ? fmtPct(c.used / r.demandYear, lang) : "—"}</span>
                </li>
              );
            })}
          </ul>
        </div>
        <HowItWorks T={T} items={W.how} guide={guide} />
      </div>
    </div>
  );
}
