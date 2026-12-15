/**
 * Animaciones que se dibujan encima de cada ilustración, en sus mismas coordenadas
 * (400×260, o 800×600 en la de inicio). Cada escena del guion elige las suyas y
 * empiezan cuando la voz empieza esa escena.
 */
import { Easing, interpolate } from "remotion";

const K = {
  forest: "#183d32", leaf: "#5b8c65", leafLight: "#8fbf7f", sun: "#e8a530", sunLight: "#f6c85f",
  water: "#2f8fc4", waterLight: "#5fb6e3", white: "#fffdf7", ink: "#292e2b", red: "#c8553d", night: "#16243a",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = Easing.bezier(0.34, 1.6, 0.64, 1);
const out = Easing.bezier(0.22, 1, 0.36, 1);

export type Fx = (
  | { k: "sun"; x: number; y: number; r: number }
  | { k: "rain" }
  | { k: "snow" }
  | { k: "heat" }
  | { k: "wind" }
  | { k: "night"; x?: number; y?: number }
  | { k: "drop"; x: number; y0: number; y1: number }
  | { k: "drip"; xs: number[]; y0: number; y1: number }
  | { k: "fill"; x: number; y: number; w: number; h: number }
  | { k: "bees"; x: number; y: number; r: number; n?: number }
  | { k: "sprout"; xs: number[]; y: number }
  | { k: "sparkle"; x: number; y: number }
  | { k: "steam"; x: number; y: number }
  | { k: "bubbles"; x: number; y: number; w: number; h: number }
  | { k: "ripples"; x: number; y: number }
  | { k: "egg"; x: number; y: number }
  | { k: "badge"; x: number; y: number; text: string }
  | { k: "meter"; x: number; y: number; to: number; unit: string }
  | { k: "check"; x: number; y: number }
  | { k: "cross"; x: number; y: number }
  | { k: "lock"; x: number; y: number }
  | { k: "thermo"; x: number; y: number }
  | { k: "scan"; x: number; y: number; dx: number }
  | { k: "alarm"; x: number; y: number }
) & {
  /** Palabra de la voz en la que empieza (si no, al empezar la escena). */
  at?: string;
  /** Retraso en segundos desde el inicio de la escena (lo calcula la cámara a partir de at). */
  d?: number;
};

/** Número pseudoaleatorio estable (los fotogramas deben ser deterministas). */
const rnd = (i: number) => {
  const s = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};

type P = { fx: Fx; t: number; W: number; H: number; u: number };

const One: React.FC<P> = ({ fx, t, W, H, u }) => {
  switch (fx.k) {
    case "sun": {
      const g = 1 + 0.12 * Math.sin(t * 4);
      return (
        <g transform={`translate(${fx.x} ${fx.y})`}>
          <circle r={fx.r * 1.9 * g} fill={K.sunLight} opacity={0.22} />
          <g transform={`rotate(${t * 40})`}>
            {[...Array(10)].map((_, i) => (
              <line key={i} x1={0} y1={-fx.r * 1.35} x2={0} y2={-fx.r * (1.7 + 0.12 * Math.sin(t * 6 + i))} stroke={K.sun} strokeWidth={3 * u} strokeLinecap="round" transform={`rotate(${i * 36})`} />
            ))}
          </g>
        </g>
      );
    }
    case "rain":
      return (
        <g>
          {[...Array(26)].map((_, i) => {
            const x = rnd(i) * W;
            const y = ((rnd(i + 50) * H + t * H * 1.4) % (H * 1.1)) - 20 * u;
            return <line key={i} x1={x} y1={y} x2={x - 4 * u} y2={y + 14 * u} stroke={K.water} strokeWidth={2.4 * u} strokeLinecap="round" opacity={0.75} />;
          })}
        </g>
      );
    case "snow": {
      const o = interpolate(t, [0, 0.4], [0, 1], clamp);
      return (
        <g opacity={o}>
          {[...Array(28)].map((_, i) => {
            const x = rnd(i) * W + Math.sin(t * 2 + i) * 8 * u;
            const y = ((rnd(i + 9) * H + t * H * 0.25) % H);
            return <circle key={i} cx={x} cy={y} r={(2 + rnd(i + 3) * 2.5) * u} fill={K.white} stroke="#c9d6dc" strokeWidth={0.8 * u} />;
          })}
        </g>
      );
    }
    case "heat":
      return (
        <g opacity={interpolate(t, [0, 0.5], [0, 0.7], clamp)}>
          {[0, 1, 2, 3, 4].map((i) => {
            const x = (60 + i * 70) * u;
            const y = ((H - ((t * 60 * u + i * 40 * u) % H)));
            return <path key={i} d={`M${x} ${y} q ${8 * u} ${-10 * u} 0 ${-20 * u} q ${-8 * u} ${-10 * u} 0 ${-20 * u}`} stroke={K.red} strokeWidth={3 * u} fill="none" strokeLinecap="round" opacity={0.55} />;
          })}
        </g>
      );
    case "wind":
      return (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const x = ((t * 260 * u + i * 110 * u) % (W + 200 * u)) - 150 * u;
            const y = (50 + i * 45) * u;
            return <path key={i} d={`M${x} ${y} h ${90 * u} c ${20 * u} 0 ${20 * u} ${-18 * u} ${6 * u} ${-18 * u}`} stroke={K.white} strokeWidth={4 * u} fill="none" strokeLinecap="round" opacity={0.85} />;
          })}
        </g>
      );
    case "night": {
      const o = interpolate(t, [0, 0.9], [0, 1], { ...clamp, easing: out });
      return (
        <g>
          <rect width={W} height={H} fill={K.night} opacity={0.5 * o} />
          <g transform={`translate(${fx.x ?? W * 0.85} ${(fx.y ?? H * 0.2) - (1 - o) * 40 * u})`} opacity={o}>
            <circle r={18 * u} fill="#f3ecd0" />
            <circle cx={9 * u} cy={-6 * u} r={16 * u} fill={K.night} opacity={0.5} />
          </g>
          {[...Array(8)].map((_, i) => (
            <circle key={i} cx={rnd(i + 70) * W} cy={rnd(i + 80) * H * 0.4} r={1.6 * u} fill="#fff" opacity={o * (0.5 + 0.5 * Math.sin(t * 5 + i))} />
          ))}
        </g>
      );
    }
    case "drop": {
      const c = (t % 1.3) / 1.3;
      const y = fx.y0 + (fx.y1 - fx.y0) * Math.min(1, c / 0.55) ** 2;
      const rip = interpolate(c, [0.55, 1], [0, 1], clamp);
      return (
        <g>
          {c < 0.55 && <path transform={`translate(${fx.x} ${y}) scale(${u})`} d="M0 -12 C0 -12 -8 0 -8 5 C-8 10 -4 13 0 13 C4 13 8 10 8 5 C8 0 0 -12 0 -12Z" fill={K.waterLight} stroke={K.water} strokeWidth={1.5} />}
          {rip > 0 && <ellipse cx={fx.x} cy={fx.y1} rx={(6 + 28 * rip) * u} ry={(2 + 7 * rip) * u} fill="none" stroke={K.white} strokeWidth={2.5 * u} opacity={1 - rip} />}
        </g>
      );
    }
    case "drip":
      return (
        <g>
          {fx.xs.map((x, i) => (
            <One key={i} fx={{ k: "drop", x, y0: fx.y0, y1: fx.y1 }} t={t + i * 0.37} W={W} H={H} u={u} />
          ))}
        </g>
      );
    case "fill": {
      const p = interpolate(t, [0.2, 2.2], [0.1, 0.9], { ...clamp, easing: out });
      const h = fx.h * p;
      const wave = Math.sin(t * 5) * 2 * u;
      return (
        <g>
          <clipPath id={`fill-${fx.x}`}><rect x={fx.x} y={fx.y} width={fx.w} height={fx.h} rx={4 * u} /></clipPath>
          <g clipPath={`url(#fill-${fx.x})`}>
            <path d={`M${fx.x - 5} ${fx.y + fx.h - h + wave} q ${fx.w / 4} ${-4 * u} ${fx.w / 2} 0 t ${fx.w / 2 + 10} 0 V ${fx.y + fx.h + 5} H ${fx.x - 5}Z`} fill={K.waterLight} opacity={0.85} />
          </g>
        </g>
      );
    }
    case "bees":
      return (
        <g>
          {[...Array(fx.n ?? 3)].map((_, i) => {
            const a = t * (1.6 + i * 0.3) + i * 2.1;
            const x = fx.x + Math.cos(a) * fx.r;
            const y = fx.y + Math.sin(a * 2) * fx.r * 0.45;
            const flap = Math.abs(Math.sin(t * 40 + i)) * 0.6 + 0.4;
            const dir = Math.cos(a + Math.PI / 2) > 0 ? 1 : -1;
            return (
              <g key={i} transform={`translate(${x} ${y}) scale(${dir * u * 0.9} ${u * 0.9})`}>
                <ellipse cx={-4} cy={-8} rx={6} ry={4 * flap} fill={K.white} opacity={0.9} />
                <ellipse cx={4} cy={-8} rx={6} ry={4 * flap} fill={K.white} opacity={0.9} />
                <ellipse rx={9} ry={6} fill={K.sun} />
                <path d="M-2 -6 V6 M3 -6 V6" stroke={K.ink} strokeWidth={2} />
                <circle cx={9} r={3} fill={K.ink} />
              </g>
            );
          })}
        </g>
      );
    case "sprout":
      return (
        <g>
          {fx.xs.map((x, i) => {
            const p = interpolate(t, [0.15 + i * 0.18, 0.75 + i * 0.18], [0, 1], { ...clamp, easing: pop });
            return (
              <g key={i} transform={`translate(${x} ${fx.y}) scale(${u * p})`}>
                <path d="M0 0 V-22" stroke={K.leaf} strokeWidth={4} strokeLinecap="round" />
                <path d="M0 -14 C-14 -18 -18 -30 -14 -34 C-6 -32 0 -24 0 -14Z" fill={K.leafLight} />
                <path d="M0 -18 C14 -24 20 -36 16 -40 C6 -38 0 -30 0 -18Z" fill={K.leaf} />
              </g>
            );
          })}
        </g>
      );
    case "sparkle":
      return (
        <g>
          {[[-30, -14, 0], [26, -24, 0.35], [8, 22, 0.7]].map(([dx, dy, d], i) => {
            const c = ((t + d) % 1.4) / 1.4;
            const s = Math.sin(c * Math.PI);
            return (
              <path key={i} transform={`translate(${fx.x + dx * u} ${fx.y + dy * u}) rotate(${c * 90}) scale(${s * u})`} d="M0 -10 L2.5 -2.5 L10 0 L2.5 2.5 L0 10 L-2.5 2.5 L-10 0 L-2.5 -2.5Z" fill={K.sunLight} />
            );
          })}
        </g>
      );
    case "steam":
      return (
        <g>
          {[0, 1, 2].map((i) => {
            const c = ((t * 0.7 + i / 3) % 1);
            return (
              <path key={i} transform={`translate(${fx.x + (i - 1) * 14 * u} ${fx.y - c * 50 * u}) scale(${u})`} d="M0 0 q 7 -8 0 -16 q -7 -8 0 -16" stroke={K.white} strokeWidth={4} fill="none" strokeLinecap="round" opacity={Math.sin(c * Math.PI) * 0.9} />
            );
          })}
        </g>
      );
    case "bubbles":
      return (
        <g>
          {[...Array(9)].map((_, i) => {
            const c = ((t * 0.6 + rnd(i)) % 1);
            return <circle key={i} cx={fx.x + rnd(i + 5) * fx.w} cy={fx.y + fx.h - c * fx.h} r={(2 + rnd(i + 2) * 3) * u} fill="none" stroke={K.white} strokeWidth={1.8 * u} opacity={Math.sin(c * Math.PI)} />;
          })}
        </g>
      );
    case "ripples":
      return (
        <g>
          {[0, 1, 2].map((i) => {
            const c = ((t * 0.5 + i / 3) % 1);
            return <ellipse key={i} cx={fx.x} cy={fx.y} rx={(20 + 90 * c) * u} ry={(4 + 16 * c) * u} fill="none" stroke={K.white} strokeWidth={2.5 * u} opacity={(1 - c) * 0.8} />;
          })}
        </g>
      );
    case "egg": {
      const p = interpolate(t, [0.2, 0.7], [0, 1], { ...clamp, easing: pop });
      const bounce = Math.abs(Math.sin(t * 5)) * 6 * u * Math.max(0, 1 - t / 3);
      return (
        <g transform={`translate(${fx.x} ${fx.y - bounce}) scale(${p * u})`}>
          <ellipse rx={9} ry={11} fill="#efe2c4" stroke="#d8c7a0" strokeWidth={1.5} />
          <ellipse cx={-3} cy={-4} rx={2.5} ry={4} fill={K.white} opacity={0.8} />
        </g>
      );
    }
    case "badge": {
      const p = interpolate(t, [0.25, 0.7], [0, 1], { ...clamp, easing: pop });
      const wob = Math.sin(t * 3) * 3;
      const w = (fx.text.length * 11 + 26) * u;
      return (
        <g transform={`translate(${fx.x} ${fx.y}) rotate(${wob}) scale(${p})`}>
          <rect x={-w / 2} y={-19 * u} width={w} height={38 * u} rx={19 * u} fill={K.sun} stroke={K.white} strokeWidth={3 * u} />
          <text textAnchor="middle" y={7 * u} fontFamily="Young Serif" fontSize={21 * u} fill={K.forest}>{fx.text}</text>
        </g>
      );
    }
    case "meter": {
      const p = interpolate(t, [0.2, 0.7], [0, 1], { ...clamp, easing: pop });
      const v = interpolate(t, [0.5, 2.5], [0, fx.to], { ...clamp, easing: out });
      const txt = `${v.toFixed(fx.to < 10 ? 1 : 0).replace(".", ",")} ${fx.unit}`;
      return (
        <g transform={`translate(${fx.x} ${fx.y}) scale(${p * u})`}>
          <rect x={-58} y={-22} width={116} height={44} rx={10} fill={K.forest} stroke={K.white} strokeWidth={3} />
          <text textAnchor="middle" y={8} fontFamily="Barlow" fontWeight={600} fontSize={22} fill={K.sunLight}>{txt}</text>
        </g>
      );
    }
    case "check":
    case "cross": {
      const p = interpolate(t, [0.2, 0.55], [0, 1], { ...clamp, easing: pop });
      const d = interpolate(t, [0.45, 0.9], [1, 0], clamp);
      const col = fx.k === "check" ? K.leaf : K.red;
      return (
        <g transform={`translate(${fx.x} ${fx.y}) scale(${p * u})`}>
          <circle r={20} fill={col} stroke={K.white} strokeWidth={3} />
          {fx.k === "check" ? (
            <path d="M-9 1 L-3 8 L10 -7" stroke={K.white} strokeWidth={4.5} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={d} />
          ) : (
            <path d="M-8 -8 L8 8 M8 -8 L-8 8" stroke={K.white} strokeWidth={4.5} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={d} />
          )}
        </g>
      );
    }
    case "lock": {
      const p = interpolate(t, [0.2, 0.55], [0, 1], { ...clamp, easing: pop });
      const close = interpolate(t, [0.8, 1.1], [9, 0], { ...clamp, easing: Easing.in(Easing.cubic) });
      return (
        <g transform={`translate(${fx.x} ${fx.y}) scale(${p * u})`}>
          <path d={`M-9 ${-4 - close} V-12 a9 9 0 0 1 18 0 V-4`} stroke={K.ink} strokeWidth={4} fill="none" />
          <rect x={-14} y={-4} width={28} height={22} rx={4} fill={K.sun} stroke={K.ink} strokeWidth={2.5} />
          <circle cy={6} r={3} fill={K.ink} />
        </g>
      );
    }
    case "thermo": {
      const p = interpolate(t, [0.1, 0.45], [0, 1], { ...clamp, easing: pop });
      const lv = interpolate(t, [0.5, 2], [0.15, 0.95], { ...clamp, easing: out });
      return (
        <g transform={`translate(${fx.x} ${fx.y}) scale(${p * u})`}>
          <rect x={-8} y={-50} width={16} height={70} rx={8} fill={K.white} stroke={K.ink} strokeWidth={2.5} />
          <rect x={-4} y={-46 + 62 * (1 - lv)} width={8} height={62 * lv} rx={4} fill={K.red} />
          <circle cy={26} r={12} fill={K.red} stroke={K.ink} strokeWidth={2.5} />
          <text x={18} y={-30} fontFamily="Young Serif" fontSize={22} fill={K.red} opacity={interpolate(t, [1.6, 2], [0, 1], clamp)}>40°</text>
        </g>
      );
    }
    case "scan": {
      const x = fx.x + Math.sin(t * 1.6) * fx.dx;
      return (
        <g transform={`translate(${x} ${fx.y}) scale(${u * interpolate(t, [0, 0.35], [0, 1], { ...clamp, easing: pop })})`}>
          <circle r={22} fill={K.white} opacity={0.35} stroke={K.forest} strokeWidth={5} />
          <path d="M16 16 L34 34" stroke={K.forest} strokeWidth={8} strokeLinecap="round" />
        </g>
      );
    }
    case "alarm": {
      const p = interpolate(t, [0.2, 0.55], [0, 1], { ...clamp, easing: pop });
      return (
        <g transform={`translate(${fx.x} ${fx.y}) scale(${p * u})`}>
          {[0, 1].map((i) => {
            const c = ((t * 1.2 + i / 2) % 1);
            return <circle key={i} r={18 + 26 * c} fill="none" stroke={K.red} strokeWidth={3} opacity={1 - c} />;
          })}
          <circle r={17} fill={K.white} stroke={K.ink} strokeWidth={3} />
          <circle r={6} fill={Math.sin(t * 10) > 0 ? K.red : "#f2b2a5"} />
        </g>
      );
    }
  }
};

export const FxLayer: React.FC<{ list: Fx[]; t: number; W: number; H: number; u: number; fade?: number }> = ({ list, t, W, H, u, fade = 1 }) => (
  <svg viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: fade, overflow: "visible" }}>
    {list.map((fx, i) => (t >= (fx.d ?? 0) ? <One key={i} fx={fx} t={t - (fx.d ?? 0)} W={W} H={H} u={u} /> : null))}
  </svg>
);
