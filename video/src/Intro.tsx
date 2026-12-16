/**
 * Vídeo de presentación de Selfree, para fijar en el perfil de cada red.
 * Cada escena muestra una función de la web y sus piezas aparecen cuando la voz las nombra.
 */
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { ProductArt } from "./product-art";
import { HeroScene } from "./illustrations";
import { C, Captions, CtaSub, Leaves, Progress, Sign, type ShortProps } from "./Short";
import { HenIcon } from "./birds";

const serif = "Young Serif";
const sans = "Barlow";
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const pop = Easing.bezier(0.34, 1.5, 0.64, 1);
const out = Easing.bezier(0.22, 1, 0.36, 1);
const ramp = (t: number, a: number, d = 0.45, e = out) => interpolate(t, [a, a + d], [0, 1], { ...clamp, easing: e });
const RED = "#c8553d";

type L = "es" | "en";
const TXT = {
  es: {
    mission: ["Energía", "Agua", "Comida"], freedom: "Menos facturas, más libertad",
    calc: "Calculadoras", tools: ["Placas y batería", "Huevos", "Agua de lluvia", "Qué sembrar y cuándo"], prices: "Precios de tu país",
    guides: "Guías prácticas", areas: ["Energía", "Agua", "Alimentación", "Vivienda"], all: "Para cada paso",
    products: ["Placas solares", "Filtro de agua", "Apicultura"], buy: "Ver en Amazon",
    companies: ["Instaladores solares", "Filtración de agua", "Agricultura y herramientas"], featured: "Destacada",
    countries: "Tu país, tus precios",
  },
  en: {
    mission: ["Energy", "Water", "Food"], freedom: "Fewer bills, more freedom",
    calc: "Calculators", tools: ["Solar and batteries", "Eggs", "Rainwater", "What to plant and when"], prices: "Your country's prices",
    guides: "Practical guides", areas: ["Energy", "Water", "Food", "Home"], all: "For every step",
    products: ["Solar panels", "Water filter", "Beekeeping"], buy: "View on Amazon",
    companies: ["Solar installers", "Water filtration", "Farming & tools"], featured: "Featured",
    countries: "Your country, your prices",
  },
};

type PanelProps = { t: number; cue: (part: number, word: string) => number; k: number; start: number; end: number; lang: L };

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: C.white, borderRadius: 34, boxShadow: "0 18px 40px rgba(24,61,50,.14)", ...style }}>{children}</div>
);

/** Idea de Selfree: el paisaje de la web y, al nombrarlos, el sol, el agua y la comida. */
const Mission: React.FC<PanelProps> = ({ t, cue, k, start, lang }) => {
  const T = TXT[lang];
  const at = ["energia", "agua", "comida"].map((w) => cue(k, w));
  const free = cue(k, "libertad");
  const icons = [
    <g key="e"><circle cx="0" cy="0" r="30" fill={C.sun} />{Array.from({ length: 8 }, (_, i) => <line key={i} x1={0} y1={-40} x2={0} y2={-52} stroke={C.sun} strokeWidth={7} strokeLinecap="round" transform={`rotate(${i * 45 + t * 30})`} />)}</g>,
    <path key="w" d="M0 -46 C20 -18 30 -2 30 12 A30 30 0 0 1 -30 12 C-30 -2 -20 -18 0 -46Z" fill="#2f8fc4" />,
    <g key="f"><path d="M0 40 V-6" stroke={C.forest} strokeWidth={7} strokeLinecap="round" /><path d="M0 -4 C-34 -8 -40 -40 -12 -44 C-2 -30 -2 -16 0 -4Z" fill={C.leaf} /><path d="M0 8 C30 4 40 -26 14 -32 C4 -18 2 -4 0 8Z" fill="#8fbf7a" /></g>,
  ];
  const fp = ramp(t, free - 0.15, 0.5, pop);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: "50%", top: 0, width: 1147, height: 860, translate: "-50% 0", scale: String(1 + (t - start) * 0.012), transformOrigin: "50% 60%" }}>
        <HeroScene />
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 70, display: "flex", justifyContent: "center", gap: 40 }}>
        {at.map((a, i) => {
          const p = ramp(t, a - 0.1, 0.45, pop);
          return (
            <div key={i} style={{ width: 230, padding: "26px 0 22px", borderRadius: 34, background: C.white, boxShadow: "0 16px 34px rgba(24,61,50,.16)", textAlign: "center", opacity: Math.min(1, p * 2), scale: String(0.4 + 0.6 * p), translate: `0 ${Math.sin(t * 2.2 + i) * 6}px` }}>
              <svg viewBox="-60 -60 120 120" style={{ width: 120, height: 120 }}>{icons[i]}</svg>
              <div style={{ marginTop: 6, fontFamily: sans, fontWeight: 700, fontSize: 38, color: C.forest }}>{T.mission[i]}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: "50%", top: 640, translate: "-50% 0", whiteSpace: "nowrap", padding: "22px 40px", borderRadius: 44, background: C.forest, color: C.sand, fontFamily: serif, fontSize: 48, opacity: Math.min(1, fp * 2), scale: String(0.6 + 0.4 * fp) }}>
        {T.freedom}
      </div>
    </div>
  );
};

