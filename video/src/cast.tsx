/**
 * Personajes animados de cada vídeo (gallinas, abejas, patos…). Se dibujan sobre la
 * ilustración «sin personajes» de la guía, en sus mismas coordenadas (400×260), y cada
 * gesto se ancla a la palabra de la voz que lo nombra: cue(escena, "palabra").
 */
import { Easing, interpolate } from "remotion";

const K = {
  forest: "#183d32", leaf: "#5b8c65", leafLight: "#8fbf7f", sand: "#f4f1e8", ink: "#292e2b",
  sun: "#e8a530", sunLight: "#f6c85f", water: "#2f8fc4", waterLight: "#5fb6e3", waterPale: "#bfe3f5",
  wood: "#8a5a35", woodLight: "#b07a4c", red: "#c8553d", white: "#fffdf7", cream: "#e9e1cf",
  egg: "#efe2c4", skin: "#e2a97e", night: "#16243a", soil: "#6b4a2e", mite: "#7a2e1f",
};
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = Easing.bezier(0.34, 1.6, 0.64, 1);
const out = Easing.bezier(0.22, 1, 0.36, 1);
const inOut = Easing.inOut(Easing.cubic);

/** 0 → 1 entre a y a + d. */
const ramp = (t: number, a: number, d = 0.45, e = out) => (a === Infinity ? 0 : interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: e }));
/** Visible entre a y b, con entrada y salida suaves. */
const win = (t: number, a: number, b = Infinity, d = 0.25) => Math.min(ramp(t, a, d), 1 - ramp(t, b, d));
/** Pequeño rebote que se apaga: para cuando algo cambia. */
const bump = (t: number, at: number) => (t < at ? 1 : 1 + 0.28 * Math.exp(-(t - at) * 7) * Math.cos((t - at) * 14));

export type Cue = (part: number, word: string) => number;
export type CastProps = { t: number; cue: Cue; P: number[]; lang?: "es" | "en" };

// ───────────────────────────── Movimiento ─────────────────────────────

type Pt = [number, number];
type Step = { at: number; to: Pt; dur?: number };
/** Recorrido de un personaje: posición, si está andando y hacia dónde mira. */
const track = (from: Pt, steps: Step[], t: number, dir0: 1 | -1 = -1) => {
  let [x, y] = from;
  let walking = false;
  let dir: number = dir0;
  for (const s of steps) {
    if (t <= s.at) break;
    const d = s.dur ?? 0.8;
    const p = interpolate(t, [s.at, s.at + d], [0, 1], { ...clamp, easing: inOut });
    if (Math.abs(s.to[0] - x) > 1) dir = s.to[0] > x ? 1 : -1;
    if (p < 1) walking = true;
    x += (s.to[0] - x) * p;
    y += (s.to[1] - y) * p;
  }
  return { x, y, walking, dir };
};

// ───────────────────────────── Piezas ─────────────────────────────

const Shadow: React.FC<{ rx: number }> = ({ rx }) => <ellipse cy={1} rx={rx} ry={rx * 0.2} fill="#000" opacity={0.13} />;

/** Gallina (o gallo) con los pies en (x, y): anda, picotea y mira a un lado. */
const Hen: React.FC<{ x: number; y: number; s?: number; dir: number; walking: boolean; t: number; seed: number; rooster?: boolean; hop?: number; peck?: boolean }> = ({ x, y, s = 0.62, dir, walking, t, seed, rooster, hop = 0, peck = true }) => {
  const ph = t * 10 + seed * 1.7;
  const bob = walking ? Math.abs(Math.sin(ph)) * 3 : 0;
  const leg = walking ? Math.sin(ph) * 5 : 0;
  const c = (t + seed * 0.73) % 2.4;
  const pk = !walking && peck && c < 0.55 ? Math.sin((c / 0.55) * Math.PI) : 0;
  const tilt = walking ? Math.sin(ph) * 3 : pk * 6;
  const body = rooster ? "#b4532f" : K.white;
  return (
    <g transform={`translate(${x} ${y - hop}) scale(${dir * s} ${s})`}>
      <Shadow rx={26} />
      <path d={`M-6 -10 L${-6 + leg} 0 M6 -10 L${6 - leg} 0`} stroke={K.sun} strokeWidth={3.2} strokeLinecap="round" />
      <g transform={`translate(0 ${-46 - bob}) rotate(${tilt})`}>
        {rooster ? (
          <g>
            <path d="M-26 6 C-52 -10 -50 -44 -30 -52 C-36 -32 -28 -14 -16 0Z" fill={K.forest} />
            <path d="M-24 8 C-44 -2 -46 -28 -34 -36 C-36 -20 -28 -6 -16 2Z" fill={K.leaf} />
            <path d="M-22 10 C-36 6 -40 -12 -34 -18 C-32 -6 -26 2 -16 4Z" fill={K.ink} />
          </g>
        ) : (
          <path d="M-28 4 C-40 -6 -38 -18 -30 -20 C-30 -10 -24 -4 -18 0Z" fill={K.cream} />
        )}
        <ellipse cx={0} cy={12} rx={30} ry={24} fill={body} />
        <path d="M-14 6 C-4 -2 12 2 14 12 C4 18 -8 16 -14 6Z" fill={rooster ? "#8f3f22" : K.cream} transform={`rotate(${walking ? Math.sin(ph * 2) * 6 : 0} 0 8)`} />
        <g transform={`rotate(${pk * 58} 14 0)`}>
          {rooster && <path d="M12 0 C14 -14 22 -22 30 -20 L26 2Z" fill={K.sun} />}
          <circle cx={24} cy={-10} r={14} fill={rooster ? K.sun : K.white} />
          {rooster ? (
            <path d="M12 -22 l3 -13 5 9 5 -14 5 11 4 -9 1 16Z" fill={K.red} />
          ) : (
            <path d="M20 -26 l4 -8 4 8 4 -8 2 10Z" fill={K.red} />
          )}
          <path d="M37 -10 l9 3 -9 3Z" fill={K.sun} />
          {rooster && <ellipse cx={36} cy={1} rx={3.5} ry={6} fill={K.red} />}
          <circle cx={28} cy={-12} r={2.5} fill={K.ink} />
        </g>
      </g>
    </g>
  );
};

/** Persona sencilla, al estilo de la web. */
const Person: React.FC<{ x: number; y: number; s?: number; t: number; wave?: boolean }> = ({ x, y, s = 0.8, t, wave }) => {
  const a = wave ? Math.sin(t * 8) * 18 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Shadow rx={18} />
      <path d="M-6 0 V-24 M6 0 V-24" stroke={K.ink} strokeWidth={7} strokeLinecap="round" />
      <path d="M-11 -46 L-20 -28" stroke={K.forest} strokeWidth={7} strokeLinecap="round" />
      <path d="M11 -46 L22 -58" stroke={K.forest} strokeWidth={7} strokeLinecap="round" transform={`rotate(${a} 11 -46)`} />
      <rect x={-14} y={-54} width={28} height={34} rx={11} fill={K.forest} />
      <circle cy={-66} r={12} fill={K.skin} />
      <path d="M-12 -68 C-12 -82 12 -82 12 -68 C6 -74 -6 -74 -12 -68Z" fill={K.ink} />
    </g>
  );
};

