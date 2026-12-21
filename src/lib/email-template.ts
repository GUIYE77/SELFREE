import "server-only";
import { SITE_URL } from "./seo";

/**
 * Plantilla de email con la marca Selfree. HTML con tablas y estilos en línea
 * (lo que mejor soportan Gmail, Outlook y Apple Mail) más una versión en texto.
 */
export type EmailRow = [label: string, value: string | number | null | undefined];
export type EmailSection = { title: string; rows: EmailRow[] };
export type EmailContent = {
  /** Texto corto que se ve en la bandeja de entrada junto al asunto. */
  preheader: string;
  /** Etiqueta pequeña sobre el título (p. ej. «Nueva solicitud»). */
  kicker: string;
  title: string;
  intro?: string;
  /** Referencia destacada (p. ej. Q-AB12C). */
  reference?: string;
  sections: EmailSection[];
  message?: { title: string; text: string };
  /** Botón principal. */
  action?: { label: string; href: string };
  note?: string;
  /** Idioma del correo (por defecto, español). */
  lang?: string;
  /** Tarjetas con enlace (p. ej. guías del boletín). */
  cards?: { title: string; text: string; href: string; cta: string }[];
  /** Lema de la marca en el idioma del correo. */
  tagline?: string;
  /** Texto del pie en lugar del aviso de formulario. */
  footer?: string;
  /** Enlace para darse de baja (boletín). */
  unsubscribe?: { label: string; href: string };
};

