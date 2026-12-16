"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { fmtNum, t } from "@/lib/i18n";
import { INTL_LOCALE, type Locale } from "@/lib/i18n/config";
import { TOOL_TEXT } from "@/lib/tools/text";
import type { Frost } from "@/lib/tools/frost-fetch";
import type { Place, ToolCountry } from "@/lib/tools/places";
import { CROPS, climateType, inSpans, plan, type CropGroup, type CropPlan, type Span } from "@/lib/tools/sowing";
import { HowItWorks, LocationPicker, Range, Stat, Toggle, type Loc } from "./kit";

type Props = {
  lang: Locale;
  countries: { code: ToolCountry; name: string }[];
  places: Record<string, Place[]>;
  frost: Record<string, Frost>;
  initialCountry: ToolCountry;
  guide: { href: string; title: string } | null;
};

const LANES = [
  { key: "seedbed", color: "#d99a2b" },
  { key: "outdoor", color: "#5B8C65" },
  { key: "harvest", color: "#183D32" },
] as const;
const GROUPS: CropGroup[] = ["summer", "cool", "staple", "fruit", "herb"];
/** Se plantan (tubérculo o diente), aunque no lleven semillero. */
const PLANTED = ["potato", "garlic"];
const MONTH_START = [1, 32, 60, 91, 121, 152, 182, 213, 244, 274, 305, 335, 366];

/** Partes de un rango para dibujarlo: si pasa de diciembre a enero se corta en dos. */
const pieces = ([a, b]: Span): Span[] => (a <= b ? [[a, b]] : [[a, 365], [1, b]]);
const overlapsMonth = (list: Span[], m: number) => {
  for (let d = MONTH_START[m]; d < MONTH_START[m + 1]; d++) if (inSpans(list, d)) return true;
  return false;
};