const Egg: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g transform={`translate(${x} ${y}) scale(${p})`}>
    <ellipse cy={-8} rx={7} ry={9} fill={K.egg} stroke="#d8c7a0" strokeWidth={1.4} />
    <ellipse cx={-2.5} cy={-11} rx={2} ry={3.2} fill={K.white} opacity={0.85} />
  </g>
);

/** Círculo rojo con aspa (o verde con visto). */
const Mark: React.FC<{ x: number; y: number; t: number; at: number; ok?: boolean; s?: number; until?: number }> = ({ x, y, t, at, ok, s = 1, until = Infinity }) => {
  const p = ramp(t, at, 0.35, pop) * (1 - ramp(t, until, 0.25));
  if (p <= 0) return null;
  const d = 1 - ramp(t, at + 0.2, 0.35);
  return (
    <g transform={`translate(${x} ${y}) scale(${p * s})`}>
      <circle r={17} fill={ok ? K.leaf : K.red} stroke={K.white} strokeWidth={3} />
      <path d={ok ? "M-8 1 L-3 7 L9 -6" : "M-7 -7 L7 7 M7 -7 L-7 7"} stroke={K.white} strokeWidth={4.2} fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={d} />
    </g>
  );
};

/** Contador con el número que dice la voz; rebota cada vez que cambia. */
const Counter: React.FC<{ x: number; y: number; t: number; show: number; hide?: number; value: number; changedAt: number; unit?: string; tone?: "forest" | "red" | "sun" }> = ({ x, y, t, show, hide = Infinity, value, changedAt, unit = "", tone = "forest" }) => {
  const p = ramp(t, show, 0.35, pop) * (1 - ramp(t, hide, 0.25));
  if (p <= 0) return null;
  const txt = `${value}${unit}`;
  const w = 22 + txt.length * 13;
  const bg = tone === "red" ? K.red : tone === "sun" ? K.sun : K.forest;
  const fg = tone === "sun" ? K.forest : K.sunLight;
  return (
    <g transform={`translate(${x} ${y}) scale(${p * bump(t, changedAt)})`}>
      <rect x={-w / 2} y={-17} width={w} height={34} rx={17} fill={bg} stroke={K.white} strokeWidth={3} />
      <text textAnchor="middle" y={8} fontFamily="Young Serif" fontSize={22} fill={tone === "red" ? K.white : fg}>{txt}</text>
    </g>
  );
};

/** Noche: el cielo se oscurece, sale la luna y titilan estrellas. */
const Night: React.FC<{ t: number; at: number }> = ({ t, at }) => {
  const p = ramp(t, at, 0.9, inOut);
  if (p <= 0) return null;
  return (
    <g opacity={p}>
      <rect width={400} height={260} fill={K.night} opacity={0.5} />
      <g transform={`translate(340 ${44 + (1 - p) * 30})`}>
        <circle r={18} fill="#f3ecd0" />
        <circle cx={8} cy={-5} r={16} fill={K.night} opacity={0.85} />
      </g>
      {[[40, 30], [120, 18], [210, 40], [270, 16], [380, 90], [80, 70]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={1.6 + Math.abs(Math.sin(t * 3 + i)) * 1.4} fill="#f3ecd0" />
      ))}
    </g>
  );
};

/** Lluvia o nieve que caen sobre la escena. */
const Weather: React.FC<{ t: number; a: number; b: number; snow?: boolean }> = ({ t, a, b, snow }) => {
  const o = win(t, a, b, 0.35);
  if (o <= 0) return null;
  const r = (i: number) => { const s = Math.sin(i * 127.1 + 311.7) * 43758.5453; return s - Math.floor(s); };
  return (
    <g opacity={o}>
      {[...Array(snow ? 30 : 34)].map((_, i) => {
        const x = r(i) * 400 + (snow ? Math.sin(t * 2 + i) * 8 : 0);
        const y = ((r(i + 40) * 280 + t * (snow ? 40 : 330)) % 290) - 20;
        return snow ? <circle key={i} cx={x} cy={y} r={2.2 + r(i + 9) * 2} fill={K.white} stroke="#8fbfdc" strokeWidth={1.2} /> : <line key={i} x1={x} y1={y} x2={x - 4} y2={y + 14} stroke={K.water} strokeWidth={2.4} strokeLinecap="round" opacity={0.75} />;
      })}
    </g>
  );
};

// ───────────────────────────── Gallinas ─────────────────────────────

