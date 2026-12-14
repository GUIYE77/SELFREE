"use client";
import { useState } from "react";

/**
 * Daily bar chart with a hover tooltip (single series, one axis).
 * Thin bars with rounded data end, recessive grid, value labels only in the tooltip.
 */
export function DailyBars({
  data,
  label,
  extra,
  color = "var(--color-forest)",
}: {
  data: { d: string; n: number; extra?: number }[];
  label: string;
  extra?: string;
  color?: string;
}) {
  const [hover, setHover] = useState<number | null>(null);
  const max = Math.max(1, ...data.map((x) => x.n));
  const ticks = [max, Math.round(max / 2), 0];
  const fmt = (d: string) => new Date(d + "T00:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "short" });
  const total = data.reduce((a, b) => a + b.n, 0);

  if (total === 0) return <p className="py-10 text-center text-sm text-ink-muted">Todavía no hay datos en este periodo.</p>;

  return (
    <div>
      <div className="relative flex gap-3">
        <div className="flex h-44 flex-col justify-between text-right text-[11px] tabular-nums text-ink-muted" aria-hidden>
          {ticks.map((t, i) => <span key={i} className="-translate-y-1/2 first:translate-y-0 last:translate-y-0">{t}</span>)}
        </div>
        <div className="relative h-44 flex-1">
          {ticks.map((_, i) => (
            <div key={i} className="absolute inset-x-0 border-t border-sand-200" style={{ top: `${(i / (ticks.length - 1)) * 100}%` }} aria-hidden />
          ))}
          <div className="absolute inset-0 flex items-end gap-[2px]" role="img" aria-label={`${label}: ${total} en total`} onMouseLeave={() => setHover(null)}>
            {data.map((x, i) => (
              <div key={x.d} className="flex h-full flex-1 items-end" onMouseEnter={() => setHover(i)}>
                <div
                  className="w-full rounded-t-[4px] transition-opacity"
                  style={{ height: `${(x.n / max) * 100}%`, minHeight: x.n ? 2 : 0, background: color, opacity: hover === null || hover === i ? 1 : 0.45 }}
                />
              </div>
            ))}
          </div>
          {hover !== null && (
            <div
              className="pointer-events-none absolute -top-2 z-10 -translate-x-1/2 -translate-y-full rounded-md bg-ink px-2.5 py-1.5 text-[12px] whitespace-nowrap text-white shadow-lg"
              style={{ left: `${((hover + 0.5) / data.length) * 100}%` }}
            >
              <p className="font-semibold">{fmt(data[hover].d)}</p>
              <p className="tabular-nums">{label}: {data[hover].n}</p>
              {extra && data[hover].extra !== undefined && <p className="tabular-nums text-white/80">{extra}: {data[hover].extra}</p>}
            </div>
          )}
        </div>
      </div>
      <div className="mt-2 flex justify-between pl-8 text-[11px] text-ink-muted" aria-hidden>
        <span>{fmt(data[0].d)}</span>
        <span>{fmt(data[data.length - 1].d)}</span>
      </div>
    </div>
  );
}
