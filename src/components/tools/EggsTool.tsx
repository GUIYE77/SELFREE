"use client";
import { useMemo, useState } from "react";
import { fmtMoney, fmtNum, t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { TOOL_TEXT } from "@/lib/tools/text";
import type { CountryPrices } from "@/lib/tools/prices";
import type { Climate } from "@/lib/tools/climate-fetch";
import type { Place, ToolCountry } from "@/lib/tools/places";
import { BREEDS, birdsNeeded, eggs, type Bird } from "@/lib/tools/eggs";
import { ProductArt } from "@/components/product-art";
import { HowItWorks, LocationPicker, MonthChart, PriceRow, Range, Seg, Stat, type Loc } from "./kit";

type Props = {
  lang: Locale;
  countries: { code: ToolCountry; name: string }[];
  places: Record<string, Place[]>;
  climate: Record<string, Climate>;
  prices: Record<string, CountryPrices>;
  initialCountry: ToolCountry;
  guide: { href: string; title: string } | null;
};

const C = { leaf: "#9cc3a4", sun: "#d99a2b" };

export default function EggsTool({ lang, countries, places, climate, prices, initialCountry, guide }: Props) {
  const T = TOOL_TEXT[lang];
  const E = T.eggs;
  const first = places[initialCountry][0];
  const [loc, setLoc] = useState<Loc>({ country: initialCountry, placeId: first.id, name: first.name, lat: first.lat, region: first.region, climate: climate[`${initialCountry}:${first.id}`] });
  const P = prices[loc.country];
  const cur = P.currency;

  const [bird, setBird] = useState<Bird>("hen");
  const [breedId, setBreedId] = useState("hybrid");
  const [people, setPeople] = useState(3);
  const [perPerson, setPerPerson] = useState(4);
  const [year, setYear] = useState<0 | 1 | 2>(0);
  const [birdsUser, setBirdsUser] = useState<number | null>(null);
  const [eggUser, setEggUser] = useState<number | null | undefined>(undefined);
  const [feedUser, setFeedUser] = useState<number | null | undefined>(undefined);

  const changeLoc = (l: Loc) => {
    if (l.country !== loc.country) { setEggUser(undefined); setFeedUser(undefined); }
    setLoc(l);
  };
  const changeBird = (b: Bird) => {
    setBird(b);
    setBreedId(b === "hen" ? "hybrid" : "khaki");
    setBirdsUser(null);
  };

  const breed = BREEDS.find((b) => b.id === breedId)!;
  const weekly = people * perPerson;
  const rec = birdsNeeded(weekly, breed, year, loc.lat);
  const birds = birdsUser ?? rec;
  const eggPrice = eggUser === undefined ? P.eggsDozen?.value ?? null : eggUser;
  const feedPrice = feedUser === undefined ? P.feedKg?.value ?? null : feedUser;
  const r = useMemo(() => eggs({ lat: loc.lat, breed, birds, eggsPerWeek: weekly, year, eggPrice, feedPrice }), [loc.lat, breed, birds, weekly, year, eggPrice, feedPrice]);
  const money = (n: number | null) => fmtMoney(n, cur, lang, n !== null && Math.abs(n) < 20 ? 2 : 0);
  const n0 = (v: number) => fmtNum(v, lang, 0);
  const n1 = (v: number) => fmtNum(v, lang, 1);
  const shown = Math.min(birds, 12);

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
      <div className="space-y-7">
        <LocationPicker T={T} countries={countries} places={places} climate={climate} loc={loc} onChange={changeLoc} />
        <Seg
          label={E.bird}
          value={bird}
          onChange={changeBird}
          options={[
            { v: "hen", label: E.hens, icon: <ProductArt kind="chicken_coop" className="h-10 w-14" /> },
            { v: "duck", label: E.ducks, icon: <ProductArt kind="duck" className="h-10 w-14" /> },
          ]}
        />
        <div>
          <p className="label">{E.breed}</p>
          <div className="grid grid-cols-2 gap-2">
            {BREEDS.filter((b) => b.bird === bird).map((b) => (
              <button
                key={b.id}
                type="button"
                aria-pressed={b.id === breedId}
                onClick={() => { setBreedId(b.id); setBirdsUser(null); }}
                className={`rounded-lg border-2 px-3 py-2.5 text-left transition-colors ${b.id === breedId ? "border-forest bg-leaf-100/60" : "border-sand-300 bg-white hover:border-leaf"}`}
              >
                <span className="block font-display text-[15px] font-semibold text-forest">{E.breeds[b.id as keyof typeof E.breeds]}</span>
                <span className="block text-[13px] text-ink-muted">{t(E.perYearBreed, { n: `${b.range[0]}–${b.range[1]}` })}</span>
              </button>
            ))}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2">
          <Range label={E.people} value={people} onChange={(v) => { setPeople(v); setBirdsUser(null); }} min={1} max={10} format={(v) => `${v}`} />
          <Range label={E.perPerson} value={perPerson} onChange={(v) => { setPerPerson(v); setBirdsUser(null); }} min={1} max={14} format={(v) => `${v}`} />
        </div>
        <p className="-mt-3 rounded-lg bg-leaf-100/60 px-4 py-2.5 text-[14.5px] text-forest">{E.weekly}: <strong className="tabular-nums">{weekly}</strong></p>
        <Seg label={E.year} value={String(year) as "0" | "1" | "2"} onChange={(v) => { setYear(Number(v) as 0 | 1 | 2); setBirdsUser(null); }} options={E.years.map((l, i) => ({ v: String(i) as "0" | "1" | "2", label: l }))} />
        <Range label={E.birds} value={birds} onChange={setBirdsUser} min={1} max={30} format={(v) => `${v}`} mark={{ value: rec, label: t(E.recommended, { n: rec }) }} />

        <div className="card px-5 py-2">
          <h2 className="pt-3 font-display text-[15px] font-semibold text-forest">{T.sources}</h2>
          <PriceRow label={E.eggPrice} price={P.eggsDozen} value={eggPrice} onChange={setEggUser} currency={cur} unit="12" lang={lang} T={T} />
          <PriceRow label={E.feedPrice} price={P.feedKg} value={feedPrice} onChange={setFeedUser} currency={cur} unit="kg" lang={lang} T={T} />
          {bird === "duck" && <p className="pb-3 pt-2 text-[12.5px] text-ink-muted">{t(E.duckEggsNote, { g: breed.weightG })}</p>}
        </div>
      </div>

      <div className="space-y-5 lg:sticky lg:top-24" aria-live="polite">
        <div className="rounded-xl bg-forest p-5 text-sand">
          <p className="text-[13.5px] font-semibold text-sand/80">{E.birds}</p>
          <div className="mt-2 flex flex-wrap items-end gap-1" aria-hidden="true">
            {Array.from({ length: shown }, (_, i) => (
              <span key={`${bird}-${i}`} className="tool-bird block rounded-md bg-sand" style={{ animationDelay: `${i * 45}ms` }}>
                <ProductArt kind={bird === "hen" ? "chicken_coop" : "duck"} className="h-11 w-14" />
              </span>
            ))}
            {birds > shown && <span className="ml-1 font-display text-lg font-bold">+{birds - shown}</span>}
          </div>
          <p className="mt-3 font-display text-[1.65rem] font-bold leading-tight">
            {birds} {bird === "hen" ? E.hens.toLowerCase() : E.ducks.toLowerCase()} · {E.breeds[breed.id as keyof typeof E.breeds]}
          </p>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat label={E.laidYear} value={n0(r.perYear)} sub={t(E.weekAvg, { n: n0(r.perWeekAvg) })} />
          <Stat label={E.short} value={r.shortMonths ? `${r.shortMonths}` : E.shortNone} sub={t(E.lowMonth, { m: T.monthsLong[r.lowMonth] })} />
          <Stat label={E.storeValue} value={money(r.storeValue)} sub={T.perYear} />
        </div>
        <MonthChart
          title={E.chart}
          months={T.months}
          unit=""
          lang={lang}
          series={[
            { label: E.legendLaid, values: r.months.map((m) => m.laid), kind: "bar", color: C.leaf },
            { label: E.legendWant, values: r.months.map((m) => m.want), kind: "line", color: C.sun },
          ]}
        />
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat label={E.feed} value={t(E.feedMonth, { kg: n1(r.feedKgMonth) })} sub={r.feedCost === null ? undefined : `${E.feedCost}: ${money(r.feedCost)}`} />
          <Stat label={E.costPerDozen} value={money(r.costPerDozen)} sub={eggPrice !== null ? `${E.eggPrice}: ${money(eggPrice)}` : undefined} />
        </div>
        <div className="card p-5">
          <h3 className="font-display text-[15px] font-semibold text-forest">{E.space}</h3>
          <dl className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 text-[14.5px] sm:grid-cols-4">
            <div><dt className="text-ink-muted">{E.house}</dt><dd className="font-display text-lg font-bold tabular-nums text-forest">{n1(r.houseM2)} m²</dd></div>
            <div><dt className="text-ink-muted">{E.run}</dt><dd className="font-display text-lg font-bold tabular-nums text-forest">{n0(r.runM2)} m²</dd></div>
            <div><dt className="text-ink-muted">{E.water}</dt><dd className="font-display text-lg font-bold tabular-nums text-forest">{t(E.waterDay, { l: n1(r.waterLDay) })}</dd></div>
            {bird === "hen" ? (
              <div><dt className="text-ink-muted">{E.perch} · {E.nests}</dt><dd className="font-display text-lg font-bold tabular-nums text-forest">{n1(r.perchM)} m · {r.nests}</dd></div>
            ) : null}
          </dl>
          {bird === "duck" && <p className="mt-3 text-[13.5px] text-ink-muted">{E.duckNote}</p>}
        </div>
        <HowItWorks T={T} items={E.how} guide={guide} />
      </div>
    </div>
  );
}