export const Gallinas: React.FC<CastProps> = ({ t, cue, P }) => {
  const OFF: Pt = [445, 240];
  const S1: Pt = [300, 226], S2: Pt = [350, 234], S3: Pt = [255, 250], S4: Pt = [205, 253], S5: Pt = [312, 254], S6: Pt = [365, 257];
  const dos = cue(1, "dos"), persona = cue(1, "persona"), tres = cue(2, "tres"), seis = cue(2, "seis"), nunca = cue(2, "nunca"), sola = cue(2, "sola");
  const gallo = cue(3, "gallo"), huevos = cue(3, "huevos"), malla = cue(4, "malla"), enterrada = cue(4, "enterrada"), cerrado = cue(4, "cerrado"), noche = cue(4, "noche");
  // Al final, todas entran por la puerta del gallinero.
  const home = (i: number): Step[] => [{ at: cerrado - 0.5 + i * 0.22, to: [172, 200], dur: 0.9 }, { at: cerrado + 0.42 + i * 0.22, to: [160, 186], dur: 0.35 }];
  const gone = (i: number) => 1 - ramp(t, cerrado + 0.5 + i * 0.22, 0.25);
  const front: Pt[] = [[150, 254], [205, 250], [250, 255]];
  const hens = [
    // A: la primera; se queda sola en «nunca una sola».
    { from: S1, steps: [{ at: dos - 0.2, to: S1 }, { at: P[4] + 0.1, to: front[0], dur: 1.1 }, ...home(0)], show: 0, hide: Infinity, dir0: 1 as const },
    { from: OFF, steps: [{ at: dos - 0.15, to: S2, dur: 0.8 }, { at: nunca, to: OFF, dur: 0.8 }, { at: P[3] + 0.05, to: S2, dur: 0.8 }, { at: P[4] + 0.1, to: front[1], dur: 1.1 }, ...home(1)], show: dos - 0.15 },
    { from: OFF, steps: [{ at: tres - 0.45, to: S3, dur: 0.75 }, { at: nunca + 0.12, to: OFF, dur: 0.9 }, { at: P[3] + 0.2, to: S3, dur: 0.8 }, { at: P[4] + 0.1, to: front[2], dur: 1.1 }, ...home(2)], show: tres - 0.45 },
    { from: OFF, steps: [{ at: seis - 0.35, to: S4, dur: 0.85 }, { at: nunca + 0.24, to: OFF, dur: 1 }], show: seis - 0.35, hide: nunca + 1.3 },
    { from: OFF, steps: [{ at: seis - 0.2, to: S5, dur: 0.7 }, { at: nunca + 0.36, to: OFF, dur: 0.8 }], show: seis - 0.2, hide: nunca + 1.3 },
    { from: OFF, steps: [{ at: seis - 0.05, to: S6, dur: 0.6 }, { at: nunca + 0.48, to: OFF, dur: 0.7 }], show: seis - 0.05, hide: nunca + 1.3 },
  ];
  const states = hens.map((h, i) => ({ i, ...track(h.from, h.steps, t, h.dir0 ?? -1), o: win(t, h.show, h.hide, 0.15) * (i < 3 ? gone(i) : 1) }));
  // Cuántas hay en el corral cuando la voz dice «tres», «seis»…
  const count = t < seis ? 3 : t < nunca + 0.6 ? 6 : 1;
  const countAt = t < seis ? tres : t < nunca + 0.6 ? seis : nunca + 0.6;
  const rooster = track([445, 236], [{ at: gallo - 0.55, to: [335, 240], dur: 0.6 }, { at: gallo + 0.75, to: [460, 236], dur: 0.8 }], t);
  const eggP = (i: number) => ramp(t, huevos + i * 0.18, 0.35, pop) * (1 - ramp(t, cerrado - 0.4, 0.3));
  const eggAt: Pt[] = [[S1[0] - 18, S1[1] + 4], [S2[0] - 18, S2[1] + 4], [S3[0] - 18, S3[1] + 3]];
  const fence = ramp(t, malla, 0.8, inOut);
  const buried = ramp(t, enterrada, 0.6, inOut);
  const door = ramp(t, noche - 0.15, 0.45, Easing.in(Easing.cubic));
  const posts = [270, 302, 334, 366, 398];
  const group = ramp(t, persona + 0.1, 0.7, inOut) * (1 - ramp(t, P[2] + 0.1, 0.3));
  return (
    <g>
      {/* Malla del corral: se levanta y, al decir «enterrada», se ve cómo sigue bajo tierra. */}
      {fence > 0 && (
        <g>
          {buried > 0 && (
            <g opacity={buried}>
              <rect x={262} y={214} width={140} height={28 * buried} fill={K.soil} opacity={0.9} />
              <path d={posts.map((x) => `M${x - 16} 214 L${x} ${214 + 28 * buried} M${x} 214 L${x - 16} ${214 + 28 * buried}`).join(" ")} stroke={K.sand} strokeWidth={1.4} opacity={0.75} />
            </g>
          )}
          <clipPath id="fenceclip"><rect x={262} y={140} width={140 * fence} height={76} /></clipPath>
          <g clipPath="url(#fenceclip)">
            <path d={[...Array(10)].map((_, i) => `M${262 + i * 16} 214 L${278 + i * 16} 160 M${278 + i * 16} 214 L${262 + i * 16} 160`).join(" ")} stroke={K.ink} strokeWidth={1.3} opacity={0.55} />
            {posts.map((x) => <rect key={x} x={x - 3} y={154} width={6} height={62} rx={2} fill={K.wood} />)}
            <path d="M262 160 H402" stroke={K.wood} strokeWidth={3} />
          </g>
        </g>
      )}
      {/* «Por cada persona»: una persona y sus dos gallinas, rodeadas por un trazo. */}
      {t > persona - 0.1 && t < P[2] + 0.6 && (
        <g>
          <g opacity={win(t, persona - 0.1, P[2], 0.2)} transform={`translate(0 ${(1 - ramp(t, persona - 0.1, 0.4, pop)) * 12})`}>
            <Person x={262} y={244} s={0.62} t={t} wave={t < persona + 1.2} />
          </g>
          <rect x={232} y={168} width={160} height={92} rx={30} fill="none" stroke={K.sun} strokeWidth={3.5} strokeDasharray="1" pathLength={1} strokeDashoffset={1 - group} opacity={group > 0 ? 1 : 0} />
        </g>
      )}
      {eggAt.map(([x, y], i) => (eggP(i) > 0 ? <Egg key={i} x={x} y={y} p={eggP(i)} /> : null))}
      {[...states, { i: 9, ...rooster, o: win(t, gallo - 0.55, gallo + 1.4, 0.1) }]
        .sort((a, b) => a.y - b.y)
        .map((s) =>
          s.o > 0 ? (
            <g key={s.i} opacity={s.o}>
              <Hen x={s.x} y={s.y} dir={s.dir} walking={s.walking} t={t} seed={s.i} rooster={s.i === 9} s={s.i === 9 ? 0.74 : 0.62} hop={s.i < 3 ? Math.max(0, Math.sin((t - huevos - s.i * 0.18) * 9)) * 5 * (t > huevos + s.i * 0.18 && t < huevos + s.i * 0.18 + 0.35 ? 1 : 0) : 0} />
            </g>
          ) : null,
        )}
      <Mark x={rooster.x + 6} y={rooster.y - 70} t={t} at={gallo + 0.15} until={gallo + 1.3} />
      <Mark x={S1[0] + 40} y={S1[1] - 44} t={t} at={sola} until={P[3] - 0.1} />
      <Counter x={300} y={150} t={t} show={tres} hide={P[3] - 0.15} value={count} changedAt={countAt} tone={t > nunca + 0.6 ? "red" : "forest"} />
      {/* Interrogante sobre la primera gallina. */}
      <g opacity={win(t, cue(0, "necesitas"), P[1] - 0.2)} transform={`translate(312 ${158 + Math.sin(t * 4) * 3}) scale(${ramp(t, cue(0, "necesitas"), 0.35, pop)})`}>
        <circle r={15} fill={K.white} stroke={K.forest} strokeWidth={3} />
        <text textAnchor="middle" y={8} fontFamily="Young Serif" fontSize={22} fill={K.forest}>?</text>
      </g>
      {door > 0 && (
        <g>
          <clipPath id="doorclip"><path d="M138 180 V140 C138 128 182 128 182 140 V180Z" /></clipPath>
          <g clipPath="url(#doorclip)">
            <rect x={136} y={126 - 56 * (1 - door)} width={48} height={56} fill={K.woodLight} />
            {[0, 1, 2].map((i) => <line key={i} x1={136} x2={184} y1={142 + i * 14 - 56 * (1 - door)} y2={142 + i * 14 - 56 * (1 - door)} stroke={K.wood} strokeWidth={2} />)}
          </g>
          <g transform={`translate(175 162) scale(${ramp(t, noche + 0.25, 0.35, pop) * 1.15})`}>
            <path d={`M-8 ${-3 - 8 * (1 - ramp(t, noche + 0.7, 0.25))} V-11 a8 8 0 0 1 16 0 V-3`} stroke={K.ink} strokeWidth={3.5} fill="none" />
            <rect x={-12} y={-4} width={24} height={19} rx={3} fill={K.sun} stroke={K.ink} strokeWidth={2.2} />
          </g>
        </g>
      )}
      <Night t={t} at={cerrado} />
    </g>
  );
};

