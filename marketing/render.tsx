/**
 * Genera los pines de Pinterest y los carruseles de Instagram de cada guía.
 *   npx tsx marketing/render.tsx            → todas las guías, ES y EN
 *   npx tsx marketing/render.tsx beekeeping → solo esa guía
 * Salida: marketing/out/{es,en}/… (PNG, no se versiona).
 */
import { createRequire } from "node:module";
import { mkdirSync, readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { renderToStaticMarkup } from "react-dom/server";
import { HeroScene } from "../src/components/illustrations";
import { ProductArt } from "../src/components/product-art";
import { GUIDES, UI, type GuideCopy, type Lang } from "./copy";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const HERE = dirname(fileURLToPath(import.meta.url));
const ROOT = join(HERE, "..");
const OUT = join(HERE, "out");

const C = { forest: "#183D32", leaf: "#5B8C65", sand: "#F4F1E8", ink: "#292E2B", sun: "#d99a2b", white: "#FFFFFF" };
const dataUri = (p: string) => `data:image/png;base64,${readFileSync(join(ROOT, p)).toString("base64")}`;
const WORD_DARK = dataUri("public/brand/selfree-wordmark.png");
const WORD_LIGHT = dataUri("public/brand/selfree-wordmark-light.png");

/** Escapa HTML y evita cortes de línea dentro de rangos como «10–20 m²» o «al menos 3». */
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/(\d)–(\d)/g, "$1\u2060–\u2060$2")
    .replace(/(\d) (m²|sq ft|°C|°F|kWh|%|L\b|litros?|gallons)/g, "$1&nbsp;$2")
    .replace(/ (\d+\.)$/, "&nbsp;$1");

function art(g: GuideCopy) {
  const svg = g.art === "hero" ? <HeroScene className="art-svg" /> : <ProductArt kind={g.art} className="art-svg" />;
  return renderToStaticMarkup(svg);
}

/** Brazo del poste indicador: el elemento propio de la marca. */
const sign = (text: string, tone: "forest" | "sand", size: number) =>
  `<div class="sign sign-${tone}" style="font-size:${size}px"><span>${esc(text)}</span></div>`;

const ridge = (fill: string) =>
  `<svg class="ridge" viewBox="0 0 1440 56" preserveAspectRatio="none"><path fill="${fill}" d="M0 56 V38 L120 22 L230 34 L380 8 L520 30 L660 16 L800 36 L960 12 L1100 32 L1240 18 L1360 34 L1440 26 V56Z"/></svg>`;

const BASE_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Young+Serif&family=Barlow:wght@400;500;600&family=Barlow+Semi+Condensed:wght@500;600&display=block');
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:Barlow,sans-serif;color:${C.ink};-webkit-font-smoothing:antialiased}
.card{position:relative;overflow:hidden;display:flex;flex-direction:column}
.serif{font-family:'Young Serif',serif;font-weight:400}
.cond{font-family:'Barlow Semi Condensed',sans-serif;font-weight:600;letter-spacing:.01em}
.frame{position:relative;overflow:hidden;aspect-ratio:400/260;display:flex;align-items:center;justify-content:center;background:${C.forest}}
.frame .art-svg{width:100%;height:100%;display:block;flex:none}
.frame.fit .art-svg{width:100%;height:auto}
.sign{position:relative;display:inline-flex;align-items:center;font-family:'Young Serif',serif;line-height:1.12;
  padding:.5em 1.35em .55em .7em;clip-path:polygon(0 0,calc(100% - .9em) 0,100% 50%,calc(100% - .9em) 100%,0 100%)}
.sign::after{content:"";position:absolute;inset:7px 7px 7px 7px;pointer-events:none;
  clip-path:polygon(0 0,calc(100% - .78em) 0,100% 50%,calc(100% - .78em) 100%,0 100%);border:2px solid currentColor;opacity:.28}
