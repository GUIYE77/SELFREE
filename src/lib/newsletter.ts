import "server-only";

/**
 * Alta y baja de suscriptores en listas de Brevo, para enviar el boletín desde Brevo.
 * Opcional: solo actúa si hay BREVO_API_KEY y un ID de lista
 * (BREVO_LIST_ID_ES, BREVO_LIST_ID_EN… o BREVO_LIST_ID para todos los idiomas).
 */
const listFor = (lang: string) => {
  const raw = process.env[`BREVO_LIST_ID_${lang.toUpperCase()}`] ?? process.env.BREVO_LIST_ID;
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : null;
};

async function brevo(path: string, body: unknown) {
  const key = process.env.BREVO_API_KEY;
  if (!key) return;
  const r = await fetch(`https://api.brevo.com/v3${path}`, {
    method: "POST",
    headers: { "api-key": key, "content-type": "application/json", accept: "application/json" },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(15_000),
  });
  if (!r.ok && r.status !== 204) throw new Error(`${r.status} ${(await r.text()).slice(0, 300)}`);
}

export async function addToNewsletterList(email: string, lang: string) {
  const list = listFor(lang);
  if (!list) return;
  try {
    await brevo("/contacts", { email, listIds: [list], updateEnabled: true, attributes: { LANGUAGE: lang } });
  } catch (e) {
    console.error("[newsletter:brevo:add]", e);
  }
}

export async function removeFromNewsletterList(email: string, lang: string) {
  const list = listFor(lang);
  if (!list) return;
  try {
    await brevo(`/contacts/lists/${list}/contacts/remove`, { emails: [email] });
  } catch (e) {
    console.error("[newsletter:brevo:remove]", e);
  }
}
