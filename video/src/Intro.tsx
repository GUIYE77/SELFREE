/**
 * Vídeo de presentación de Selfree, para fijar en el perfil de cada red.
 * Cada escena muestra una función de la web y sus piezas aparecen cuando la voz las nombra.
 */
import { AbsoluteFill, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import { ProductArt } from "./product-art";
import { HeroScene } from "./illustrations";
import { C, Captions, CtaSub, Leaves, Progress, Sign, type ShortProps } from "./Short";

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
    calc: "Calculadora", steps: ["Tu hogar", "Tu consumo", "Tu objetivo"], report: "Tu informe", rows: ["Energía", "Agua", "Alimentación"],
    guides: ["Huerto", "Gallinas", "Abejas", "Agua de lluvia", "Solar", "+ 6 guías"],
    products: ["Placas solares", "Filtro de agua", "Apicultura"], buy: "Ver en Amazon",
    companies: ["Instaladores solares", "Filtración de agua", "Agricultura y herramientas"], featured: "Destacada",
    langs: { es: "Español", en: "Inglés", de: "Alemán", fr: "Francés" },
  },
  en: {
    calc: "Calculator", steps: ["Your home", "Your usage", "Your goal"], report: "Your report", rows: ["Energy", "Water", "Food"],
    guides: ["Gardening", "Chickens", "Bees", "Rainwater", "Solar", "+ 6 guides"],
    products: ["Solar panels", "Water filter", "Beekeeping"], buy: "View on Amazon",
    companies: ["Solar installers", "Water filtration", "Farming & tools"], featured: "Featured",
    langs: { es: "Spanish", en: "English", de: "German", fr: "French" },
  },
};

type PanelProps = { t: number; cue: (part: number, word: string) => number; k: number; start: number; end: number; lang: L };

const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: C.white, borderRadius: 34, boxShadow: "0 18px 40px rgba(24,61,50,.14)", ...style }}>{children}</div>
);

/** Inicio: el paisaje de la web, con un acercamiento lento. */
const Hook: React.FC<PanelProps> = ({ t }) => (
  <div style={{ position: "absolute", left: "50%", top: 0, width: 1147, height: 860, translate: "-50% 0", scale: String(1 + t * 0.012), transformOrigin: "50% 60%" }}>
    <HeroScene />
  </div>
);

