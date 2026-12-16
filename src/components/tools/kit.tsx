"use client";
/* Piezas comunes de las calculadoras: controles, cifras, gráfico mensual, precios con su fuente y ubicación. */
import { useId, useState } from "react";
import { DataBadge } from "@/components/badges";
import { fmtMoney, fmtNum, t } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import type { ToolText } from "@/lib/tools/text";
import type { Price } from "@/lib/tools/prices";
import type { Climate } from "@/lib/tools/climate-fetch";
import type { Place, ToolCountry } from "@/lib/tools/places";

export function Field({ label, help, children, htmlFor }: { label: string; help?: string; children: React.ReactNode; htmlFor?: string }) {
  return (
    <div>
      <label className="label" htmlFor={htmlFor}>{label}</label>
      {children}
      {help && <p className="help">{help}</p>}
    </div>
  );
}

/** Botones de opción excluyentes, con texto de ayuda opcional bajo cada opción. */
export function Seg<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: { v: T; label: string; help?: string; icon?: React.ReactNode }[] }) {
  return (
    <fieldset>
      <legend className="label">{label}</legend>
      <div className={`grid gap-2 ${options.length === 2 ? "grid-cols-2" : options.length === 3 ? "grid-cols-3" : "grid-cols-2 sm:grid-cols-4"}`}>
        {options.map((o) => (
          <button
            key={o.v}
            type="button"
            aria-pressed={value === o.v}
            onClick={() => onChange(o.v)}
            className={`flex min-h-12 flex-col items-start gap-1 rounded-lg border-2 px-3 py-2.5 text-left transition-colors ${value === o.v ? "border-forest bg-leaf-100/70 text-forest" : "border-sand-300 bg-white hover:border-leaf"}`}
          >
            <span className="flex items-center gap-2 font-display text-[15px] font-semibold leading-tight">{o.icon}{o.label}</span>
            {o.help && <span className="text-[12.5px] leading-snug text-ink-muted">{o.help}</span>}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

/** Deslizador con la cifra al lado y marcas opcionales. */
export function Range({ label, help, value, onChange, min, max, step = 1, format, mark }: { label: string; help?: string; value: number; onChange: (v: number) => void; min: number; max: number; step?: number; format: (v: number) => string; mark?: { value: number; label: string } }) {
  const id = useId();
  const pct = ((value - min) / (max - min)) * 100;
  const markPct = mark ? ((mark.value - min) / (max - min)) * 100 : 0;
  return (
    <div>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="label !mb-0">{label}</label>
        <output htmlFor={id} className="font-display text-lg font-bold tabular-nums text-forest">{format(value)}</output>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="tool-range mt-2 w-full"
        style={{ "--fill": `${pct}%` } as React.CSSProperties}
      />
      {mark && mark.value >= min && mark.value <= max && (
        <div className="relative h-5 text-[12px] text-leaf">
          <button type="button" onClick={() => onChange(mark.value)} className={`absolute whitespace-nowrap font-semibold underline decoration-dotted underline-offset-2 ${markPct < 20 ? "" : markPct > 80 ? "-translate-x-full" : "-translate-x-1/2"}`} style={{ left: `${markPct}%` }}>
            ▲ {mark.label}
          </button>
        </div>
      )}
      {help && <p className="help">{help}</p>}
    </div>
  );
}

export function NumberInput({ value, onChange, min = 0, max, step = 1, suffix, label, id }: { value: number; onChange: (v: number) => void; min?: number; max?: number; step?: number; suffix?: string; label?: string; id?: string }) {
  return (
    <div className="relative">
      <input
        id={id}
        aria-label={label}
        type="number"
        inputMode="decimal"
        min={min}
        max={max}
        step={step}
        value={Number.isFinite(value) ? value : ""}
        onChange={(e) => onChange(e.target.value === "" ? 0 : Math.max(min, Math.min(max ?? Infinity, Number(e.target.value))))}
        className={`input tabular-nums ${suffix ? "pr-14" : ""}`}
      />
      {suffix && <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-sm text-ink-muted">{suffix}</span>}
    </div>
  );
}

export function Toggle({ label, help, checked, onChange }: { label: string; help?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border-2 border-sand-300 bg-white p-3 hover:border-leaf has-[:checked]:border-forest has-[:checked]:bg-leaf-100/60">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="mt-1 h-5 w-5 accent-forest" />
      <span>
        <span className="block font-display text-[15px] font-semibold text-forest">{label}</span>
        {help && <span className="block text-[13px] text-ink-muted">{help}</span>}
      </span>
    </label>
  );
}

/** Cifra de resultado: grande, con su etiqueta y una línea secundaria. */
export function Stat({ label, value, sub, tone = "plain" }: { label: string; value: React.ReactNode; sub?: React.ReactNode; tone?: "plain" | "strong" }) {
  return (
    <div className={`rounded-xl p-4 sm:p-5 ${tone === "strong" ? "bg-forest text-sand" : "border border-sand-300 bg-white"}`}>
      <p className={`text-[13.5px] font-semibold leading-snug ${tone === "strong" ? "text-sand/80" : "text-ink-muted"}`}>{label}</p>
      <p className={`mt-1 font-display text-[1.65rem] font-bold leading-tight tabular-nums ${tone === "strong" ? "text-sand" : "text-forest"}`}>{value}</p>
      {sub && <p className={`mt-1 text-[13px] leading-snug ${tone === "strong" ? "text-sand/80" : "text-ink-muted"}`}>{sub}</p>}
    </div>
  );
}

export type Series = { label: string; values: number[]; kind: "bar" | "line" | "bar2"; color: string };

/** Gráfico de 12 meses: barras (hasta dos series superpuestas) y una línea. Con detalle al pasar el dedo o el ratón. */
export function MonthChart({ title, months, series, unit, lang, height = 220 }: { title: string; months: string[]; series: Series[]; unit: string; lang: Locale; height?: number }) {
  const [hover, setHover] = useState<number | null>(null);
  const W = 640;
  const H = height;
  const pad = { l: 44, r: 8, t: 12, b: 26 };
  const dataMax = Math.max(1, ...series.flatMap((s) => s.values));
  const raw = dataMax / 3;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const tickStep = ([1, 2, 2.5, 5, 10].find((f) => f * mag >= raw) ?? 10) * mag;
  const nTicks = Math.ceil(dataMax / tickStep);
  const max = nTicks * tickStep;
  const step = (W - pad.l - pad.r) / 12;
  const y = (v: number) => pad.t + (H - pad.t - pad.b) * (1 - v / max);
  const ticks = Array.from({ length: nTicks + 1 }, (_, k) => k * tickStep);
  const bars = series.filter((s) => s.kind !== "line");
  const lines = series.filter((s) => s.kind === "line");
  return (
    <figure className="rounded-xl border border-sand-300 bg-white p-4">
      <figcaption className="font-display text-[15px] font-semibold text-forest">{title}</figcaption>
      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[13px] text-ink-muted">
        {series.map((s) => (
          <span key={s.label} className="inline-flex items-center gap-1.5">
            {s.kind === "line" ? <span className="h-0.5 w-4 rounded" style={{ background: s.color }} /> : <span className="h-3 w-3 rounded-sm" style={{ background: s.color }} />}
            {s.label}
          </span>
        ))}
      </div>
      <div className="relative mt-2">
        <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label={title} onMouseLeave={() => setHover(null)}>
          {ticks.map((v) => (
            <g key={v}>
              <line x1={pad.l} x2={W - pad.r} y1={y(v)} y2={y(v)} stroke="#e7e2d3" strokeWidth={1} />
              <text x={pad.l - 6} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#6b706c">{fmtNum(v, lang, 0)}</text>
            </g>
          ))}
          {months.map((m, i) => {
            const x0 = pad.l + i * step;
            const bw = step * 0.62;
            return (
              <g key={m} onMouseEnter={() => setHover(i)} onClick={() => setHover(i)}>
                <rect x={x0} y={pad.t} width={step} height={H - pad.t - pad.b} fill={hover === i ? "rgba(91,140,101,0.08)" : "transparent"} />
                {bars.map((s, k) => {
                  const v = s.values[i];
                  const w = k === 0 ? bw : bw * 0.55;
                  const x = x0 + (step - w) / 2;
                  return <rect key={s.label} x={x} y={y(v)} width={w} height={Math.max(0, y(0) - y(v))} rx={3} fill={s.color} />;
                })}
                <text x={x0 + step / 2} y={H - 8} textAnchor="middle" fontSize="11" fill="#6b706c">{m}</text>
              </g>
            );
          })}
          {lines.map((s) => (
            <g key={s.label} pointerEvents="none">
              <polyline fill="none" stroke={s.color} strokeWidth={2.5} strokeLinejoin="round" points={s.values.map((v, i) => `${pad.l + i * step + step / 2},${y(v)}`).join(" ")} />
              {s.values.map((v, i) => <circle key={i} cx={pad.l + i * step + step / 2} cy={y(v)} r={3.5} fill="#fff" stroke={s.color} strokeWidth={2} />)}
            </g>
          ))}
        </svg>
        {hover !== null && (
          <div className="pointer-events-none absolute top-0 rounded-lg bg-forest px-3 py-2 text-[12.5px] text-sand shadow-lg" style={{ left: `clamp(0px, calc(${((pad.l + hover * step + step / 2) / W) * 100}% - 70px), calc(100% - 150px))` }}>
            <p className="font-semibold">{months[hover]}</p>
            {series.map((s) => (
              <p key={s.label} className="tabular-nums">{s.label}: {fmtNum(s.values[hover], lang, 0)} {unit}</p>
            ))}
          </div>
        )}
      </div>
    </figure>
  );
}

/** Precio de referencia con su fuente; se puede cambiar. Si falta, pide al usuario que lo escriba. */
export function PriceRow({ label, price, value, onChange, currency, unit, lang, T }: { label: string; price?: Price | null; value: number | null; onChange: (v: number | null) => void; currency: string; unit: string; lang: Locale; T: ToolText }) {
  const [editing, setEditing] = useState(false);
  const isUser = value !== null && (!price || Math.abs(value - price.value) > 1e-9);
  const status = isUser ? "user" : price ? price.status : "missing";
  const label2 = { verified: T.verified, estimate: T.estimate, user: T.user, missing: T.missing }[status];
  return (
    <div className="border-b border-sand-200 py-3 last:border-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[14.5px] font-semibold text-ink">{label}</span>
        <DataBadge status={status} label={label2} />
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2">
        {editing || value === null ? (
          <div className="w-40">
            <NumberInput value={value ?? NaN} step={0.01} onChange={(v) => onChange(v)} suffix={`/${unit}`} label={`${label} (${T.yourPrice})`} />
          </div>
        ) : (
          <button type="button" onClick={() => setEditing(true)} className="font-display text-lg font-bold tabular-nums text-forest underline decoration-dotted underline-offset-4">
            {fmtMoney(value, currency, lang, 2)}<span className="text-sm font-normal text-ink-muted">/{unit}</span>
          </button>
        )}
        {price && price.low !== undefined && price.high !== undefined && !isUser && (
          <span className="text-[13px] text-ink-muted">({fmtMoney(price.low, currency, lang)}–{fmtMoney(price.high, currency, lang)})</span>
        )}
        {isUser && price && (
          <button type="button" onClick={() => { onChange(price.value); setEditing(false); }} className="text-[13px] font-semibold text-leaf underline">{T.reset}</button>
        )}
      </div>
      {price && !isUser && (
        <p className="mt-1.5 text-[12.5px] leading-snug text-ink-muted">
          {T.source}: <a href={price.url} target="_blank" rel="noopener noreferrer" className="underline">{price.source}</a> · {price.date}
        </p>
      )}
      {value === null && <p className="mt-1 text-[12.5px] text-[#9b2c2c]">{T.enterPrice}</p>}
    </div>
  );
}

export type Loc<C = Climate> = { country: ToolCountry; placeId: string; name: string; lat: number; region?: string; climate: C };

/** País + ciudad de referencia o ubicación del navegador. */
export function LocationPicker<C = Climate>({ T, countries, places, climate, loc, onChange, api = "/api/climate" }: { T: ToolText; countries: { code: ToolCountry; name: string }[]; places: Record<string, Place[]>; climate: Record<string, C>; loc: Loc<C>; onChange: (l: Loc<C>) => void; api?: string }) {
  const [state, setState] = useState<"idle" | "busy" | "error">("idle");
  const pick = (country: ToolCountry, placeId: string) => {
    const p = places[country].find((x) => x.id === placeId) ?? places[country][0];
    onChange({ country, placeId: p.id, name: p.name, lat: p.lat, region: p.region, climate: climate[`${country}:${p.id}`] });
  };
  const locate = () => {
    if (!navigator.geolocation) return setState("error");
    setState("busy");
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude: lat, longitude: lon } = pos.coords;
          const r = await fetch(`${api}?lat=${lat.toFixed(2)}&lon=${lon.toFixed(2)}`);
          if (!r.ok) throw new Error();
          const c = (await r.json()) as C;
          // La región de precios es la de la ciudad de referencia más cercana del país elegido.
          const near = [...places[loc.country]].sort((a, b) => Math.hypot(a.lat - lat, a.lon - lon) - Math.hypot(b.lat - lat, b.lon - lon))[0];
          onChange({ country: loc.country, placeId: "here", name: T.located, lat, region: near?.region, climate: c });
          setState("idle");
        } catch {
          setState("error");
        }
      },
      () => setState("error"),
      { timeout: 12000, maximumAge: 600000 },
    );
  };
  return (
    <fieldset className="grid gap-3 sm:grid-cols-2">
      <legend className="label">{T.where}</legend>
      <div>
        <label className="sr-only" htmlFor="tool-country">{T.country}</label>
        <select id="tool-country" className="input" value={loc.country} onChange={(e) => pick(e.target.value as ToolCountry, "")}>
          {countries.map((c) => <option key={c.code} value={c.code}>{c.name}</option>)}
        </select>
      </div>
      <div>
        <label className="sr-only" htmlFor="tool-place">{T.place}</label>
        <select id="tool-place" className="input" value={loc.placeId} onChange={(e) => pick(loc.country, e.target.value)}>
          {loc.placeId === "here" && <option value="here">{T.located}</option>}
          {places[loc.country].map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
        </select>
      </div>
      <div className="sm:col-span-2">
        <button type="button" onClick={locate} disabled={state === "busy"} className="inline-flex items-center gap-2 text-[14px] font-semibold text-leaf underline underline-offset-4 disabled:opacity-60">
          <svg viewBox="0 0 20 20" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="10" cy="10" r="3" /><path d="M10 1.5v3M10 15.5v3M1.5 10h3M15.5 10h3" strokeLinecap="round" /></svg>
          {state === "busy" ? T.locating : T.myLocation}
        </button>
        {state === "error" && <p className="mt-1 text-[13px] text-[#9b2c2c]">{T.locateError}</p>}
      </div>
    </fieldset>
  );
}

export function HowItWorks({ T, items, guide, disclaimer }: { T: ToolText; items: string[]; guide?: { href: string; title: string } | null; disclaimer?: string }) {
  return (
    <details className="group card mt-8 overflow-hidden">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 hover:bg-sand sm:px-7 [&::-webkit-details-marker]:hidden">
        <h2 className="text-lg font-bold">{T.howTitle}</h2>
        <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 text-forest transition-transform duration-300 group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="m5 7.5 5 5 5-5" /></svg>
      </summary>
      <div className="border-t border-sand-200 px-5 pb-6 pt-4 sm:px-7">
        <ul className="space-y-2.5 text-[15px] leading-relaxed">
          {items.map((s) => <li key={s} className="flex gap-2"><span aria-hidden className="text-leaf">•</span>{s}</li>)}
        </ul>
        <p className="mt-4 text-[14px] text-ink-muted">{disclaimer ?? T.disclaimer}</p>
        {guide && <a href={guide.href} className="mt-3 inline-block font-semibold text-forest underline">{T.guideLink}: {guide.title}</a>}
      </div>
    </details>
  );
}

export const tt = t;
