import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Envío de email. Si SMTP_HOST no está configurado, el envío se registra en
 * consola y la función devuelve false (los destinatarios quedan «pending» para
 * reenviarse desde el panel cuando se configure el servicio).
 */
let transport: Transporter | null = null;
function getTransport() {
  if (!process.env.SMTP_HOST) return null;
  transport ??= nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  return transport;
}

export const emailConfigured = () => !!process.env.SMTP_HOST;

export async function sendEmail(to: string, subject: string, text: string, replyTo?: string, html?: string): Promise<boolean> {
  const tr = getTransport();
  if (!tr) {
    console.info(`[email:not-configured] to=${to} subject="${subject}"`);
    return false;
  }
  try {
    await tr.sendMail({ from: process.env.EMAIL_FROM ?? "Selfree <no-reply@localhost>", to, subject, text, html, replyTo });
    return true;
  } catch (e) {
    console.error("[email:error]", e);
    return false;
  }
}