// ───────────────────────────── Abejas ─────────────────────────────

/** Abeja con las alas batiendo; mira hacia donde vuela. */
const Bee: React.FC<{ x: number; y: number; s?: number; dir: number; tilt?: number; t: number; seed: number; mites?: number[] }> = ({ x, y, s = 0.8, dir, tilt = 0, t, seed, mites }) => {
  const f = Math.abs(Math.sin(t * 55 + seed * 3));
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s}) rotate(${tilt})`}>
      <ellipse cx={-4} cy={-8} rx={6.5} ry={1.5 + 3.5 * f} fill={K.white} opacity={0.85} transform={`rotate(${-20 + f * 25} -1 -4)`} />
      <ellipse cx={4} cy={-8} rx={6.5} ry={1.5 + 3.5 * (1 - f)} fill={K.white} opacity={0.7} transform={`rotate(${15 - f * 20} 1 -4)`} />
      <ellipse rx={10} ry={6.5} fill={K.sun} />
      <path d="M-3 -6 V6 M3 -6.5 V6.5" stroke={K.ink} strokeWidth={2.4} />
      <path d="M-10 0 l-4 1 l4 1Z" fill={K.ink} />
      <circle cx={10} r={3.6} fill={K.ink} />
      <path d="M12 -3 q3 -6 6 -5 M11 -3 q1 -6 4 -7" stroke={K.ink} strokeWidth={1} fill="none" />
      {mites?.map((m, i) => <ellipse key={i} cx={[-4, 3, -1][i]} cy={[-2, 2, 4][i]} rx={2.2 * m} ry={1.6 * m} fill={K.mite} />)}
    </g>
  );
};

/** Colmena con su base en (x, y). */
const Hive: React.FC<{ x: number; y: number; s: number }> = ({ x, y, s }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-59} y={-18} width={10} height={18} fill={K.wood} />
    <rect x={49} y={-18} width={10} height={18} fill={K.wood} />
    <rect x={-75} y={-28} width={150} height={12} rx={2} fill={K.wood} />
    <rect x={-67} y={-76} width={134} height={48} rx={3} fill={K.sun} stroke={K.wood} strokeWidth={3} />
    <rect x={-67} y={-120} width={134} height={44} rx={3} fill="#f0c25c" stroke={K.wood} strokeWidth={3} />
    <path d="M-77 -120 L77 -120 L69 -138 L-69 -138Z" fill={K.forest} />
    <rect x={-19} y={-40} width={38} height={7} rx={3} fill={K.ink} />
    <rect x={-37} y={-102} width={74} height={8} rx={4} fill={K.wood} opacity={0.35} />
    <rect x={-37} y={-58} width={74} height={8} rx={4} fill={K.wood} opacity={0.35} />
  </g>
);

const bez = (a: Pt, c: Pt, b: Pt, u: number): Pt => [
  (1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * c[0] + u * u * b[0],
  (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * c[1] + u * u * b[1],
];

type Flight = { home: Pt; to: Pt; lift: number; period: number; phase: number };
/** Vuelo de ida y vuelta entre la piquera y una flor (o fuera de cuadro). */
const fly = (f: Flight, t: number, i: number) => {
  const pos = (tt: number) => {
    const u = (tt / f.period + f.phase) % 1;
    const leg = Easing.inOut(Easing.sin)(u < 0.5 ? u * 2 : (1 - u) * 2);
    const c: Pt = [(f.home[0] + f.to[0]) / 2, Math.min(f.home[1], f.to[1]) - f.lift];
    const [x, y] = bez(f.home, c, f.to, leg);
    return { x: x + Math.sin(tt * 7 + i) * 4 * leg, y: y + Math.cos(tt * 9 + i * 2) * 3 * leg, leg };
  };
  const a = pos(t), b = pos(t + 0.03);
  return { ...a, dir: b.x >= a.x ? 1 : -1, tilt: Math.max(-25, Math.min(25, (b.y - a.y) * 12)), o: Math.min(1, a.leg * 10) };
};

export const Abejas: React.FC<CastProps> = ({ t, cue, P, lang }) => {
  const E1: Pt = [187, 176], E2: Pt = [335, 195];
  const dos = cue(0, "dos"), compar = cue(1, "compararlas"), mal = cue(1, "mal"), nucleo = cue(2, "nucleo"), zona = cue(2, "zona");
  const cuenta = cue(3, "cuenta"), mirar = cue(3, "mirar"), basta = cue(3, "basta"), anio = cue(4, "primer"), miel = cue(4, "miel"), esperes = cue(4, "esperes");
  const hive2 = ramp(t, dos - 0.1, 0.55, pop);
  const flights: Flight[] = [
    { home: E1, to: [70, 192], lift: 60, period: 3.2, phase: 0.1 },
    { home: E1, to: [-30, 120], lift: 30, period: 4.4, phase: 0.45 },
    { home: E1, to: [60, 200], lift: 45, period: 3.8, phase: 0.75 },
    { home: E1, to: [230, -30], lift: 0, period: 5, phase: 0.3 },
    { home: E1, to: [95, 186], lift: 70, period: 2.9, phase: 0.6 },
    { home: E1, to: [-30, 60], lift: 20, period: 4.8, phase: 0.9 },
  ];
  const varroa = t > P[3] - 0.2 && t < P[4];
  const hero = { x: interpolate(t, [P[3], P[4]], [158, 212], clamp), y: 182 };
  const lens = ramp(t, cuenta - 0.1, 0.4, pop) * (1 - ramp(t, P[4] - 0.25, 0.2));
  const mites = [0, 1, 2].map((i) => ramp(t, cuenta + 0.3 + i * 0.35, 0.25, pop));
  const nMites = mites.filter((m) => m > 0.5).length;
  const jar = ramp(t, esperes - 0.15, 0.4, pop);
  return (
    <g>
      {hive2 > 0 && (
        <g transform={`translate(0 ${(1 - hive2) * -60})`} opacity={Math.min(1, hive2 * 2)}>
          <Hive x={335} y={214} s={0.5} />
        </g>
      )}
      {/* Etiquetas 1 y 2 sobre cada colmena. */}
      <Counter x={187} y={58} t={t} show={dos - 0.05} hide={P[1] + 0.3} value={1} changedAt={dos} tone="sun" />
      <Counter x={335} y={128} t={t} show={dos + 0.2} hide={P[1] + 0.3} value={2} changedAt={dos + 0.2} tone="sun" />
      {/* «Compararlas»: actividad de cada colmena; la segunda flojea. */}
      {[{ x: 187, y: 64, v: 0.9, w: 70 }, { x: 335, y: 134, v: 0.3, w: 46 }].map((m, i) => {
        const p = ramp(t, compar + i * 0.2, 0.3, pop) * (1 - ramp(t, P[2] - 0.2, 0.2));
        if (p <= 0) return null;
        const fill = ramp(t, compar + 0.3 + i * 0.2, 1, out) * m.v;
        return (
          <g key={i} transform={`translate(${m.x} ${m.y}) scale(${p})`}>
            <rect x={-m.w / 2} y={-7} width={m.w} height={14} rx={7} fill={K.white} stroke={K.forest} strokeWidth={2.5} />
            <rect x={-m.w / 2 + 3} y={-4} width={(m.w - 6) * fill} height={8} rx={4} fill={i === 0 ? K.leaf : K.red} />
          </g>
        );
      })}
      {(() => {
        const p = ramp(t, mal, 0.35, pop) * (1 - ramp(t, P[2] - 0.2, 0.2));
        return p > 0 ? (
          <g transform={`translate(372 ${158 + Math.sin(t * 6) * 2}) scale(${p})`}>
            <path d="M0 -15 L14 11 H-14Z" fill={K.sun} stroke={K.ink} strokeWidth={2.5} strokeLinejoin="round" />
            <path d="M0 -6 V3 M0 7 V8" stroke={K.ink} strokeWidth={3} strokeLinecap="round" />
          </g>
        ) : null;
      })()}
      {/* «Un núcleo de tu zona»: la cajita llega y aparece el punto de su zona. */}
      {(() => {
        const p = ramp(t, nucleo - 0.1, 0.5, pop) * (1 - ramp(t, P[3] - 0.3, 0.25));
        if (p <= 0) return null;
        const z = ramp(t, zona - 0.05, 0.4, pop);
        return (
          <g>
            <g transform={`translate(66 ${222 - (1 - p) * 50})`}>
              <Shadow rx={26} />
              <rect x={-24} y={-30} width={48} height={30} rx={2} fill={K.woodLight} stroke={K.wood} strokeWidth={2.5} />
              <rect x={-27} y={-36} width={54} height={8} rx={2} fill={K.forest} />
              <rect x={-9} y={-9} width={18} height={4} rx={2} fill={K.ink} />
              {[-14, -7, 0, 7, 14].map((x) => <line key={x} x1={x} x2={x} y1={-26} y2={-14} stroke={K.wood} strokeWidth={1.5} opacity={0.6} />)}
            </g>
            {z > 0 && (
              <g>
                {[0, 1].map((i) => { const c = ((t - zona) * 0.8 + i / 2) % 1; return <ellipse key={i} cx={66} cy={224} rx={20 + 70 * c} ry={6 + 18 * c} fill="none" stroke={K.red} strokeWidth={2} opacity={(1 - c) * z} />; })}
                <g transform={`translate(66 ${150 + Math.sin(t * 5) * 3}) scale(${z})`}>
                  <path d="M0 22 C-6 12 -16 4 -16 -6 A16 16 0 0 1 16 -6 C16 4 6 12 0 22Z" fill={K.red} stroke={K.white} strokeWidth={2.5} />
                  <circle cy={-6} r={6} fill={K.white} />
                </g>
              </g>
            )}
            {[0, 1].map((i) => { const a = t * (2.3 + i * 0.4) + i * 3; return <Bee key={i} x={66 + Math.cos(a) * 30} y={196 + Math.sin(a * 2) * 10} s={0.55} dir={Math.sin(a) < 0 ? 1 : -1} t={t} seed={20 + i} />; })}
          </g>
        );
      })()}
      {/* Abejas en vuelo entre la piquera y las flores (todas se mueven). */}
      {flights.map((f, i) => {
        const b = fly(f, t, i);
        return b.o > 0.02 && !varroa ? <g key={i} opacity={b.o}><Bee x={b.x} y={b.y} s={0.5 + 0.35 * Math.min(1, b.o)} dir={b.dir} tilt={b.tilt} t={t} seed={i} /></g> : null;
      })}
      {/* Abejas guardianas que patrullan delante de la colmena. */}
      {!varroa && [0, 1].map((i) => { const a = t * (1.5 + i * 0.5) + i * 2.4; const x = 187 + Math.cos(a) * (40 + i * 12); const y = 150 + Math.sin(a * 2) * 12; return <Bee key={`g${i}`} x={x} y={y} s={0.6} dir={-Math.sin(a) >= 0 ? 1 : -1} tilt={Math.cos(a * 2) * 15} t={t} seed={10 + i} />; })}
      {/* La segunda colmena tiene menos vuelo. */}
      {hive2 > 0.5 && !varroa && [0, 1].map((i) => { const b = fly({ home: E2, to: i ? [420, 150] : [300, 120], lift: 30, period: 3.6 + i, phase: i * 0.5 }, t, 30 + i); return b.o > 0.02 ? <g key={`h${i}`} opacity={b.o}><Bee x={b.x} y={b.y} s={0.42} dir={b.dir} tilt={b.tilt} t={t} seed={30 + i} /></g> : null; })}
      {/* «Cuenta la varroa»: una abeja en la piquera con ácaros; la lupa los cuenta. */}
      {varroa && (
        <g>
          <Bee x={hero.x} y={hero.y - 6} s={1.5} dir={1} t={t} seed={40} mites={mites} />
          {lens > 0 && (
            <g transform={`translate(${hero.x + Math.sin(t * 2) * 4} ${hero.y - 8}) scale(${lens})`}>
              <circle r={26} fill={K.white} opacity={0.18} stroke={K.forest} strokeWidth={4.5} />
              <path d="M19 19 L34 34" stroke={K.forest} strokeWidth={7} strokeLinecap="round" />
            </g>
          )}
          <Counter x={hero.x + 4} y={hero.y - 52} t={t} show={cuenta + 0.3} hide={P[4] - 0.2} value={Math.max(1, nMites)} changedAt={cuenta + 0.3 + (Math.max(1, nMites) - 1) * 0.35} tone="red" />
          {(() => {
            const p = ramp(t, mirar, 0.35, pop) * (1 - ramp(t, P[4] - 0.2, 0.2));
            const slash = ramp(t, basta - 0.25, 0.3);
            return p > 0 ? (
              <g transform={`translate(${hero.x - 52} ${hero.y - 46}) scale(${p})`}>
                <path d="M-18 0 C-8 -12 8 -12 18 0 C8 12 -8 12 -18 0Z" fill={K.white} stroke={K.forest} strokeWidth={3} />
                <circle r={5.5} fill={K.forest} />
                <path d="M-16 -14 L16 14" stroke={K.red} strokeWidth={4} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - slash} />
              </g>
            ) : null;
          })()}
        </g>
      )}
      {/* «El primer año, no esperes miel»: calendario «Año 1» y un tarro vacío. */}
      {(() => {
        const p = ramp(t, anio - 0.1, 0.35, pop);
        return p > 0 ? (
          <g transform={`translate(92 ${112 + Math.sin(t * 3) * 2}) scale(${p})`}>
            <rect x={-26} y={-24} width={52} height={50} rx={6} fill={K.white} stroke={K.forest} strokeWidth={3} />
            <rect x={-26} y={-24} width={52} height={14} rx={5} fill={K.red} />
            <text textAnchor="middle" y={20} fontFamily="Young Serif" fontSize={24} fill={K.forest}>1</text>
            <text textAnchor="middle" y={-13} fontFamily="Barlow" fontWeight={700} fontSize={9} fill={K.white}>{lang === "en" ? "YEAR" : "AÑO"}</text>
          </g>
        ) : null;
      })()}
      {jar > 0 && (
        <g transform={`translate(286 214) scale(${jar})`}>
          <Shadow rx={22} />
          <rect x={-20} y={-50} width={40} height={50} rx={9} fill={K.white} stroke="#8c958f" strokeWidth={2.5} opacity={0.95} />
          <rect x={-16} y={-8} width={32} height={5} rx={2.5} fill={K.sun} opacity={0.55} />
          <rect x={-22} y={-60} width={44} height={11} rx={3} fill={K.sun} stroke={K.wood} strokeWidth={2} />
          <rect x={-14} y={-34} width={28} height={14} rx={2} fill={K.cream} />
        </g>
      )}
      <Mark x={306} y={150} t={t} at={miel - 0.05} />
    </g>
  );
};

// ───────────────────────────── Patos ─────────────────────────────

const POND = { cx: 250, cy: 214, rx: 120, ry: 26 };
const inPond = (x: number, y: number) => ((x - POND.cx) / (POND.rx - 18)) ** 2 + ((y - POND.cy) / POND.ry) ** 2 < 1;

/** Pato: nada en la charca (sin patas, con estela) o camina por la hierba. */
const Duck: React.FC<{ x: number; y: number; s?: number; dir: number; walking: boolean; t: number; seed: number; dip?: number; flap?: number }> = ({ x, y, s = 0.62, dir, walking, t, seed, dip = 0, flap = 0 }) => {
  const swim = inPond(x, y);
  const ph = t * 9 + seed;
  const bob = swim ? Math.sin(t * 3 + seed) * 1.6 : walking ? Math.abs(Math.sin(ph)) * 3 : 0;
  const leg = walking && !swim ? Math.sin(ph) * 5 : 0;
  const waddle = walking && !swim ? Math.sin(ph) * 5 : Math.sin(t * 2 + seed) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`}>
      {swim ? (
        [0, 1].map((i) => { const c = (t * 0.9 + i / 2 + seed * 0.3) % 1; return <ellipse key={i} cx={-10 - c * 30} cy={0} rx={18 + c * 26} ry={4 + c * 5} fill="none" stroke={K.white} strokeWidth={2.2} opacity={(1 - c) * 0.7} />; })
      ) : (
        <g>
          <Shadow rx={26} />
          <path d={`M-6 -10 L${-6 + leg} 0 M8 -10 L${8 - leg} 0`} stroke={K.sun} strokeWidth={3.5} strokeLinecap="round" />
        </g>
      )}
      <g transform={`translate(0 ${(swim ? -8 : -28) - bob}) rotate(${waddle})`}>
        <ellipse rx={34} ry={20} fill={K.white} />
        <path d="M-30 -6 C-44 -16 -44 -2 -34 4Z" fill={K.white} />
        <path d="M-14 -4 C0 -14 18 -10 20 2 C8 4 -6 4 -14 -4Z" fill={K.cream} transform={`rotate(${-flap * 35} -10 -2)`} />
        <g transform={`rotate(${dip * 75} 22 -6)`}>
          <path d="M18 -8 C16 -26 22 -38 34 -38 C46 -38 48 -24 38 -18 C32 -14 28 -10 26 -4Z" fill={K.white} />
          <circle cx={37} cy={-30} r={2.6} fill={K.ink} />
          <path d="M44 -30 C56 -30 60 -26 58 -23 C52 -22 46 -24 44 -25Z" fill={K.sun} />
        </g>
      </g>
      {swim && <ellipse cy={6} rx={40} ry={7} fill={K.water} opacity={0.95} />}
    </g>
  );
};