/** Calculadoras: cada una aparece al nombrarla, con su control moviéndose y su resultado creciendo. */
const Calc: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const at = ["placas", "gallinas", "deposito", "sembrar"].map((w) => cue(k, w));
  const pr = cue(k, "precios");
  const art = [
    <div key="s" style={{ position: "relative", width: 150, height: 112 }}><ProductArt kind="solar_panel" className="art-fill" /></div>,
    <div key="h" style={{ width: 150, height: 112, display: "grid", placeItems: "center", background: "#eef2df" }}><HenIcon className="hen-icon" /></div>,
    <div key="w" style={{ position: "relative", width: 150, height: 112 }}><ProductArt kind="rain_kit" className="art-fill" /></div>,
    <div key="g" style={{ position: "relative", width: 150, height: 112 }}><ProductArt kind="seeds" className="art-fill" /></div>,
  ];
  const cur = ["€", "$", "£", "€", "$"];
  const ci = t < pr ? 0 : Math.min(cur.length - 1, Math.floor((t - pr) / 0.22));
  const pp = ramp(t, pr - 0.2, 0.4, pop);
  return (
    <div style={{ position: "absolute", left: 60, top: 50, width: 800 }}>
      <div style={{ fontFamily: serif, fontSize: 58, color: C.forest, marginBottom: 26 }}>{T.calc}</div>
      {at.map((a, i) => {
        const p = ramp(t, a - 0.15, 0.45, pop);
        const knob = ramp(t, a + 0.1, 1.1) * [0.62, 0.4, 0.75, 0.5][i];
        const bar = ramp(t, a + 0.4, 1) * [0.78, 0.55, 0.66, 0.7][i];
        return (
          <Card key={i} style={{ marginBottom: 18, overflow: "hidden", display: "flex", alignItems: "center", gap: 26, opacity: Math.min(1, p * 2), translate: `${(1 - p) * 260}px 0` }}>
            <div style={{ flex: "none", overflow: "hidden" }}>{art[i]}</div>
            <div style={{ flex: 1, paddingRight: 34 }}>
              <div style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.forest }}>{T.tools[i]}</div>
              <div style={{ position: "relative", marginTop: 16, height: 10, borderRadius: 5, background: "#e6e2d6" }}>
                <div style={{ width: `${knob * 100}%`, height: "100%", borderRadius: 5, background: C.leaf }} />
                <div style={{ position: "absolute", left: `${knob * 100}%`, top: "50%", width: 30, height: 30, translate: "-50% -50%", borderRadius: 15, background: C.white, border: `5px solid ${C.forest}` }} />
              </div>
              <div style={{ marginTop: 18, height: 18, borderRadius: 9, background: "#efece3" }}>
                <div style={{ width: `${bar * 100}%`, height: "100%", borderRadius: 9, background: C.forest }} />
              </div>
            </div>
          </Card>
        );
      })}
      <div style={{ display: "inline-flex", alignItems: "center", gap: 16, marginTop: 6, padding: "14px 26px", borderRadius: 40, background: C.forest, color: C.sand, fontFamily: sans, fontWeight: 600, fontSize: 32, opacity: Math.min(1, pp * 2), scale: String(0.6 + 0.4 * pp) }}>
        <span style={{ width: 52, height: 52, borderRadius: 26, display: "grid", placeItems: "center", background: C.sun, color: C.forest, fontFamily: serif, fontSize: 32 }}>{cur[ci]}</span>
        {T.prices}
      </div>
    </div>
  );
};