/** Calculadora: los tres pasos se encienden y luego crece cada fila del informe. */
const Calc: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const s0 = cue(k, "tres");
  const rows = ["energia", "agua", "comida"].map((w) => cue(k, w));
  return (
    <Card style={{ position: "absolute", left: 70, top: 60, width: 780, height: 740, padding: "48px 56px" }}>
      <div style={{ fontFamily: serif, fontSize: 58, color: C.forest }}>{T.calc}</div>
      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", marginTop: 44 }}>
        <div style={{ position: "absolute", left: 50, right: 50, top: 38, height: 8, borderRadius: 4, background: "#e6e2d6" }} />
        <div style={{ position: "absolute", left: 50, top: 38, height: 8, borderRadius: 4, background: C.leaf, width: `${ramp(t, s0 + 0.1, 0.8) * 568}px` }} />
        {T.steps.map((label, i) => {
          const on = ramp(t, s0 + i * 0.35, 0.35, pop);
          return (
            <div key={i} style={{ position: "relative", width: 200, display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
              <div style={{ width: 84, height: 84, borderRadius: 42, display: "grid", placeItems: "center", fontFamily: serif, fontSize: 40, background: on > 0.5 ? C.forest : "#e6e2d6", color: on > 0.5 ? C.sand : C.ink, scale: String(0.8 + 0.2 * on) }}>{i + 1}</div>
              <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 30, color: C.ink, opacity: 0.4 + 0.6 * on, textAlign: "center" }}>{label}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 56, fontFamily: serif, fontSize: 40, color: C.forest, opacity: ramp(t, rows[0] - 0.3, 0.3) }}>{T.report}</div>
      {T.rows.map((label, i) => {
        const p = ramp(t, rows[i] - 0.1, 0.3, pop);
        const w = ramp(t, rows[i], 0.9) * [0.82, 0.6, 0.7][i];
        return (
          <div key={i} style={{ marginTop: 26, display: "flex", alignItems: "center", gap: 22, opacity: p, translate: `${(1 - p) * -40}px 0` }}>
            <div style={{ width: 22, height: 22, borderRadius: 11, background: [C.sun, "#2f8fc4", C.leaf][i] }} />
            <div style={{ width: 230, fontFamily: sans, fontWeight: 600, fontSize: 34, color: C.ink }}>{label}</div>
            <div style={{ flex: 1, height: 26, borderRadius: 13, background: "#efece3" }}>
              <div style={{ width: `${w * 100}%`, height: "100%", borderRadius: 13, background: [C.sun, "#2f8fc4", C.leaf][i] }} />
            </div>
          </div>
        );
      })}
    </Card>
  );
};

/** Guías: cada tema aparece cuando la voz lo nombra. */
const Guides: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const kinds = ["seeds", "chicken_coop", "beehive", "rain_kit", "solar_panel", "greenhouse"];
  const at = [...["huerto", "gallinas", "abejas", "lluvia", "solar"].map((w) => cue(k, w))];
  at.push(at[4] + 0.45);
  return (
    <div style={{ position: "absolute", left: 50, top: 40, width: 820, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
      {kinds.map((kind, i) => {
        const p = ramp(t, at[i] - 0.15, 0.45, pop);
        return (
          <div key={kind} style={{ background: C.white, borderRadius: 26, overflow: "hidden", boxShadow: "0 10px 26px rgba(24,61,50,.12)", opacity: Math.min(1, p * 2), scale: String(0.6 + 0.4 * p), rotate: `${(1 - p) * (i % 2 ? 6 : -6) + Math.sin(t * 2 + i) * 0.6}deg` }}>
            <div style={{ height: 168, position: "relative", opacity: i === 5 ? 0.45 : 1 }}><ProductArt kind={kind} className="art-fill" /></div>
            <div style={{ padding: "14px 22px 18px", fontFamily: sans, fontWeight: 600, fontSize: 32, color: C.forest }}>{T.guides[i]}</div>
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

/** Idiomas: un globo que gira y cada idioma aparece cuando se nombra. */
const Langs: React.FC<PanelProps> = ({ t, cue, k, lang }) => {
  const T = TXT[lang];
  const words = lang === "es" ? { es: "espanol", en: "ingles", de: "aleman", fr: "frances" } : { es: "spanish", en: "english", de: "german", fr: "french" };
  const codes = ["es", "en", "de", "fr"] as const;
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <svg viewBox="-100 -100 200 200" style={{ position: "absolute", left: 260, top: 210, width: 400, height: 400 }}>
        <circle r={92} fill="#cfe6ef" stroke={C.forest} strokeWidth={4} />
        {[-60, -30, 0, 30, 60].map((d, i) => { const x = Math.sin(((d + t * 40) * Math.PI) / 180) * 92; return <ellipse key={i} rx={Math.abs(x)} ry={92} fill="none" stroke={C.forest} strokeWidth={2} opacity={0.35} />; })}
        {[-50, 0, 50].map((y) => <line key={y} x1={-Math.sqrt(92 * 92 - y * y)} x2={Math.sqrt(92 * 92 - y * y)} y1={y} y2={y} stroke={C.forest} strokeWidth={2} opacity={0.35} />)}
        <path d={`M${-40 + ((t * 30) % 60) - 30} -30 c20 -14 40 -4 46 10 c4 14 -10 24 -26 22 c-14 -2 -28 -18 -20 -32Z`} fill={C.leaf} opacity={0.8} />
      </svg>
      {codes.map((c, i) => {
        const p = ramp(t, cue(k, words[c]) - 0.12, 0.4, pop);
        const pos = [[70, 90], [520, 90], [70, 640], [520, 640]][i];
        return (
          <div key={c} style={{ position: "absolute", left: pos[0], top: pos[1], display: "flex", alignItems: "center", gap: 18, padding: "18px 28px", borderRadius: 30, background: C.white, boxShadow: "0 10px 26px rgba(24,61,50,.12)", opacity: Math.min(1, p * 2), scale: String(0.5 + 0.5 * p) }}>
            <span style={{ padding: "6px 14px", borderRadius: 14, background: C.forest, color: C.sand, fontFamily: serif, fontSize: 32 }}>{c.toUpperCase()}</span>
            <span style={{ fontFamily: sans, fontWeight: 600, fontSize: 36, color: C.ink }}>{T.langs[c]}</span>
          </div>
        );
      })}
    </div>
  );
};

const PANELS: Record<string, React.FC<PanelProps>> = { hook: Hook, calc: Calc, guides: Guides, products: Products, companies: Companies, langs: Langs };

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
  const enter = interpolate(frame, [0, 0.7 * fps], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.35, 0.64, 1) });
  return (
    <AbsoluteFill style={{ background: C.sand }}>
      <style>{".art-fill{position:absolute;inset:0;width:100%;height:100%;display:block}"}</style>
      {/* La voz inglesa sale unos 4 dB más baja que la española: se iguala. */}
      <Audio src={staticFile(`audio/${script.id}.mp3`)} volume={script.gain ?? (script.lang === "en" ? 1.58 : 1)} />
      <Leaves color={C.leaf} />
      <Img src={staticFile("brand/selfree-wordmark.png")} style={{ position: "absolute", left: 80, top: 100, height: 70 }} />
      <div style={{ position: "absolute", left: 80, top: 230, width: 920, height: 860, borderRadius: 44, overflow: "hidden", background: "#EEF2E2", boxShadow: `0 0 0 12px ${C.white}, 0 30px 60px rgba(24,61,50,.18)`, opacity: Math.min(1, enter * 1.5), translate: `0 ${(1 - enter) * 120}px`, scale: String(0.85 + 0.15 * enter) }}>
        {script.scenes.map((s, k) => {
          const start = timing.partTimes[k];
          const end = timing.partTimes[k + 1];
          if (t < start - 0.05 || t > end + 0.4) return null;
          const Panel = PANELS[s.panel ?? "hook"];
          // Cambio de escena: la nueva entra deslizándose desde la derecha.
          const inP = k === 0 ? 1 : ramp(t, start - 0.05, 0.45);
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
