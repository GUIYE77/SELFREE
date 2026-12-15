import { AbsoluteFill, Easing, Img, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import FONTS from "./fonts.json";
import { ProductArt } from "./product-art";
import { HeroScene } from "./illustrations";
import { FxLayer } from "./fx";
import { CASTS } from "./cast";
import type { VideoScript } from "./scripts";

// Tipografías de la web, guardadas en public/fonts (el render no descarga nada de internet).
const serif = "Young Serif";
const sans = "Barlow";
if (typeof document !== "undefined") {
  const handle = delayRender("Cargando tipografías");
  Promise.all(
    FONTS.map((f) => {
      const face = new FontFace(f.family, `url(${staticFile(`fonts/${f.file}`)}) format("woff2")`, { weight: f.weight, unicodeRange: f.range });
      document.fonts.add(face);
      return face.load();
    }),
  ).then(() => continueRender(handle));
}

export const C = { forest: "#183D32", leaf: "#5B8C65", sand: "#F4F1E8", ink: "#292E2B", sun: "#d99a2b", white: "#FFFFFF" };
export type Timing = { duration: number; partTimes: number[]; words: { w: string; start: number; end: number; part: number }[] };
export type ShortProps = { script: VideoScript; timing: Timing };

const ease = Easing.bezier(0.22, 1, 0.36, 1);
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** Cámara sobre la ilustración: se desplaza y acerca de un encuadre al siguiente. */
const Camera: React.FC<ShortProps> = ({ script, timing }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  const starts = timing.partTimes.slice(0, script.scenes.length);
  let k = 0;
  starts.forEach((s, i) => { if (t >= s) k = i; });
  const prev = script.scenes[Math.max(0, k - 1)].focus;
  const cur = script.scenes[k].focus;
  const p = k === 0 ? 1 : interpolate(t, [starts[k], starts[k] + 0.9], [0, 1], { ...clamp, easing: ease });
  const [x, y, z] = [0, 1, 2].map((i) => prev[i] + (cur[i] - prev[i]) * p);
  // Leve deriva continua para que la imagen nunca esté quieta.
  const drift = 1 + 0.03 * Math.sin(t * 0.6);
  const [VW, VH] = script.art === "hero" ? [800, 600] : [400, 260];
  const W = 920, H = 860, sx = W / VW, AH = VH * sx;
  // Escala mínima para que la ilustración siempre llene el marco.
  // El zoom del guion se suaviza para no acercarse demasiado.
  const scale = (H / AH) * (1 + (z - 1) * 0.55) * drift;
  const tx = Math.min(0, Math.max(W - W * scale, W / 2 - x * sx * scale));
  const ty = Math.min(0, Math.max(H - AH * scale, H / 2 - y * sx * scale));
  const Art = script.art === "hero" ? <HeroScene /> : <ProductArt kind={script.art} />;
  // Momento exacto (en segundos) en que la voz dice una palabra de una escena.
  const norm = (w: string) => w.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9%]/g, "");
  const cue = (part: number, word: string) => {
    const n = norm(script.cues?.[word] ?? word);
    const w = timing.words.find((x) => x.part === part && norm(x.w) === n) ?? timing.words.find((x) => x.part === part && norm(x.w).startsWith(n));
    if (!w) throw new Error(`${script.id}: la escena ${part + 1} no dice «${word}»`);
    return w.start;
  };
  const sceneFx = (script.scenes[k].fx ?? []).map((fx) => (fx.at ? { ...fx, d: cue(k, fx.at) - starts[k] } : fx));
  const Cast = script.cast ? CASTS[script.cast] : null;
  const enter = interpolate(frame, [0, 0.7 * fps], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.35, 0.64, 1) });
  // Golpe de zoom al empezar cada escena y leve balanceo continuo.
  const since = t - starts[k];
  const punch = k === 0 ? 1 : interpolate(since, [0, 0.18, 0.55], [1.05, 0.985, 1], clamp);
  const sway = Math.sin(t * 1.1) * 0.6;
  return (
    <div style={{ position: "absolute", left: 80, top: 230, width: W, height: H, borderRadius: 44, overflow: "hidden", background: "#EEF2E2", boxShadow: `0 0 0 12px ${C.white}, 0 30px 60px rgba(24,61,50,.18)`, opacity: Math.min(1, enter * 1.5), translate: `0 ${(1 - enter) * 120}px`, scale: String((0.85 + 0.15 * enter) * punch), rotate: `${sway}deg` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: AH, transformOrigin: "0 0", translate: `${tx}px ${ty}px`, scale: String(scale) }}>
        {Art}
        <FxLayer list={script.ambient ?? []} t={t} W={VW} H={VH} u={VW / 400} />
        {Cast && (
          <svg viewBox={`0 0 ${VW} ${VH}`} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", overflow: "visible" }}>
            <Cast t={t} cue={cue} P={timing.partTimes} lang={script.lang} />
          </svg>
        )}
        <FxLayer key={k} list={sceneFx} t={t - starts[k]} W={VW} H={VH} u={VW / 400} fade={interpolate(t - starts[k], [0, 0.2], [0, 1], clamp)} />
      </div>
    </div>
  );
};