/** Guías: una guía por área, sin temas concretos, que se abren en abanico. */
const Guides: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const g = cue(k, "guias");
  const ar = cue(k, "areas");
  const kinds = ["solar_panel", "rain_kit", "seeds", "insulation"];
  const tint = ["#f6efdc", "#e6f1ec", "#eef2df", "#f1ece0"];
  const tp = ramp(t, g - 0.2, 0.4);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 60, top: 50, fontFamily: serif, fontSize: 58, color: C.forest, opacity: tp }}>{T.guides}</div>
      {kinds.map((kind, i) => {
        const p = ramp(t, g + i * 0.2, 0.5, pop);
        const spread = ramp(t, Math.min(ar - 0.2, g + 1.1), 0.7, out);
        const col = i % 2;
        const row = Math.floor(i / 2);
        const x = 90 + col * 390;
        const y = 170 + row * 320;
                return (
          <div key={kind} style={{ position: "absolute", left: x * spread + 280 * (1 - spread), top: y * spread + 230 * (1 - spread), width: 350, borderRadius: 26, overflow: "hidden", background: C.white, boxShadow: "0 14px 30px rgba(24,61,50,.15)", opacity: Math.min(1, p * 2), scale: String(0.55 + 0.45 * p), rotate: `${(1 - spread) * (i - 1.5) * 7 + Math.sin(t * 2 + i) * 0.6}deg`, zIndex: i }}>
            <div style={{ height: 180, position: "relative", background: tint[i] }}><ProductArt kind={kind} className="art-fill" /></div>
            <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 22px 20px" }}>
              <svg viewBox="0 0 24 24" style={{ width: 34, height: 34, flex: "none" }}><path d="M4 4 H11 C12.5 4 12 5 12 6 V20 C12 19 11 18 10 18 H4Z M20 4 H13 C12 4 12 5 12 6 V20 C12 19 13 18 14 18 H20Z" fill={C.leaf} /></svg>
              <span style={{ fontFamily: sans, fontWeight: 700, fontSize: 34, color: C.forest }}>{T.areas[i]}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Productos: tarjetas con botón a Amazon; la tienda cambia de país hasta la tuya. */
const Products: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const a = cue(k, "productos");
  const pais = cue(k, "pais");
  const stores = ["US", "ES", "UK", "DE", "FR", "CA", "AU", "IE"];
  const idx = t < pais ? 0 : Math.min(stores.length - 1, Math.floor((t - pais) / 0.18));
  const flipAt = pais + idx * 0.18;
  const final = lang === "es" ? "ES" : "US";
  const store = t > pais + stores.length * 0.18 ? final : stores[idx];
  const sp = 1 + 0.15 * Math.exp(-(t - flipAt) * 9) * (t > pais ? 1 : 0);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <div style={{ position: "absolute", left: 60, top: 52, display: "flex", alignItems: "center", gap: 16, padding: "14px 26px", borderRadius: 40, background: C.forest, color: C.sand, fontFamily: sans, fontWeight: 600, fontSize: 34, opacity: ramp(t, pais - 0.4, 0.3), scale: String(sp) }}>
        Amazon
        <span style={{ padding: "4px 14px", borderRadius: 14, background: C.sun, color: C.forest, fontFamily: serif }}>{store}</span>
      </div>
      {["solar_panel", "water_filter", "beehive"].map((kind, i) => {
        const p = ramp(t, a - 0.1 + i * 0.22, 0.5, pop);
        return (
          <Card key={kind} style={{ position: "absolute", left: 60 + i * 272, top: 170 + (i % 2) * 70, width: 256, overflow: "hidden", opacity: Math.min(1, p * 2), translate: `0 ${(1 - p) * 140}px`, rotate: `${Math.sin(t * 1.6 + i) * 0.8}deg` }}>
            <div style={{ height: 166, position: "relative" }}><ProductArt kind={kind} className="art-fill" /></div>
            <div style={{ padding: "16px 20px 22px" }}>
              <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 30, color: C.ink, minHeight: 74 }}>{T.products[i]}</div>
              <div style={{ marginTop: 14, padding: "12px 0", borderRadius: 16, background: C.forest, color: C.sand, textAlign: "center", fontFamily: sans, fontWeight: 600, fontSize: 22 }}>{T.buy}</div>
            </div>
          </Card>
        );
      })}
    </div>
  );
};