export default function SowingTool({ lang, countries, places, frost, initialCountry, guide }: Props) {
  const T = TOOL_TEXT[lang];
  const S = T.sowing;
  const first = places[initialCountry][0];
  const [loc, setLoc] = useState<Loc<Frost>>({ country: initialCountry, placeId: first.id, name: first.name, lat: first.lat, region: first.region, climate: frost[`${initialCountry}:${first.id}`] });
  const [lastUser, setLastUser] = useState<number | null>(null);
  const [firstUser, setFirstUser] = useState<number | null>(null);
  const [frostOn, setFrostOn] = useState(false);
  const [sel, setSel] = useState("tomato");
  const detail = useRef<HTMLDivElement>(null);
  const [month, setMonth] = useState<number | null>(null);
  const [group, setGroup] = useState<CropGroup>("summer");
  const [today, setToday] = useState<number | null>(null);

  useEffect(() => {
    const now = new Date();
    setMonth(now.getMonth());
    setToday(Math.min(365, Math.floor((Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) - Date.UTC(now.getFullYear(), 0, 1)) / 86400000) + 1));
  }, []);

  const changeLoc = (l: Loc<Frost>) => {
    setLastUser(null);
    setFirstUser(null);
    setFrostOn(false);
    setLoc(l);
  };

  const F = loc.climate;
  const south = loc.lat < 0;
  const hasData = F.last != null;
  const frosty = hasData || frostOn;
  const last = frosty ? lastUser ?? F.last ?? (south ? 258 : 75) : null;
  const firstF = frosty ? firstUser ?? F.first ?? (hasData ? null : south ? 135 : 320) : null;

  const day = (d: number, month: "long" | "short" = "long") => new Intl.DateTimeFormat(INTL_LOCALE[lang], { day: "numeric", month, timeZone: "UTC" }).format(Date.UTC(2023, 0, d));
  const range = ([a, b]: Span) => (a === 1 && b === 365 ? S.frostFreeAll : t(S.range, { a: day(a, "short"), b: day(b, "short") }));

  const plans = useMemo(() => {
    const out: Record<string, CropPlan> = {};
    for (const c of CROPS) out[c.id] = plan(c, { tmin: F.tmin, tmax: F.tmax, last, first: firstF, south });
    return out;
  }, [F, last, firstF, south]);

  const kind = climateType(F, { last, first: firstF }, south);
  const seasonDays = last != null && firstF != null ? (firstF - last + 365) % 365 : null;
  const inGroup = CROPS.filter((c) => c.group === group);
  const crop = CROPS.find((c) => c.id === sel) ?? inGroup[0];
  const pickGroup = (g: CropGroup) => {
    setGroup(g);
    setSel(CROPS.find((c) => c.group === g)!.id);
  };
  const open = (id: string) => {
    setSel(id);
    if (window.innerWidth < 1024) requestAnimationFrame(() => detail.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  // Rangos de los deslizadores: la primavera y el otoño de cada hemisferio.
  const lastMin = south ? 182 : 1;
  const lastMax = south ? 365 : 181;
  const firstMin = south ? 1 : 182;
  const firstMax = south ? 181 : 365;

  /** Qué toca hacer con un cultivo en el mes elegido. */
  const actsFor = (id: string) => {
    if (month == null) return [];
    const c = CROPS.find((x) => x.id === id)!;
    const p = plans[id];
    const out: { lane: (typeof LANES)[number]; label: string }[] = [];
    if (overlapsMonth(p.seedbed, month)) out.push({ lane: LANES[0], label: S.act.seedbed });
    if (overlapsMonth(p.outdoor, month)) out.push({ lane: LANES[1], label: c.method === "transplant" || PLANTED.includes(c.id) ? S.act.plant : S.act.sow });
    if (overlapsMonth(p.harvest, month)) out.push({ lane: LANES[2], label: S.act.harvest });
    return out;
  };
  const name = (id: string) => S.names[id as keyof typeof S.names];
  const P = plans[crop.id];
  const method = PLANTED.includes(crop.id) ? S.methods.planted : S.methods[crop.method];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-start">
        <div className="min-w-0 space-y-5">
          <LocationPicker T={T} countries={countries} places={places} climate={frost} loc={loc} onChange={changeLoc} api="/api/frost" />
          <fieldset className="card space-y-5 p-5">
            <legend className="sr-only">{S.frostTitle}</legend>
            <div>
              <h2 className="font-display text-[15px] font-semibold text-forest">{S.frostTitle}</h2>
              <p className="help mt-1">{hasData ? S.frostHelp : t(S.noFrost, { n: F.frostYears, y: F.years })}</p>
            </div>
            {!hasData && <Toggle label={S.frostToggle} checked={frostOn} onChange={setFrostOn} />}
            {frosty && last != null && (
              <>
                <Range label={S.lastFrost} value={last} onChange={setLastUser} min={lastMin} max={lastMax} format={(v) => day(v)} mark={hasData && F.last != null ? { value: F.last, label: t(S.dataMark, { place: loc.name }) } : undefined} />
                <Range label={S.firstFrost} value={firstF ?? firstMax} onChange={setFirstUser} min={firstMin} max={firstMax} format={(v) => (firstF == null ? S.noFirst : day(v))} mark={hasData && F.first != null ? { value: F.first, label: t(S.dataMark, { place: loc.name }) } : undefined} />
              </>
            )}
          </fieldset>
        </div>
        <div className="grid min-w-0 grid-cols-2 gap-3" aria-live="polite">
          <Stat tone="strong" label={S.lastFrost} value={last != null ? day(last) : "—"} sub={hasData && lastUser == null && F.lastSafe != null ? t(S.safe, { d: day(F.lastSafe) }) : !frosty ? t(S.noFrost, { n: F.frostYears, y: F.years }) : undefined} />
          <Stat label={S.firstFrost} value={firstF != null ? day(firstF) : frosty ? S.noFirst : "—"} />
          <Stat label={S.frostFree} value={seasonDays != null ? fmtNum(seasonDays, lang, 0) : S.frostFreeAll} />
          <Stat label={S.climate} value={S.climates[kind]} sub={S.climateHelp[kind]} />
        </div>
      </div>

      <section className="card overflow-hidden">
        <div className="border-b border-sand-200 p-5 sm:px-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-semibold text-forest">{S.crops}</h2>
            <div className="flex items-center gap-2">
              <span className="text-[14px] font-semibold">{month != null ? t(S.monthTitle, { m: T.monthsLong[month] }) : ""}</span>
              <button type="button" aria-label={S.prev} onClick={() => setMonth((m) => ((m ?? 0) + 11) % 12)} className="grid h-9 w-9 place-items-center rounded-full border-2 border-sand-300 bg-white hover:border-leaf">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m12.5 5-5 5 5 5" /></svg>
              </button>
              <button type="button" aria-label={S.next} onClick={() => setMonth((m) => ((m ?? 0) + 1) % 12)} className="grid h-9 w-9 place-items-center rounded-full border-2 border-sand-300 bg-white hover:border-leaf">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m7.5 5 5 5-5 5" /></svg>
              </button>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label={S.section}>
            {GROUPS.map((g) => (
              <button key={g} type="button" aria-pressed={g === group} onClick={() => pickGroup(g)} className={`rounded-full border-2 px-4 py-1.5 text-[14px] font-semibold transition-colors ${g === group ? "border-forest bg-forest text-sand" : "border-sand-300 bg-white hover:border-leaf"}`}>
                {S.groups[g]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="min-w-0 p-5 sm:px-7">
            <p className="mb-3 text-[14px] text-ink-muted">{S.tapHint}</p>
            <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {inGroup.map((c) => {
                const acts = actsFor(c.id);
                const issue = plans[c.id].issue;
                const on = c.id === crop.id;
                return (
                  <li key={c.id}>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => open(c.id)}
                      className={`flex h-full min-h-[5.25rem] w-full flex-col items-start gap-2 rounded-xl border-2 p-3 text-left transition-colors ${on ? "border-forest bg-leaf-100/70" : "border-sand-300 bg-white hover:border-leaf"}`}
                    >
                      <span className="font-display text-[16px] font-semibold leading-tight text-forest">{name(c.id)}</span>
                      {issue ? (
                        <span className="text-[12.5px] leading-snug text-ink-muted">{S.issue[issue].split(":")[0]}</span>
                      ) : acts.length ? (
                        <span className="flex flex-wrap gap-x-2.5 gap-y-1">
                          {acts.map((a) => (
                            <span key={a.label} className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold">
                              <span aria-hidden className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: a.lane.color }} />
                              {a.label}
                            </span>
                          ))}
                        </span>
                      ) : (
                        <span className="text-[12.5px] text-ink-muted">{S.idle}</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div ref={detail} className="min-w-0 scroll-mt-24 border-t border-sand-200 bg-sand/50 p-5 sm:px-7 lg:border-l lg:border-t-0" aria-live="polite">
            <h3 className="font-display text-2xl font-semibold text-forest">{name(crop.id)}</h3>
            <p className="mt-1 text-[14px] text-ink-muted">{method}</p>
            {P.issue ? (
              <p className="mt-5 rounded-lg bg-white p-4 text-[15px] leading-relaxed">{S.issue[P.issue]}</p>
            ) : (
              <>
                <dl className="mt-5 space-y-3">
                  {LANES.filter((l) => P[l.key].length).map((l) => (
                    <div key={l.key} className="flex items-start gap-3">
                      <span aria-hidden className="mt-1.5 h-3 w-3 shrink-0 rounded-full" style={{ background: l.color }} />
                      <div>
                        <dt className="text-[13.5px] font-semibold text-ink-muted">{S.legend[l.key]}</dt>
                        <dd className="text-[15.5px] font-semibold">{P[l.key].map(range).join(" · ")}</dd>
                      </div>
                    </div>
                  ))}
                </dl>
                <div className="mt-6" aria-hidden>
                  <p className="mb-2 text-[13.5px] font-semibold text-ink-muted">{S.yearTitle}</p>
                  <div className="grid grid-cols-12 text-center text-[11px] font-semibold text-ink-muted">
                    {T.months.map((m, i) => <span key={m} className={i === month ? "text-forest" : ""}>{m.slice(0, 1)}</span>)}
                  </div>
                  <div className="relative mt-1 rounded-lg bg-white py-2.5">
                    <div className="pointer-events-none absolute inset-0 grid grid-cols-12">
                      {T.months.map((m, i) => <span key={m} className={`${i ? "border-l border-sand-200" : ""} ${i === month ? "bg-leaf-100/70" : ""}`} />)}
                    </div>
                    {today != null && <span className="absolute inset-y-0 w-0.5 bg-sun" style={{ left: `${((today - 1) / 365) * 100}%` }} />}
                    <div className="relative space-y-1.5 px-0.5">
                      {LANES.map((l) => (
                        <div key={l.key} className="relative h-2.5">
                          {P[l.key].flatMap(pieces).map(([a, b]) => (
                            <span key={`${a}-${b}`} className="absolute inset-y-0 rounded-full" style={{ left: `${((a - 1) / 365) * 100}%`, width: `${Math.max(((b - a + 1) / 365) * 100, 1)}%`, background: l.color }} />
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                  {today != null && (
                    <p className="mt-2 flex items-center gap-2 text-[12.5px] text-ink-muted"><span className="h-3 w-0.5 bg-sun" />{S.today}</p>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      <HowItWorks T={T} items={S.how} guide={guide} disclaimer={S.disclaimer} />
    </div>
  );
}
