/**
 * Escribe marketing/captions.md: título, descripción y enlace de cada pin,
 * y el texto de cada carrusel de Instagram, en español e inglés.
 *   npx tsx marketing/captions.ts
 * Cambia SITE cuando tengas dominio propio.
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { GUIDES, HASHTAGS, UI, type Lang } from "./copy";

const SITE = "https://selfora-production.up.railway.app";
const link = (lang: Lang, slug: string, source: string) =>
  `${SITE}/${lang}/blog/${slug}?utm_source=${source}&utm_medium=social&utm_campaign=guides`;

const L = {
  es: { h: "Español", pin: "Pinterest", ig: "Instagram (carrusel de 2 imágenes)", title: "Título", desc: "Descripción", url: "Enlace", files: "Imágenes", text: "Texto" },
  en: { h: "English", pin: "Pinterest", ig: "Instagram (2-image carousel)", title: "Title", desc: "Description", url: "Link", files: "Images", text: "Caption" },
};

let md = `# Pines y posts de Selfree\n\nGenerado con \`npx tsx marketing/captions.ts\`. Las imágenes están en \`marketing/out/{es,en}/\` (\`npx tsx marketing/render.tsx\`).\n\nInstagram no permite enlaces en los textos: pon el enlace de la guía en la bio (o en una historia con enlace) mientras el post esté reciente.\n`;
for (const lang of ["es", "en"] as Lang[]) {
  const t = L[lang];
  md += `\n---\n\n# ${t.h}\n`;
  for (const g of GUIDES) {
    const c = g.copy[lang], slug = g.slug[lang];
    md += `\n## ${c.hook}\n\n### ${t.pin}\n\n- **${t.files}:** \`${lang}/${slug}--pinterest.png\`\n- **${t.title}:** ${c.pinTitle}\n- **${t.desc}:** ${c.caption}\n- **${t.url}:** ${link(lang, slug, "pinterest")}\n`;
    const tips = c.tips.map((x) => `✔ ${x}`).join("\n");
    md += `\n### ${t.ig}\n\n- **${t.files}:** \`${lang}/${slug}--instagram-1.png\`, \`${lang}/${slug}--instagram-2.png\`\n- **${t.url} (bio):** ${link(lang, slug, "instagram")}\n\n**${t.text}:**\n\n\`\`\`\n${c.caption}\n\n${tips}\n\n${UI[lang].linkInBio} 🌱\n\n${HASHTAGS[lang]}\n\`\`\`\n`;
  }
}
writeFileSync(join(dirname(fileURLToPath(import.meta.url)), "captions.md"), md);
console.log("captions.md listo");