/** Empresas: fichas del directorio por categoría; la primera, destacada. */
const Companies: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const a = cue(k, "empresas");
  const icons = [
    <circle key="s" cx={24} cy={24} r={11} fill={C.sun} />,
    <path key="w" d="M24 10 C32 22 34 26 34 30 A10 10 0 0 1 14 30 C14 26 16 22 24 10Z" fill="#2f8fc4" />,
    <path key="l" d="M24 38 C10 30 12 14 24 10 C36 14 38 30 24 38Z" fill={C.leaf} />,
  ];
  return (
    <div style={{ position: "absolute", left: 60, top: 70, width: 800 }}>
      {T.companies.map((cat, i) => {
        const p = ramp(t, a - 0.2 + i * 0.3, 0.5, pop);
        const feat = i === 0 ? ramp(t, a + 1.1, 0.35, pop) : 0;
        return (
          <Card key={i} style={{ marginBottom: 30, padding: "30px 32px", display: "flex", alignItems: "center", gap: 28, opacity: Math.min(1, p * 2), translate: `${(1 - p) * 300}px 0`, border: feat > 0.5 ? `4px solid ${C.sun}` : "4px solid transparent" }}>
            <svg viewBox="0 0 48 48" style={{ width: 96, height: 96, flex: "none", background: C.sand, borderRadius: 24 }}>{icons[i]}</svg>
            <div style={{ flex: 1 }}>
              <div style={{ height: 24, width: [300, 250, 280][i], borderRadius: 12, background: "#d9d4c5" }} />
              <div style={{ marginTop: 16, fontFamily: sans, fontWeight: 600, fontSize: 32, color: C.leaf }}>{cat}</div>
            </div>
            {i === 0 && <div style={{ padding: "10px 18px", borderRadius: 18, background: C.sun, color: C.forest, fontFamily: sans, fontWeight: 700, fontSize: 24, scale: String(feat), alignSelf: "flex-start" }}>{T.featured}</div>}
            <svg viewBox="0 0 24 32" style={{ width: 36, flex: "none" }}><path d="M12 31 C8 23 1 17 1 11 A11 11 0 0 1 23 11 C23 17 16 23 12 31Z" fill={RED} /><circle cx={12} cy={11} r={4} fill={C.white} /></svg>
          </Card>
        );
      })}
    </div>
  );
};