export const Patos: React.FC<CastProps> = ({ t, cue, P }) => {
  const gallinas = cue(0, "gallinas"), tienen = cue(0, "tienen"), frio = cue(1, "frio"), lluvia = cue(1, "lluvia"), comen = cue(1, "comen"), babosas = cue(1, "babosas");
  const agua = cue(2, "agua"), bebe = cue(2, "bebe"), litro = cue(2, "litro"), solo = cue(3, "solo"), con = cue(3, "con"), tres = cue(3, "tres");
  const d1 = track([440, 212], [
    { at: 0, to: [262, 210], dur: 1.1 },
    { at: comen - 0.45, to: [205, 222], dur: 0.5 },
    { at: comen + 0.05, to: [150, 238], dur: 0.6 },
    { at: P[2] + 0.2, to: [205, 222], dur: 0.7 },
    { at: agua - 0.1, to: [250, 212], dur: 0.8 },
    { at: P[3] + 0.1, to: [222, 210], dur: 0.8 },
  ], t);
  const d2 = track([445, 218], [{ at: con - 0.6, to: [277, 220], dur: 0.9 }], t);
  const d3 = track([445, 210], [{ at: tres - 0.75, to: [328, 211], dur: 0.9 }], t);
  const hen = track([82, 244], [{ at: lluvia, to: [-50, 244], dur: 0.9 }], t, 1);
  const slug = { x: interpolate(t, [babosas - 1.2, babosas], [96, 112], clamp), p: ramp(t, babosas - 1.2, 0.35, pop) * (1 - ramp(t, babosas + 0.3, 0.25)) };
  const eat = Math.max(0, Math.sin(((t - babosas) / 0.5) * Math.PI)) * (t > babosas && t < babosas + 0.5 ? 1 : 0);
  const sips = t > bebe && t < bebe + 1.2 ? Math.max(0, Math.sin(((t - bebe) / 0.6) * Math.PI)) : 0;
  const happy = t > lluvia && t < P[2] ? Math.max(0, Math.sin(t * 12)) * 0.8 : 0;
  const jug = ramp(t, litro - 0.2, 0.35, pop);
  const fill = ramp(t, litro + 0.1, 0.9, inOut);
  const n = t < con - 0.1 ? 1 : t < tres - 0.1 ? 2 : 3;
  const ducks = [
    { i: 1, ...d1, o: 1, dip: eat + sips },
    { i: 2, ...d2, o: win(t, con - 0.6, Infinity, 0.15), dip: 0 },
    { i: 3, ...d3, o: win(t, tres - 0.75, Infinity, 0.15), dip: 0 },
  ];
  return (
    <g>
      {/* «Gallinas»: una gallina en la hierba, que se va corriendo cuando llueve. */}
      {t > gallinas - 0.1 && t < lluvia + 1 && (
        <g opacity={ramp(t, gallinas - 0.1, 0.2)} transform={`translate(0 ${(1 - ramp(t, gallinas - 0.1, 0.4, pop)) * -20})`}>
          <Hen x={hen.x} y={hen.y} dir={hen.walking ? -1 : 1} walking={hen.walking} t={t * (hen.walking ? 1.6 : 1)} seed={4} s={0.6} />
        </g>
      )}
      {t > tienen - 0.1 && t < P[1] + 0.5 && (
        <g opacity={win(t, tienen - 0.1, P[1], 0.2)} transform={`translate(0 ${(1 - ramp(t, tienen - 0.1, 0.4, pop)) * 12})`}>
          <Person x={120} y={248} s={0.6} t={t} wave />
        </g>
      )}
      {slug.p > 0 && (
        <g transform={`translate(${slug.x} 244) scale(${slug.p * 0.9})`}>
          <path d="M-14 0 C-14 -8 6 -9 12 -4 C16 -9 20 -6 18 0Z" fill="#b08a4a" />
          <path d="M14 -6 l2 -6 M17 -5 l4 -5" stroke="#7a5f30" strokeWidth={1.5} strokeLinecap="round" />
        </g>
      )}
      {/* «Un litro al día»: la jarra se llena hasta la marca de 1 L. */}
      {jug > 0 && (
        <g transform={`translate(96 248) scale(${jug * 0.9})`}>
          <Shadow rx={20} />
          <clipPath id="jugclip"><rect x={-18} y={-50} width={36} height={50} rx={8} /></clipPath>
          <rect x={-18} y={-50} width={36} height={50} rx={8} fill={K.white} opacity={0.9} />
          <g clipPath="url(#jugclip)"><rect x={-18} y={-50 * fill} width={36} height={50} fill={K.waterLight} /></g>
          <rect x={-18} y={-50} width={36} height={50} rx={8} fill="none" stroke="#8c958f" strokeWidth={2.5} />
          <path d="M18 -40 C30 -40 30 -16 18 -16" stroke="#8c958f" strokeWidth={4} fill="none" />
          <path d="M-18 -45 H-8" stroke={K.forest} strokeWidth={2} />
          <text x={-2} y={-24} textAnchor="middle" fontFamily="Young Serif" fontSize={13} fill={K.forest} opacity={ramp(t, litro + 0.8, 0.3)}>1 L</text>
        </g>
      )}
      <Weather t={t} a={frio - 0.1} b={lluvia} snow />
      <Weather t={t} a={lluvia - 0.1} b={P[2] + 0.4} />
      {ducks.sort((a, b) => a.y - b.y).map((d) => (d.o > 0 ? <g key={d.i} opacity={d.o}><Duck x={d.x} y={d.y} dir={d.dir} walking={d.walking} t={t} seed={d.i * 1.3} dip={Math.min(1, d.dip)} flap={d.i === 1 ? happy : 0} /></g> : null))}
      <Mark x={d1.x + 6} y={168} t={t} at={solo - 0.05} until={con - 0.3} />
      <Counter x={276} y={150} t={t} show={con - 0.1} value={n} changedAt={n === 2 ? con - 0.1 : tres - 0.1} tone={n === 3 ? "sun" : "forest"} />
    </g>
  );
};

