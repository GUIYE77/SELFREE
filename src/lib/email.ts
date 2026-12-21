import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Envío de email. Tres formas, por orden de preferencia:
 *  1. BREVO_API_KEY  → API HTTPS de Brevo (funciona en Railway Hobby, que bloquea SMTP).
 *  2. RESEND_API_KEY → API HTTPS de Resend.
 *  3. SMTP_HOST      → SMTP clásico (Gmail, etc.). Railway solo lo permite en el plan Pro.
 * Sin ninguno, el envío se registra en consola y devuelve false (los
 * destinatarios quedan «pending» para reenviarse desde el panel).
 */
const TIMEOUT_MS = 15_000;

let transport: Transporter | null = null;
function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
    connectionTimeout: TIMEOUT_MS,
    greetingTimeout: TIMEOUT_MS,
    socketTimeout: TIMEOUT_MS,
  });
  return transport;
}

export const emailProvider = () =>
  process.env.BREVO_API_KEY ? "brevo" : process.env.RESEND_API_KEY ? "resend" : process.env.SMTP_HOST ? "smtp" : null;
export const emailConfigured = () => emailProvider() !== null;

/** "Selfree <hola@x.com>" → { name, email } */
function parseFrom(raw = process.env.EMAIL_FROM ?? process.env.SMTP_USER ?? "Selfree <no-reply@localhost>") {
  const m = raw.match(/^\s*"?([^"<]*?)"?\s*<([^>]+)>\s*$/);
  return m ? { name: m[1].trim() || "Selfree", email: m[2].trim() } : { name: "Selfree", email: raw.trim() };
}

async function post(url: string, headers: Record<string, string>, body: unknown) {
  const r = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json", accept: "application/json", ...headers },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!r.ok) throw new Error(`${r.status} ${(await r.text()).slice(0, 300)}`);
}

export async function sendEmail(to: string, subject: string, text: string, replyTo?: string, html?: string, headers?: Record<string, string>): Promise<boolean> {
  const provider = emailProvider();
  if (!provider) {
    console.info(`[email:not-configured] to=${to} subject="${subject}"`);
    return false;
  }
  const from = parseFrom();
  try {
    if (provider === "brevo") {
      await post("https://api.brevo.com/v3/smtp/email", { "api-key": process.env.BREVO_API_KEY! }, {
        sender: from,
        to: [{ email: to }],
        subject,
        textContent: text,
        ...(html ? { htmlContent: html } : {}),
        ...(replyTo ? { replyTo: { email: replyTo } } : {}),
        ...(headers ? { headers } : {}),
      });
    } else if (provider === "resend") {
      await post("https://api.resend.com/emails", { authorization: `Bearer ${process.env.RESEND_API_KEY}` }, {
        from: `${from.name} <${from.email}>`,
        to: [to],
        subject,
        text,
        ...(html ? { html } : {}),
        ...(replyTo ? { reply_to: replyTo } : {}),
        ...(headers ? { headers } : {}),
      });
    } else {
      await getTransport()!.sendMail({ from: `${from.name} <${from.email}>`, to, subject, text, html, replyTo, headers });
    }
    return true;
  } catch (e) {
    console.error(`[email:error:${provider}]`, e);
    return false;
  }
}