/** Países: el globo gira y van apareciendo los países con su moneda. */
const Countries: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const a = cue(k, "paises");
  const list: [string, string][] = [["US", "$"], ["ES", "€"], ["UK", "£"], ["DE", "€"], ["FR", "€"], ["CA", "$"], ["IE", "€"], ["AU", "$"]];
  const gp = ramp(t, a - 0.6, 0.5, pop);
  const tp = ramp(t, a + 1.6, 0.5, pop);
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg viewBox="-100 -100 200 200" style={{ position: "absolute", left: 300, top: 220, width: 320, height: 320, scale: String(0.6 + 0.4 * gp), opacity: gp }}>
        <circle r={92} fill="#cfe6ef" stroke={C.forest} strokeWidth={4} />
        {[-60, -30, 0, 30, 60].map((d, i) => { const x = Math.sin(((d + t * 40) * Math.PI) / 180) * 92; return <ellipse key={i} rx={Math.abs(x)} ry={92} fill="none" stroke={C.forest} strokeWidth={2} opacity={0.35} />; })}
        {[-50, 0, 50].map((y) => <line key={y} x1={-Math.sqrt(92 * 92 - y * y)} x2={Math.sqrt(92 * 92 - y * y)} y1={y} y2={y} stroke={C.forest} strokeWidth={2} opacity={0.35} />)}
      </svg>
      {list.map(([code, sym], i) => {
        const p = ramp(t, a - 0.2 + i * 0.14, 0.4, pop);
        const ang = (i / list.length) * Math.PI * 2 - Math.PI / 2;
        const x = 460 + Math.cos(ang) * 330 - 85;
        const y = 380 + Math.sin(ang) * 300 - 38;
        return (
          <div key={code} style={{ position: "absolute", left: x, top: y, width: 170, display: "flex", alignItems: "center", justifyContent: "center", gap: 12, padding: "14px 0", borderRadius: 26, background: C.white, boxShadow: "0 10px 24px rgba(24,61,50,.14)", opacity: Math.min(1, p * 2), scale: String(0.4 + 0.6 * p), translate: `0 ${Math.sin(t * 2 + i) * 5}px` }}>
            <span style={{ padding: "4px 12px", borderRadius: 12, background: C.forest, color: C.sand, fontFamily: serif, fontSize: 30 }}>{code}</span>
            <span style={{ fontFamily: serif, fontSize: 34, color: C.sun }}>{sym}</span>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: "50%", bottom: 40, translate: "-50% 0", whiteSpace: "nowrap", padding: "16px 34px", borderRadius: 40, background: C.forest, color: C.sand, fontFamily: sans, fontWeight: 600, fontSize: 36, opacity: Math.min(1, tp * 2), scale: String(0.6 + 0.4 * tp) }}>{T.countries}</div>
    </div>
  );
};

const PANELS: Record<string, React.FC<PanelProps>> = { mission: Mission, calc: Calc, guides: Guides, products: Products, companies: Companies, countries: Countries };