const C = { forest: "#183D32", forest900: "#0f2a21", leaf: "#5B8C65", leaf300: "#a9c7ae", leaf100: "#e2ece2", sand: "#F4F1E8", sand300: "#ddd5c2", ink: "#292E2B", muted: "#5f665f", sun: "#d99a2b" };
const FONT = "'Barlow', 'Segoe UI', Helvetica, Arial, sans-serif";
const DISPLAY = "'Young Serif', Georgia, 'Times New Roman', serif";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const filled = (rows: EmailRow[]) => rows.filter(([, v]) => v !== undefined && v !== null && String(v).trim() !== "");
const linkify = (v: string) => {
  if (/^https?:\/\//.test(v)) return `<a href="${esc(v)}" style="color:${C.forest};text-decoration:underline;">${esc(v)}</a>`;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return `<a href="mailto:${esc(v)}" style="color:${C.forest};text-decoration:underline;">${esc(v)}</a>`;
  return esc(v);
};

export function renderEmail(c: EmailContent): { html: string; text: string } {
  const logo = SITE_URL.startsWith("https://")
    ? `<img src="${SITE_URL}/brand/selfree-wordmark-light.png" width="150" alt="SELFREE" style="display:block;width:150px;height:auto;border:0;" />`
    : `<span style="font-family:${FONT};font-size:26px;font-weight:800;letter-spacing:1px;color:${C.sand};">SEL<span style="color:${C.leaf300};">FREE</span></span>`;

  const sections = c.sections
    .map((s) => {
      const rows = filled(s.rows);
      if (!rows.length) return "";
      return `
      <tr><td style="padding:24px 32px 0;">
        <div style="font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${C.leaf};padding-bottom:10px;border-bottom:2px solid ${C.leaf100};">${esc(s.title)}</div>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${rows
            .map(
              ([k, v]) => `<tr>
            <td valign="top" style="font-family:${FONT};font-size:14px;color:${C.muted};padding:10px 12px 10px 0;width:38%;border-bottom:1px solid ${C.sand};">${esc(k)}</td>
            <td valign="top" style="font-family:${FONT};font-size:15px;font-weight:600;color:${C.ink};padding:10px 0;border-bottom:1px solid ${C.sand};">${linkify(String(v))}</td>
          </tr>`,
            )
            .join("")}
        </table>
      </td></tr>`;
    })
    .join("");

  const message = c.message?.text
    ? `<tr><td style="padding:24px 32px 0;">
        <div style="font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:${C.leaf};padding-bottom:10px;">${esc(c.message.title)}</div>
        <div style="font-family:${FONT};font-size:15px;line-height:1.55;color:${C.ink};background:${C.sand};border-left:4px solid ${C.leaf};border-radius:6px;padding:14px 16px;white-space:pre-wrap;">${esc(c.message.text)}</div>
      </td></tr>`
    : "";

  const cards = (c.cards ?? [])
    .map(
      (k) => `<tr><td style="padding:18px 32px 0;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:separate;border:1px solid ${C.sand300};border-left:4px solid ${C.leaf};border-radius:10px;">
          <tr><td style="padding:16px 18px;">
            <a href="${esc(k.href)}" style="font-family:${DISPLAY};font-size:19px;line-height:1.3;color:${C.forest};text-decoration:none;">${esc(k.title)}</a>
            <div style="font-family:${FONT};font-size:15px;line-height:1.55;color:${C.ink};padding-top:6px;">${esc(k.text)}</div>
            <div style="padding-top:10px;"><a href="${esc(k.href)}" style="font-family:${FONT};font-size:14px;font-weight:700;color:${C.leaf};text-decoration:underline;">${esc(k.cta)}</a></div>
          </td></tr>
        </table>
      </td></tr>`,
    )
    .join("");

  const action = c.action
    ? `<tr><td style="padding:28px 32px 0;">
        <a href="${esc(c.action.href)}" style="display:inline-block;font-family:${FONT};font-size:15px;font-weight:700;color:${C.sand};background:${C.forest};text-decoration:none;padding:13px 22px;border-radius:10px;">${esc(c.action.label)}</a>
      </td></tr>`
    : "";

  const html = `<!DOCTYPE html>
<html lang="${esc(c.lang ?? "es")}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${esc(c.title)}</title></head>
<body style="margin:0;padding:0;background:${C.sand};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${esc(c.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:${C.sand};"><tr><td align="center" style="padding:28px 12px;">
  <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;border:1px solid ${C.sand300};">
    <tr><td style="background:${C.forest};padding:26px 32px 22px;">${logo}</td></tr>
    <tr><td style="background:${C.forest};padding:0 32px 30px;">
      <div style="font-family:${FONT};font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;color:${C.sun};">${esc(c.kicker)}</div>
      <div style="font-family:${DISPLAY};font-size:26px;line-height:1.2;color:${C.sand};padding-top:6px;">${esc(c.title)}</div>
      ${c.reference ? `<div style="padding-top:14px;"><span style="display:inline-block;font-family:${FONT};font-size:13px;font-weight:700;color:${C.forest};background:${C.leaf300};border-radius:999px;padding:5px 12px;">Ref. ${esc(c.reference)}</span></div>` : ""}
    </td></tr>
    <tr><td style="height:6px;background:${C.leaf};line-height:6px;font-size:0;">&nbsp;</td></tr>
    ${c.intro ? `<tr><td style="padding:26px 32px 0;font-family:${FONT};font-size:16px;line-height:1.55;color:${C.ink};">${esc(c.intro)}</td></tr>` : ""}
    ${sections}
    ${cards}
    ${message}
    ${action}
    ${c.note ? `<tr><td style="padding:24px 32px 0;font-family:${FONT};font-size:13px;line-height:1.5;color:${C.muted};">${esc(c.note)}</td></tr>` : ""}
    <tr><td style="padding:32px 32px 28px;">
      <div style="border-top:1px solid ${C.sand300};padding-top:16px;font-family:${FONT};font-size:12px;line-height:1.5;color:${C.muted};">
        <strong style="color:${C.forest};">Selfree</strong> · ${esc(c.tagline ?? "Vive libre. Sé autosuficiente.")}<br>${esc(c.footer ?? "Mensaje generado automáticamente desde el formulario de la web.")}${c.unsubscribe ? `<br><a href="${esc(c.unsubscribe.href)}" style="color:${C.muted};text-decoration:underline;">${esc(c.unsubscribe.label)}</a>` : ""}
      </div>
    </td></tr>
  </table>
</td></tr></table>
</body></html>`;

  const text = [
    `SELFREE · ${c.kicker}`,
    c.title + (c.reference ? ` (Ref. ${c.reference})` : ""),
    c.intro ?? "",
    ...c.sections.flatMap((s) => {
      const rows = filled(s.rows);
      return rows.length ? ["", s.title.toUpperCase(), ...rows.map(([k, v]) => `${k}: ${v}`)] : [];
    }),
    ...(c.cards ?? []).map((k) => `\n${k.title}\n${k.text}\n${k.href}`),
    c.message?.text ? `\n${c.message.title.toUpperCase()}\n${c.message.text}` : "",
    c.action ? `\n${c.action.label}: ${c.action.href}` : "",
    c.note ? `\n${c.note}` : "",
    c.unsubscribe ? `\n${c.unsubscribe.label}: ${c.unsubscribe.href}` : "",
    "\n— Selfree",
  ]
    .filter((l) => l !== "")
    .join("\n");

  return { html, text };
}