.sign-forest{background:${C.forest};color:${C.sand}}
.sign-sand{background:${C.sand};color:${C.forest}}
.post{position:absolute;width:18px;border-radius:3px}
.ridge{position:absolute;left:0;right:0;width:100%;height:70px;display:block}
`;

function pin(g: GuideCopy, lang: Lang) {
  const c = g.copy[lang], ui = UI[lang];
  const hookSize = c.hook.length > 34 ? 58 : c.hook.length > 24 ? 66 : 74;
  return `<div class="card" style="width:1000px;height:1500px;background:${C.sand}">
    <div style="padding:64px 72px 0;display:flex;justify-content:space-between;align-items:center">
      <img src="${WORD_DARK}" style="height:46px">
      <span class="cond" style="font-size:26px;color:${C.leaf}">${ui.free}</span>
    </div>
    <div style="margin:48px 72px 0;border-radius:28px;overflow:hidden;box-shadow:0 0 0 10px ${C.white},0 0 0 12px rgba(24,61,50,.12)">
      <div class="frame${g.art === "hero" ? " fit" : ""}" style="aspect-ratio:400/290">${art(g)}</div>
    </div>
    <div style="position:relative;margin-top:64px;padding-left:72px;padding-right:40px">
      <div class="post" style="left:118px;top:-44px;height:60px;background:${C.forest}"></div>
      ${sign(c.hook, "forest", hookSize)}
    </div>
    <p style="margin:40px 72px 0;font-size:38px;line-height:1.35;color:${C.ink};max-width:820px">${esc(c.sub)}</p>
    <div style="position:relative;margin-top:auto;flex:none;height:190px;background:${C.forest}">
      ${ridge(C.forest).replace('class="ridge"', 'class="ridge" style="top:-69px"')}
      <div style="position:absolute;left:72px;right:72px;bottom:62px;display:flex;justify-content:space-between;align-items:flex-end">
        <span class="serif" style="font-size:40px;color:${C.sand}">${esc(ui.readGuide)}</span>
        <span style="width:22px;height:22px;border-radius:50%;background:${C.sun};margin-bottom:10px"></span>
      </div>
    </div>
  </div>`;
}

function igCover(g: GuideCopy, lang: Lang) {
  const c = g.copy[lang], ui = UI[lang];
  const hookSize = c.hook.length > 34 ? 62 : c.hook.length > 24 ? 72 : 84;
  return `<div class="card" style="width:1080px;height:1350px;background:${C.forest};color:${C.sand}">
    <div style="padding:64px 80px 0;display:flex;justify-content:space-between;align-items:center">
      <img src="${WORD_LIGHT}" style="height:48px">
      <span class="cond" style="font-size:26px;color:${C.sun}">${ui.free}</span>
    </div>
    <div style="margin:46px 80px 0;border-radius:28px;overflow:hidden;box-shadow:0 0 0 3px rgba(244,241,232,.35)">
      <div class="frame${g.art === "hero" ? " fit" : ""}">${art(g)}</div>
    </div>
    <div style="position:relative;margin-top:64px;padding-left:80px;padding-right:40px">
      <div class="post" style="left:128px;top:-40px;height:60px;background:${C.sand};opacity:.35"></div>
      ${sign(c.hook, "sand", hookSize)}
    </div>
    <p style="margin:36px 80px 0;font-size:36px;line-height:1.35;color:rgba(244,241,232,.82);max-width:860px">${esc(c.sub)}</p>
    <div style="position:absolute;left:80px;right:80px;bottom:60px;display:flex;justify-content:space-between;align-items:center">
      <span class="cond" style="font-size:28px;color:rgba(244,241,232,.7)">${esc(ui.linkInBio)}</span>
      <span class="cond" style="font-size:28px;color:${C.sun}">1/2</span>
    </div>
  </div>`;
}

function igTips(g: GuideCopy, lang: Lang) {
  const c = g.copy[lang], ui = UI[lang];
  const items = c.tips
    .map(
      (t) => `<li style="display:flex;gap:30px;align-items:flex-start">
        <span style="flex:none;margin-top:12px;width:54px;height:30px;background:${C.leaf};clip-path:polygon(0 0,70% 0,100% 50%,70% 100%,0 100%)"></span>
        <span style="font-size:50px;line-height:1.28;color:${C.ink}">${esc(t)}</span></li>`,
    )
    .join("");
  return `<div class="card" style="width:1080px;height:1350px;background:${C.sand}">
    <div style="padding:64px 80px 0;display:flex;justify-content:space-between;align-items:center">
      <img src="${WORD_DARK}" style="height:48px">
      <span class="cond" style="font-size:28px;color:${C.leaf}">2/2</span>
    </div>
    <h2 class="serif" style="margin:72px 80px 0;font-size:70px;line-height:1.1;color:${C.forest}">${esc(ui.tipsTitle)}</h2>
    <p style="margin:18px 80px 0;font-size:32px;color:${C.leaf}">${esc(c.hook)}</p>
    <ul style="list-style:none;margin:64px 80px 0;display:flex;flex-direction:column;gap:64px">${items}</ul>
    <div style="position:absolute;left:0;right:0;bottom:0;height:270px;background:${C.forest}">
      ${ridge(C.forest).replace('class="ridge"', 'class="ridge" style="top:-69px"')}
      <div style="position:absolute;left:80px;right:80px;bottom:64px">
        ${sign(ui.calcCta, "sand", 46)}
        <p style="margin-top:22px;font-size:30px;color:rgba(244,241,232,.8)">${esc(ui.calcSub)}. ${esc(ui.linkInBio)}</p>
      </div>
    </div>
  </div>`;
}

const page = (body: string) => `<!doctype html><html><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>${body}</body></html>`;

async function main() {
  const only = process.argv[2];
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  let n = 0;
  for (const g of GUIDES.filter((x) => !only || x.key === only)) {
    for (const lang of ["es", "en"] as Lang[]) {
      const dir = join(OUT, lang);
      mkdirSync(dir, { recursive: true });
      const slug = g.slug[lang];
      for (const [name, html, w, h] of [
        [`${slug}--pinterest.png`, pin(g, lang), 1000, 1500],
        [`${slug}--instagram-1.png`, igCover(g, lang), 1080, 1350],
        [`${slug}--instagram-2.png`, igTips(g, lang), 1080, 1350],
      ] as const) {
        await p.setViewportSize({ width: w, height: h });
        await p.setContent(page(html), { waitUntil: "networkidle" });
        await p.evaluate(() => document.fonts.ready);
        await p.screenshot({ path: join(dir, name), clip: { x: 0, y: 0, width: w, height: h } });
        n++;
      }
    }
  }
  await browser.close();
  console.log(`${n} imágenes en ${OUT}`);
}
main();