export const Intro: React.FC<ShortProps> = ({ script, timing }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const t = frame / fps;
  const f = (s: number) => Math.round(s * fps);
  const n = script.scenes.length;
  const lang = script.lang as L;
  const norm = (w: string) => w.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9%]/g, "");
  const cue = (part: number, word: string) => {
    const m = norm(script.cues?.[word] ?? word);
    const w = timing.words.find((x) => x.part === part && norm(x.w) === m) ?? timing.words.find((x) => x.part === part && norm(x.w).startsWith(m));
    if (!w) throw new Error(`${script.id}: la escena ${part + 1} no dice «${word}»`);
    return w.start;
  };
  const ctaFrom = f(timing.partTimes[n]) - 6;
  const wipe = interpolate(frame, [ctaFrom, ctaFrom + 0.6 * fps], [0, 1], { ...clamp, easing: out });
  // Apertura: el logo grande en el centro; al acabar la pregunta vuela a su esquina y entra el marco.
  const s1 = timing.partTimes[1];
  const enter = interpolate(t, [s1 - 0.15, s1 + 0.55], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.35, 0.64, 1) });
  const logoIn = interpolate(t, [0.05, 0.8], [0, 1], { ...clamp, easing: pop });
  const fly = interpolate(t, [s1 - 0.35, s1 + 0.35], [0, 1], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const bigW = 900;
  const logoW = bigW + (245 - bigW) * fly;
  const logoX = (1080 - bigW) / 2 + (80 - (1080 - bigW) / 2) * fly;
  const logoY = 560 + (100 - 560) * fly;
  const glow = (1 - fly) * logoIn;
  return (
    <AbsoluteFill style={{ background: C.sand }}>
      <style>{".art-fill{position:absolute;inset:0;width:100%;height:100%;display:block}.hen-icon{width:124px;height:112px;display:block}"}</style>
      {/* La voz inglesa sale unos 4 dB más baja que la española: se iguala. */}
      <Audio src={staticFile(`audio/${script.id}.mp3`)} volume={script.gain ?? (script.lang === "en" ? 1.58 : 1)} />
      <Leaves color={C.leaf} />
      <div style={{ position: "absolute", left: 540, top: 690, width: 760, height: 760, translate: "-50% -50%", borderRadius: "50%", background: `radial-gradient(circle, rgba(217,154,43,${0.32 * glow}) 0%, rgba(217,154,43,0) 65%)`, scale: String(0.8 + 0.08 * Math.sin(t * 3)) }} />
      <Img src={staticFile("brand/selfree-wordmark.png")} style={{ position: "absolute", left: logoX, top: logoY, width: logoW, opacity: Math.min(1, logoIn * 1.4), scale: String(0.7 + 0.3 * logoIn), transformOrigin: "50% 50%" }} />
      <div style={{ position: "absolute", left: 80, top: 230, width: 920, height: 860, borderRadius: 44, overflow: "hidden", background: "#EEF2E2", boxShadow: `0 0 0 12px ${C.white}, 0 30px 60px rgba(24,61,50,.18)`, opacity: Math.min(1, enter * 1.5), translate: `0 ${(1 - enter) * 120}px`, scale: String(0.85 + 0.15 * enter) }}>
        {script.scenes.map((s, k) => {
          const start = timing.partTimes[k];
          const end = timing.partTimes[k + 1];
          if (t < start - 0.05 || t > end + 0.4) return null;
          const Panel = PANELS[s.panel ?? ""];
          if (!Panel) return null;
          // Cambio de escena: la nueva entra deslizándose desde la derecha.
          const inP = k <= 1 ? 1 : ramp(t, start - 0.05, 0.45);
          const outP = ramp(t, end - 0.05, 0.4, Easing.in(Easing.cubic));
          return (
            <div key={k} style={{ position: "absolute", inset: 0, translate: `${(1 - inP) * 920 - outP * 920}px 0`, opacity: 1 - outP * 0.6 }}>
              <Panel t={t} cue={cue} k={k} start={start} end={end} lang={lang} />
            </div>
          );
        })}
      </div>
      {script.scenes.map((s, i) => {
        const from = f(timing.partTimes[i]);
        const to = f(timing.partTimes[i + 1]);
        return (
          <Sequence key={i} name={`Escena ${i + 1}`} from={from} durationInFrames={to - from} layout="none">
            <div style={{ position: "absolute", left: 80, top: 1200 }}>
              <Sign text={s.sign} tone="forest" size={s.sign.length > 22 ? 70 : 84} />
            </div>
            <div style={{ position: "absolute", left: 80, top: 1520 }}>
              <Captions timing={timing} part={i} color={C.ink} dim="rgba(41,46,43,.28)" />
            </div>
          </Sequence>
        );
      })}
      <AbsoluteFill style={{ background: C.forest, clipPath: `inset(${(1 - wipe) * 100}% 0 0 0)` }}>
        <Sequence name="Cierre" from={ctaFrom} durationInFrames={durationInFrames - ctaFrom} layout="none">
          <Img src={staticFile("brand/selfree-wordmark-light.png")} style={{ position: "absolute", left: 80, top: 100, height: 70 }} />
          <div style={{ position: "absolute", left: 80, right: 80, top: 520 }}>
            <Sign text={script.cta.sign} tone="sand" size={92} exit={false} />
            <CtaSub text={script.cta.sub} />
          </div>
          <div style={{ position: "absolute", left: 80, top: 1520 }}>
            <Captions timing={timing} part={n} color={C.sand} dim="rgba(244,241,232,.3)" />
          </div>
        </Sequence>
      </AbsoluteFill>
      <Progress />
    </AbsoluteFill>
  );
};