/** Brazo del poste indicador con la idea clave de cada escena. */
export const Sign: React.FC<{ text: string; tone: "forest" | "sand"; size: number; exit?: boolean }> = ({ text, tone, size, exit = true }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const inP = interpolate(frame, [0, 0.45 * fps], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.5, 0.64, 1) });
  const outP = exit ? interpolate(frame, [durationInFrames - 8, durationInFrames], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) }) : 0;
  const bg = tone === "forest" ? C.forest : C.sand;
  const fg = tone === "forest" ? C.sand : C.forest;
  const words = text.split(" ");
  return (
    <div style={{ position: "relative", display: "inline-block", translate: `${(1 - inP) * -700 + outP * 1100}px 0`, rotate: `${(1 - inP) * -5 + outP * 3}deg` }}>
      <div style={{ position: "absolute", left: 48, top: -70, width: 22, height: 90, borderRadius: 4, background: tone === "forest" ? C.forest : "rgba(244,241,232,.4)" }} />
      <div style={{ position: "relative", background: bg, color: fg, fontFamily: serif, fontSize: size, lineHeight: 1.1, padding: "34px 120px 38px 48px", maxWidth: 900, clipPath: "polygon(0 0, calc(100% - 70px) 0, 100% 50%, calc(100% - 70px) 100%, 0 100%)" }}>
        <div style={{ position: "absolute", inset: 10, border: `3px solid ${fg}`, opacity: 0.25, clipPath: "polygon(0 0, calc(100% - 62px) 0, 100% 50%, calc(100% - 62px) 100%, 0 100%)" }} />
        {words.map((w, i) => {
          const p = interpolate(frame, [6 + i * 3, 14 + i * 3], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.6, 0.64, 1) });
          return (
            <span key={i}>
              <span style={{ display: "inline-block", opacity: p, translate: `0 ${(1 - p) * 30}px`, scale: String(0.7 + 0.3 * p) }}>{w}</span>{" "}
            </span>
          );
        })}
      </div>
    </div>
  );
};

/** Subtítulos palabra a palabra: la frase de la escena, con la palabra que suena resaltada. */
export const Captions: React.FC<{ timing: Timing; part: number; color: string; dim: string }> = ({ timing, part, color, dim }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps + timing.partTimes[part];
  const words = timing.words.filter((w) => w.part === part);
  return (
    <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 54, lineHeight: 1.3, color: dim, maxWidth: 920 }}>
      {words.map((w, i) => (
        <span key={i}>
          <span style={{ display: "inline-block", marginRight: "0.3em", color: t >= w.start ? color : dim, scale: String(t >= w.start && t < w.end + 0.08 ? 1.06 : 1), textDecoration: t >= w.start && t < w.end + 0.08 ? `underline 6px ${C.sun}` : "none", textUnderlineOffset: 10 }}>{w.w}</span>
        </span>
      ))}
    </div>
  );
};

/** Hojas que flotan despacio por el fondo. */
export const Leaves: React.FC<{ color: string }> = ({ color }) => {
  const frame = useCurrentFrame();
  const leaves = [
    { x: 940, y: 1800, s: 1.2, v: 1.1, r: 20 },
    { x: 120, y: 2050, s: 0.8, v: 0.8, r: -30 },
    { x: 620, y: 2300, s: 1, v: 1.3, r: 60 },
    { x: 980, y: 2600, s: 0.7, v: 0.9, r: -10 },
    { x: 300, y: 2900, s: 1.1, v: 1, r: 35 },
  ];
  return (
    <>
      {leaves.map((l, i) => {
        const y = ((l.y - frame * 3 * l.v) % 2400 + 2400) % 2400 - 200;
        return (
          <svg key={i} viewBox="0 0 40 60" style={{ position: "absolute", left: l.x + Math.sin((frame + i * 40) / 25) * 40, top: y, width: 60 * l.s, opacity: 0.16, rotate: `${l.r + Math.sin((frame + i * 20) / 30) * 25}deg` }}>
            <path d="M20 2 C38 18 36 44 20 58 C4 44 2 18 20 2Z" fill={color} />
          </svg>
        );
      })}
    </>
  );
};

export const Progress: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  return <div style={{ position: "absolute", left: 0, top: 0, height: 12, width: `${(frame / durationInFrames) * 100}%`, background: C.sun }} />;
};

export const Short: React.FC<ShortProps> = ({ script, timing }) => {
  const { fps, durationInFrames } = useVideoConfig();
  const frame = useCurrentFrame();
  const f = (s: number) => Math.round(s * fps);
  const n = script.scenes.length;
  const ctaFrom = f(timing.partTimes[n]) - 6;
  const wipe = interpolate(frame, [ctaFrom, ctaFrom + 0.6 * fps], [0, 1], { ...clamp, easing: ease });
  return (
    <AbsoluteFill style={{ background: C.sand }}>
      {/* La voz inglesa sale unos 4 dB más baja que la española: se iguala. */}
      <Audio src={staticFile(`audio/${script.id}.mp3`)} volume={script.gain ?? (script.lang === "en" ? 1.58 : 1)} />
      <Leaves color={C.leaf} />
      <Img src={staticFile("brand/selfree-wordmark.png")} style={{ position: "absolute", left: 80, top: 100, height: 70 }} />
      <Camera script={script} timing={timing} />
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
      {/* Cierre: el fondo verde bosque sube y aparece la llamada a la guía. */}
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

/** «Enlace en el perfil» con una flecha que late hacia arriba. */
export const CtaSub: React.FC<{ text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = interpolate(frame, [0.5 * fps, 0.9 * fps], [0, 1], { ...clamp, easing: ease });
  const bob = Math.sin(frame / 5) * 10;
  return (
    <div style={{ marginTop: 70, display: "flex", alignItems: "center", gap: 24, fontFamily: sans, fontWeight: 600, fontSize: 60, color: C.sun, opacity: p, translate: `0 ${(1 - p) * 40}px` }}>
      <svg viewBox="0 0 24 24" style={{ width: 64, translate: `0 ${bob}px` }}><path d="M12 20 V5 M5 11 L12 4 L19 11" stroke={C.sun} strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
      {text}
    </div>
  );
};
