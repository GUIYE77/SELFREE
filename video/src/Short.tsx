import { AbsoluteFill, Easing, Img, Sequence, continueRender, delayRender, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { Audio } from "@remotion/media";
import FONTS from "./fonts.json";
import { ProductArt } from "./product-art";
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
  const W = 920, H = 860, sx = W / 400, AH = 260 * sx;
  // Escala mínima para que la ilustración siempre llene el marco.
  const scale = Math.max(z * (H / AH), H / AH) * drift;
  const tx = Math.min(0, Math.max(W - W * scale, W / 2 - x * sx * scale));
  const ty = Math.min(0, Math.max(H - AH * scale, H / 2 - y * sx * scale));
  const enter = interpolate(frame, [0, 0.8 * fps], [0, 1], { ...clamp, easing: ease });
  return (
    <div style={{ position: "absolute", left: 80, top: 230, width: W, height: H, borderRadius: 44, overflow: "hidden", background: "#EEF2E2", boxShadow: `0 0 0 12px ${C.white}, 0 30px 60px rgba(24,61,50,.18)`, opacity: enter, translate: `0 ${(1 - enter) * 60}px` }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: W, height: AH, transformOrigin: "0 0", translate: `${tx}px ${ty}px`, scale: String(scale) }}>
        <ProductArt kind={script.art} />
      </div>
    </div>
  );
};

/** Brazo del poste indicador con la idea clave de cada escena. */
const Sign: React.FC<{ text: string; tone: "forest" | "sand"; size: number }> = ({ text, tone, size }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const inP = interpolate(frame, [0, 0.55 * fps], [0, 1], { ...clamp, easing: Easing.bezier(0.34, 1.4, 0.64, 1) });
  const bg = tone === "forest" ? C.forest : C.sand;
  const fg = tone === "forest" ? C.sand : C.forest;
  return (
    <div style={{ position: "relative", display: "inline-block", translate: `${(1 - inP) * -700}px 0`, rotate: `${(1 - inP) * -4}deg` }}>
      <div style={{ position: "absolute", left: 48, top: -70, width: 22, height: 90, borderRadius: 4, background: tone === "forest" ? C.forest : "rgba(244,241,232,.4)" }} />
      <div style={{ position: "relative", background: bg, color: fg, fontFamily: serif, fontSize: size, lineHeight: 1.1, padding: "34px 120px 38px 48px", maxWidth: 900, clipPath: "polygon(0 0, calc(100% - 70px) 0, 100% 50%, calc(100% - 70px) 100%, 0 100%)" }}>
        <div style={{ position: "absolute", inset: 10, border: `3px solid ${fg}`, opacity: 0.25, clipPath: "polygon(0 0, calc(100% - 62px) 0, 100% 50%, calc(100% - 62px) 100%, 0 100%)" }} />
        {text}
      </div>
    </div>
  );
};

/** Subtítulos palabra a palabra: la frase de la escena, con la palabra que suena resaltada. */
const Captions: React.FC<{ timing: Timing; part: number; color: string; dim: string }> = ({ timing, part, color, dim }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps + timing.partTimes[part];
  const words = timing.words.filter((w) => w.part === part);
  return (
    <div style={{ fontFamily: sans, fontWeight: 600, fontSize: 54, lineHeight: 1.3, color: dim, maxWidth: 920 }}>
      {words.map((w, i) => (
        <span key={i} style={{ color: t >= w.start ? color : dim, transitionProperty: "none" }}>
          {w.w}{" "}
        </span>
      ))}
    </div>
  );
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
      <Audio src={staticFile(`audio/${script.id}.mp3`)} />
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
            <Sign text={script.cta.sign} tone="sand" size={92} />
            <div style={{ marginTop: 70, fontFamily: sans, fontWeight: 600, fontSize: 60, color: C.sun }}>{script.cta.sub}</div>
          </div>
          <div style={{ position: "absolute", left: 80, top: 1520 }}>
            <Captions timing={timing} part={n} color={C.sand} dim="rgba(244,241,232,.3)" />
          </div>
        </Sequence>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