// ───────────────────────────── Huerto ─────────────────────────────

export const Huerto: React.FC<CastProps> = ({ t, cue, P }) => {
  const diez = cue(1, "diez"), veinte = cue(1, "veinte"), horas = cue(2, "horas"), helada = cue(3, "helada"), goteo = cue(4, "goteo"), program = cue(4, "programador"), acolch = cue(4, "acolchado");
  const cells = [...Array(20)].map((_, i) => ({ x: 20 + (i % 10) * 36, y: 206 + Math.floor(i / 10) * 24, at: i < 10 ? diez - 0.15 + i * 0.035 : veinte + 0.05 + (i - 10) * 0.04 }));
  const shown = cells.filter((c) => t > c.at).length;
  const gridOut = 1 - ramp(t, P[2] - 0.2, 0.3);
  const h = Math.round(interpolate(t, [horas - 0.8, horas + 0.1], [6, 8], clamp));
  const frost = 1 - ramp(t, helada + 0.1, 0.6);
  const drip = ramp(t, goteo - 0.1, 0.8, inOut);
  const mulch = ramp(t, acolch - 0.1, 0.9, inOut);
  return (
    <g>
      {/* «De 10 a 20 m²»: las parcelas de un metro aparecen una a una. */}
      {t > diez - 0.3 && gridOut > 0 && (
        <g opacity={gridOut}>
          {cells.map((c, i) => { const p = ramp(t, c.at, 0.25, pop); return p > 0 ? <rect key={i} x={c.x + 17 - 16 * p} y={c.y + 11 - 10 * p} width={32 * p} height={20 * p} rx={3} fill={i < 10 ? K.leafLight : K.sunLight} opacity={0.55} stroke={K.white} strokeWidth={1.5} /> : null; })}
          <Counter x={200} y={150} t={t} show={diez - 0.2} value={shown <= 10 ? 10 : 20} changedAt={shown <= 10 ? diez - 0.15 : veinte + 0.05} unit=" m²" />
        </g>
      )}
      {/* «6–8 horas de sol»: el reloj cuenta las horas. */}
      {(() => {
        const p = ramp(t, horas - 1, 0.35, pop) * (1 - ramp(t, P[3] - 0.2, 0.25));
        return p > 0 ? (
          <g transform={`translate(262 108) scale(${p})`}>
            <circle r={22} fill={K.white} stroke={K.forest} strokeWidth={3.5} />
            <path d={`M0 0 L0 -14`} stroke={K.forest} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t * 220})`} />
            <path d="M0 0 L9 0" stroke={K.forest} strokeWidth={3} strokeLinecap="round" transform={`rotate(${t * 18})`} />
            <g transform="translate(46 0)">
              <Counter x={0} y={0} t={t} show={horas - 1} value={h} changedAt={horas + 0.1} unit=" h" tone="sun" />
            </g>
          </g>
        ) : null;
      })()}
      {/* «Después de la última helada»: escarcha sobre los brotes, que se derrite. */}
      {t > P[3] - 0.1 && t < P[4] && frost > 0 && (
        <g opacity={frost * ramp(t, P[3] - 0.1, 0.3)}>
          <rect width={400} height={260} fill="#dff1fb" opacity={0.35} />
          {[48, 122, 196, 270, 344].map((x) => <path key={x} transform={`translate(${x} 168)`} d="M0 -8 V8 M-7 -4 L7 4 M-7 4 L7 -4" stroke={K.white} strokeWidth={2.4} strokeLinecap="round" />)}
        </g>
      )}
      {/* «Goteo con programador y acolchado». */}
      {drip > 0 && (
        <g>
          {mulch > 0 && [...Array(40)].map((_, i) => { const x = 8 + i * 10; return x < 400 * mulch ? <path key={i} d={`M${x} ${200 + (i % 3) * 3} l7 ${-3 + (i % 2) * 5}`} stroke="#c9a15a" strokeWidth={2.4} strokeLinecap="round" /> : null; })}
          <path d={`M0 192 H${400 * drip}`} stroke={K.ink} strokeWidth={4} strokeLinecap="round" />
          {drip > 0.95 && [48, 122, 196, 270, 344].map((x, i) => { const c = ((t * 1.3 + i * 0.27) % 1); return <ellipse key={x} cx={x + 6} cy={195 + c * 12} rx={3.4} ry={4.6} fill={K.water} stroke={K.white} strokeWidth={1} opacity={1 - c * 0.7} />; })}
          {(() => { const p = ramp(t, program - 0.1, 0.35, pop); return p > 0 ? (
            <g transform={`translate(238 172) scale(${p})`}>
              <rect x={-18} y={-16} width={36} height={32} rx={6} fill={K.forest} stroke={K.white} strokeWidth={2.5} />
              <circle r={9} fill={K.white} />
              <path d="M0 0 V-6" stroke={K.forest} strokeWidth={2.2} strokeLinecap="round" transform={`rotate(${t * 180})`} />
            </g>
          ) : null; })()}
        </g>
      )}
    </g>
  );
};

// ───────────────────────────── Agua de lluvia ─────────────────────────────

export const Lluvia: React.FC<CastProps> = ({ t, cue, P }) => {
  const mm = cue(1, "milimetro"), metro = cue(1, "metro"), litro = cue(1, "litro"), sequia = cue(2, "sequia"), opaco = cue(3, "opaco"), algas = cue(3, "algas");
  const sq = ramp(t, metro - 0.1, 0.4, pop) * (1 - ramp(t, P[2] - 0.2, 0.25));
  const bottle = ramp(t, litro - 0.35, 0.35, pop) * (1 - ramp(t, P[2] - 0.2, 0.25));
  const fill = ramp(t, litro - 0.1, 0.8, inOut);
  const level = interpolate(t, [P[2], sequia, sequia + 1.2], [0.25, 0.25, 0.95], { ...clamp, easing: inOut });
  const opq = ramp(t, opaco - 0.1, 0.5, inOut);
  const algae = t > P[3] && t < P[4] ? ramp(t, P[3] + 0.1, 0.4) * (1 - ramp(t, opaco, 0.5)) : 0;
  return (
    <g>
      {/* «1 mm sobre 1 m²»: una regla de 1 mm y un cuadrado de un metro. */}
      {(() => { const p = ramp(t, mm - 0.1, 0.3, pop) * (1 - ramp(t, P[2] - 0.2, 0.25)); return p > 0 ? (
        <g transform={`translate(110 56) scale(${p})`}>
          <rect x={-30} y={-12} width={60} height={24} rx={6} fill={K.white} stroke={K.forest} strokeWidth={2.5} />
          <text textAnchor="middle" y={6} fontFamily="Young Serif" fontSize={15} fill={K.forest}>1 mm</text>
        </g>
      ) : null; })()}
      {sq > 0 && (
        <g transform={`translate(150 100) scale(${sq})`}>
          <path d="M-34 0 L0 -16 L34 0 L0 16Z" fill={K.waterPale} stroke={K.forest} strokeWidth={2.5} opacity={0.95} />
          <text textAnchor="middle" y={5} fontFamily="Young Serif" fontSize={13} fill={K.forest}>1 m²</text>
        </g>
      )}
      {bottle > 0 && (
        <g transform={`translate(232 62) scale(${bottle})`}>
          <path d="M-5 -40 H5 V-32 C12 -28 14 -24 14 -18 V14 C14 18 12 20 8 20 H-8 C-12 20 -14 18 -14 14 V-18 C-14 -24 -12 -28 -5 -32Z" fill={K.white} stroke="#8c958f" strokeWidth={2.5} />
          <clipPath id="botclip"><path d="M-5 -40 H5 V-32 C12 -28 14 -24 14 -18 V14 C14 18 12 20 8 20 H-8 C-12 20 -14 18 -14 14 V-18 C-14 -24 -12 -28 -5 -32Z" /></clipPath>
          <g clipPath="url(#botclip)"><rect x={-16} y={20 - 52 * fill} width={32} height={60} fill={K.waterLight} /></g>
          <rect x={-6} y={-46} width={12} height={7} rx={2} fill={K.water} />
          <text x={30} y={4} textAnchor="middle" fontFamily="Young Serif" fontSize={16} fill={K.forest} opacity={ramp(t, litro + 0.5, 0.3)}>1 L</text>
        </g>
      )}
      {/* El depósito se llena (o se vacía) según lo que cuenta la voz. */}
      {t > P[2] - 0.1 && t < P[4] && (
        <g>
          <clipPath id="tankclip"><rect x={292} y={148} width={74} height={80} rx={10} /></clipPath>
          <g clipPath="url(#tankclip)">
            <rect x={292} y={148} width={74} height={80} fill={K.waterPale} />
            <rect x={292} y={228 - 64 * level} width={74} height={80} fill={K.waterLight} />
            <path d={`M292 ${228 - 64 * level} q 9 ${-3 + Math.sin(t * 4) * 2} 18 0 t 18 0 t 18 0 t 20 0`} stroke={K.white} strokeWidth={2} fill="none" />
            {algae > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={302 + i * 17} cy={222 - (i % 2) * 8} r={6} fill="#4e8a3b" opacity={algae * 0.85} />)}
            <rect x={292} y={148} width={74} height={80} fill={K.forest} opacity={opq * 0.92} />
          </g>
          <rect x={292} y={148} width={74} height={16} rx={6} fill={K.forest} />
          {t > P[3] && <rect x={292} y={148} width={74} height={80} rx={10} fill="none" stroke={K.forest} strokeWidth={3} />}
          {(() => { const p = ramp(t, algas - 0.1, 0.3, pop) * (1 - ramp(t, P[4] - 0.3, 0.2)); return p > 0 ? (
            <g transform={`translate(329 128) scale(${p})`}>
              <circle r={14} fill={K.sunLight} stroke={K.ink} strokeWidth={2} />
              {[...Array(8)].map((_, i) => <path key={i} d="M0 -18 V-23" stroke={K.ink} strokeWidth={2} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
              <path d="M-20 -20 L20 20" stroke={K.red} strokeWidth={4} strokeLinecap="round" />
            </g>
          ) : null; })()}
        </g>
      )}
    </g>
  );
};

export const CASTS: Record<string, React.FC<CastProps>> = { gallinas: Gallinas, abejas: Abejas, patos: Patos, huerto: Huerto, lluvia: Lluvia };
