"use client";
import { useEffect, useMemo, useState } from "react";
import { fmtNum, t } from "@/lib/i18n";
import { INTL_LOCALE, type Locale } from "@/lib/i18n/config";
import { TOOL_TEXT } from "@/lib/tools/text";
import type { Frost } from "@/lib/tools/frost-fetch";
import type { Place, ToolCountry } from "@/lib/tools/places";
import { CROPS, DEFAULT_CROPS, climateType, inSpans, plan, type CropGroup, type CropPlan, type Span } from "@/lib/tools/sowing";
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
  const [picked, setPicked] = useState<string[]>(DEFAULT_CROPS);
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
  const chosenAll = CROPS.filter((c) => picked.includes(c.id));
  // El mes y el calendario muestran solo el apartado elegido.
  const chosen = chosenAll.filter((c) => c.group === group);
  const inGroup = CROPS.filter((c) => c.group === group).map((c) => c.id);
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  // Rangos de los deslizadores: la primavera y el otoño de cada hemisferio.
  const lastMin = south ? 182 : 1;
  const lastMax = south ? 365 : 181;
  const firstMin = south ? 1 : 182;
  const firstMax = south ? 181 : 365;

  const todo = month == null ? [] : chosen.flatMap((c) => {
    const p = plans[c.id];
    const acts: string[] = [];
    if (overlapsMonth(p.seedbed, month)) acts.push(S.act.seedbed);
    if (overlapsMonth(p.outdoor, month)) acts.push(c.method === "transplant" || PLANTED.includes(c.id) ? S.act.plant : S.act.sow);
    if (overlapsMonth(p.harvest, month)) acts.push(S.act.harvest);
    return acts.length ? [{ id: c.id, acts }] : [];
  });

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:items-start">
      <div className="min-w-0 space-y-7">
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
              <Range
                label={S.lastFrost}
                value={last}
                onChange={setLastUser}
                min={lastMin}
                max={lastMax}
                format={(v) => day(v)}
                mark={hasData && F.last != null ? { value: F.last, label: t(S.dataMark, { place: loc.name }) } : undefined}
              />
              <Range
                label={S.firstFrost}
                value={firstF ?? firstMax}
                onChange={setFirstUser}
                min={firstMin}
                max={firstMax}
                format={(v) => (firstF == null ? S.noFirst : day(v))}
                mark={hasData && F.first != null ? { value: F.first, label: t(S.dataMark, { place: loc.name }) } : undefined}
              />
            </>
          )}
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="label">{S.crops}</legend>
          <div className="mb-4 flex flex-wrap gap-1.5" role="group" aria-label={S.section}>
            {GROUPS.map((g) => {
              const n = CROPS.filter((c) => c.group === g && picked.includes(c.id)).length;
              const on = g === group;
              return (
                <button
                  key={g}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGroup(g)}
                  className={`shrink-0 rounded-lg border-2 px-3 py-2 text-left text-[14px] font-semibold leading-tight transition-colors ${on ? "border-forest bg-leaf-100/70 text-forest" : "border-sand-300 bg-white hover:border-leaf"}`}
                >
                  {S.groups[g]}
                  <span className={`ml-1.5 rounded-full px-1.5 text-[12px] tabular-nums ${on ? "bg-forest text-sand" : "bg-sand-200 text-ink-muted"}`}>{n}</span>
                </button>
              );
            })}
          </div>
          <div className="mb-3 flex gap-4 text-[14px] font-semibold">
            <button type="button" className="text-leaf underline underline-offset-4" onClick={() => setPicked((p) => [...new Set([...p, ...inGroup])])}>{S.all}</button>
            <button type="button" className="text-leaf underline underline-offset-4" onClick={() => setPicked((p) => p.filter((x) => !inGroup.includes(x)))}>{S.none}</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {CROPS.filter((c) => c.group === group).map((c) => {
              const on = picked.includes(c.id);
              return (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggle(c.id)}
                  className={`rounded-full border-2 px-3.5 py-1.5 text-[14px] font-semibold transition-colors ${on ? "border-forest bg-forest text-sand" : "border-sand-300 bg-white text-ink hover:border-leaf"}`}
                >
                  {S.names[c.id as keyof typeof S.names]}
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="space-y-5 lg:sticky lg:top-24" aria-live="polite">
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          <Stat
            tone="strong"
            label={S.lastFrost}
            value={last != null ? day(last) : "—"}
            sub={hasData && lastUser == null && F.lastSafe != null ? t(S.safe, { d: day(F.lastSafe) }) : !frosty ? t(S.noFrost, { n: F.frostYears, y: F.years }) : undefined}
          />
          <Stat label={S.firstFrost} value={firstF != null ? day(firstF) : frosty ? S.noFirst : "—"} />
          <Stat label={S.frostFree} value={seasonDays != null ? fmtNum(seasonDays, lang, 0) : S.frostFreeAll} />
          <Stat label={S.climate} value={S.climates[kind]} sub={S.climateHelp[kind]} />
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-semibold text-forest">{month != null ? t(S.monthTitle, { m: T.monthsLong[month] }) : S.monthTitle.replace("{m}", "…")}</h2>
            <div className="flex gap-1">
              <button type="button" aria-label={S.prev} onClick={() => setMonth((m) => ((m ?? 0) + 11) % 12)} className="grid h-9 w-9 place-items-center rounded-full border-2 border-sand-300 hover:border-leaf">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m12.5 5-5 5 5 5" /></svg>
              </button>
              <button type="button" aria-label={S.next} onClick={() => setMonth((m) => ((m ?? 0) + 1) % 12)} className="grid h-9 w-9 place-items-center rounded-full border-2 border-sand-300 hover:border-leaf">
                <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m7.5 5 5 5-5 5" /></svg>
              </button>
            </div>
          </div>
          {!chosen.length ? (
            <p className="mt-3 text-[15px] text-ink-muted">{S.pickSome}</p>
          ) : todo.length ? (
            <ul className="mt-3 divide-y divide-sand-200">
              {todo.map((x) => (
                <li key={x.id} className="flex flex-wrap items-center justify-between gap-2 py-2.5">
                  <span className="font-semibold">{S.names[x.id as keyof typeof S.names]}</span>
                  <span className="flex flex-wrap gap-1.5">
                    {x.acts.map((a) => {
                      const lane = a === S.act.seedbed ? LANES[0] : a === S.act.harvest ? LANES[2] : LANES[1];
                      return (
                        <span key={a} className="inline-flex items-center gap-1.5 rounded-full bg-sand px-2.5 py-1 text-[13px] font-semibold">
                          <span aria-hidden className="h-2.5 w-2.5 rounded-full" style={{ background: lane.color }} />
                          {a}
                        </span>
                      );
                    })}
                  </span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-[15px] text-ink-muted">{S.nothing}</p>
          )}
        </div>

        <div className="card p-5">
          <h2 className="font-display text-lg font-semibold text-forest">{S.calendar}: <span className="text-ink-muted">{S.groups[group]}</span></h2>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[13.5px]">
            {LANES.map((l) => (
              <li key={l.key} className="inline-flex items-center gap-2">
                <span aria-hidden className="h-2 w-6 rounded-full" style={{ background: l.color }} />
                {S.legend[l.key]}
              </li>
            ))}
          </ul>
          {chosen.length ? (
            <div className="mt-4" aria-hidden>
              <div className="grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[8rem_minmax(0,1fr)]">
                <span />
                <div className="relative grid grid-cols-12 pb-1 text-center text-[11.5px] font-semibold text-ink-muted">
                  {T.months.map((m) => <span key={m}>{m.slice(0, 1)}<span className="hidden sm:inline">{m.slice(1)}</span></span>)}
                </div>
                {chosen.map((c) => {
                  const p = plans[c.id];
                  return (
                    <div key={c.id} className="contents">
                      <span className="self-center truncate py-2 text-[13.5px] font-semibold leading-tight">{S.names[c.id as keyof typeof S.names]}</span>
                      <div className="relative border-t border-sand-200 py-2">
                        <div className="pointer-events-none absolute inset-0 grid grid-cols-12">
                          {T.months.map((m, i) => <span key={m} className={i ? "border-l border-sand-200" : ""} />)}
                        </div>
                        {today != null && <span className="absolute inset-y-0 w-0.5 bg-sun/80" style={{ left: `${((today - 1) / 365) * 100}%` }} />}
                        {p.issue ? (
                          <p className="relative rounded-md bg-sand/90 px-2 py-1 text-[12.5px] leading-snug text-ink-muted">{S.issue[p.issue]}</p>
                        ) : (
                          <div className="relative space-y-[3px]">
                            {LANES.map((l) => (
                              <div key={l.key} className="relative h-1.5">
                                {p[l.key].flatMap(pieces).map(([a, b]) => (
                                  <span
                                    key={`${a}-${b}`}
                                    title={`${S.legend[l.key]}: ${range([a, b])}`}
                                    className="absolute inset-y-0 rounded-full"
                                    style={{ left: `${((a - 1) / 365) * 100}%`, width: `${Math.max(((b - a + 1) / 365) * 100, 0.8)}%`, background: l.color }}
                                  />
                                ))}
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
              {today != null && (
                <p className="mt-2 flex items-center gap-2 text-[12.5px] text-ink-muted">
                  <span className="h-3 w-0.5 bg-sun" />
                  {S.today}
                </p>
              )}
            </div>
          ) : (
            <p className="mt-3 text-[15px] text-ink-muted">{S.pickSome}</p>
          )}
          {chosen.length > 0 && (
            <div className="sr-only">
            <table>
              <caption>{S.tableCaption}</caption>
              <thead>
                <tr><th scope="col">{S.crops}</th>{LANES.map((l) => <th key={l.key} scope="col">{S.legend[l.key]}</th>)}</tr>
              </thead>
              <tbody>
                {chosen.map((c) => {
                  const p = plans[c.id];
                  return (
                    <tr key={c.id}>
                      <th scope="row">{S.names[c.id as keyof typeof S.names]}</th>
                      {p.issue ? <td colSpan={3}>{S.issue[p.issue]}</td> : LANES.map((l) => <td key={l.key}>{p[l.key].map(range).join("; ") || "—"}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            </div>
          )}
        </div>

        <HowItWorks T={T} items={S.how} guide={guide} disclaimer={S.disclaimer} />
      </div>
    </div>
  );
}
