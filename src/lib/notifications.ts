import "server-only";
import { getDict } from "./i18n";
import { SITE_URL } from "./seo";
import { renderEmail, type EmailRow } from "./email-template";
import { sendEmail } from "./email";

/** Buzón que recibe el resumen de cada formulario. Se puede cambiar con NOTIFY_EMAIL. */
export const NOTIFY_EMAIL = (process.env.NOTIFY_EMAIL ?? "selfreelife@gmail.com").trim();

const es = getDict("es");
const when = (d = new Date()) =>
  new Intl.DateTimeFormat("es-ES", { dateStyle: "long", timeStyle: "short", timeZone: "Europe/Madrid" }).format(d);
const label = (map: Record<string, string>, v?: string | null) => (v ? (map[v] ?? v) : undefined);

export type QuoteSummary = {
  publicId: string;
  adminId?: number;
  lang: string;
  country: string;
  countryName?: string;
  region?: string | null;
  area: string;
  housingType?: string | null;
  energyKwhMonth?: number | null;
  installation?: string | null;
  budget?: number | null;
  currency?: string | null;
  name: string;
  email: string;
  phone?: string | null;
  message?: string | null;
  companies: string[];
  calcResultId?: string | null;
};

function quoteRows(q: QuoteSummary) {
  const project: EmailRow[] = [
    ["Área", label(Object.fromEntries(Object.entries(es.areas).map(([k, v]) => [k, v.title])), q.area)],
    ["País", q.countryName ? `${q.countryName} (${q.country})` : q.country],
    ["Región", q.region],
    ["Vivienda", label(es.quote.housingTypes, q.housingType)],
    ["Consumo eléctrico", q.energyKwhMonth ? `${q.energyKwhMonth} kWh/mes` : undefined],
    ["Instalación deseada", q.installation],
    ["Presupuesto aproximado", q.budget ? `${q.budget.toLocaleString("es-ES")} ${q.currency ?? ""}`.trim() : undefined],
  ];
  const contact: EmailRow[] = [
    ["Nombre", q.name],
    ["Email", q.email],
    ["Teléfono", q.phone],
    ["Idioma de la web", ({ es: "Español", en: "Inglés", de: "Alemán", fr: "Francés" } as Record<string, string>)[q.lang] ?? q.lang],
  ];
  return { project, contact };
}

/** Resumen para el buzón de Selfree. */
export async function notifyQuote(q: QuoteSummary) {
  const { project, contact } = quoteRows(q);
  const { html, text } = renderEmail({
    preheader: `${q.name} · ${q.countryName ?? q.country} · ${project[0][1] ?? q.area}`,
    kicker: "Nueva solicitud de presupuesto",
    title: `${q.name} quiere un presupuesto`,
    reference: q.publicId,
    intro: `Recibida el ${when()}.`,
    sections: [
      { title: "Proyecto", rows: project },
      { title: "Contacto", rows: contact },
      {
        title: "Envío",
        rows: [
          ["Empresas seleccionadas", q.companies.length ? q.companies.join(", ") : "Ninguna (queda guardada a la espera de empresas en su zona)"],
          ["Cálculo asociado", q.calcResultId ? `Sí (${q.calcResultId})` : "No"],
        ],
      },
    ],
    message: q.message ? { title: "Mensaje", text: q.message } : undefined,
    action: q.adminId ? { label: "Abrir en el panel", href: `${SITE_URL}/admin/quotes/${q.adminId}` } : undefined,
    note: "Responder a este correo escribe directamente al usuario. El usuario ha dado su consentimiento explícito para el tratamiento de sus datos.",
  });
  return sendEmail(NOTIFY_EMAIL, `Selfree · Presupuesto ${q.publicId} · ${q.name}`, text, q.email, html);
}

/** Correo que recibe cada empresa seleccionada por el usuario. */
export async function sendQuoteToCompany(to: string, companyName: string, q: QuoteSummary) {
  const { project, contact } = quoteRows(q);
  const { html, text } = renderEmail({
    preheader: `Solicitud de presupuesto ${q.publicId} desde Selfree`,
    kicker: "Solicitud de presupuesto",
    title: `Un usuario de Selfree quiere un presupuesto de ${companyName}`,
    reference: q.publicId,
    intro: "Puedes responder a este correo para contactar directamente con la persona.",
    sections: [
      { title: "Proyecto", rows: project },
      { title: "Contacto", rows: contact.slice(0, 3) },
    ],
    message: q.message ? { title: "Mensaje", text: q.message } : undefined,
    note: `El usuario ha dado su consentimiento explícito para compartir estos datos con ${companyName}, solo para preparar un presupuesto.`,
  });
  return sendEmail(to, `Selfree · Solicitud de presupuesto ${q.publicId}`, text, q.email, html);
}

export type ApplicationSummary = {
  companyName: string;
  contactName: string;
  email: string;
  phone?: string;
  website?: string;
  country: string;
  countryName?: string;
  categories: string[];
  interest: string;
  message?: string;
  lang: string;
};

export async function notifyCompanyApplication(a: ApplicationSummary) {
  const plan = es.forCompanies.plans.find((p) => p.id === a.interest)?.name ?? a.interest;
  const { html, text } = renderEmail({
    preheader: `${a.companyName} · ${plan} · ${a.countryName ?? a.country}`,
    kicker: "Nueva solicitud de empresa",
    title: `${a.companyName} quiere aparecer en Selfree`,
    intro: `Recibida el ${when()}.`,
    sections: [
      {
        title: "Empresa",
        rows: [
          ["Empresa", a.companyName],
          ["Interés", plan],
          ["País", a.countryName ? `${a.countryName} (${a.country})` : a.country],
          ["Categorías", a.categories.map((c) => es.companies.categories[c] ?? c).join(", ")],
          ["Web", a.website],
        ],
      },
      {
        title: "Contacto",
        rows: [
          ["Persona de contacto", a.contactName],
          ["Email", a.email],
          ["Teléfono", a.phone],
          ["Idioma de la web", ({ es: "Español", en: "Inglés", de: "Alemán", fr: "Francés" } as Record<string, string>)[a.lang] ?? a.lang],
        ],
      },
    ],
    message: a.message ? { title: "Sobre la empresa", text: a.message } : undefined,
    action: { label: "Ver solicitudes en el panel", href: `${SITE_URL}/admin/companies` },
    note: "Responder a este correo escribe directamente a la empresa.",
  });
  return sendEmail(NOTIFY_EMAIL, `Selfree · Empresa: ${a.companyName} (${plan})`, text, a.email, html);
}

// ── Boletín ─────────────────────────────────────────────────────────────
export type SubscriberSummary = { email: string; lang: string; interest?: string | null; token: string };

const LANG_NAME: Record<string, string> = { es: "Español", en: "Inglés", de: "Alemán", fr: "Francés" };

/** Aviso al buzón de Selfree con cada nueva suscripción. */
export async function notifyNewSubscriber(s: SubscriberSummary) {
  const { html, text } = renderEmail({
    preheader: `${s.email} · ${LANG_NAME[s.lang] ?? s.lang}`,
    kicker: "Nuevo suscriptor",
    title: "Alguien se ha suscrito al boletín",
    intro: `Recibido el ${when()}.`,
    sections: [{ title: "Suscriptor", rows: [["Email", s.email], ["Idioma", LANG_NAME[s.lang] ?? s.lang], ["Desde", s.interest && s.interest !== "newsletter" ? s.interest : "Formulario del boletín"]] }],
    note: "Dio su consentimiento expreso para recibir el boletín. Ya le hemos enviado el correo de bienvenida.",
  });
  return sendEmail(NOTIFY_EMAIL, `Selfree · Nuevo suscriptor: ${s.email}`, text, s.email, html);
}

const WELCOME: Record<string, { subject: string; kicker: string; title: string; intro: string; items: [string, string][]; cta: string; footer: string; unsub: string; listTitle: string; tagline: string }> = {
  es: {
    subject: "Bienvenido a Selfree",
    kicker: "Boletín de Selfree",
    title: "Ya estás suscrito",
    intro: "Gracias por apuntarte. Una vez al mes te enviaremos guías prácticas para depender menos del sistema: energía, agua, huerto, animales y casa. Sin spam.",
    listTitle: "Para empezar",
    items: [["Guías", "Paso a paso, sin teoría de relleno"], ["Calculadoras", "Placas y baterías, huevos, agua y siembra"], ["Productos", "Qué mirar antes de comprar"]],
    cta: "Ver las guías",
    footer: "Recibes este correo porque te suscribiste al boletín en selfreelife.com.",
    unsub: "Darme de baja",
    tagline: "Vive libre. Sé autosuficiente.",
  },
  en: {
    subject: "Welcome to Selfree",
    kicker: "Selfree newsletter",
    title: "You're subscribed",
    intro: "Thanks for signing up. Once a month we'll send you practical guides to rely less on the system: energy, water, gardening, animals and home. No spam.",
    listTitle: "To get started",
    items: [["Guides", "Step by step, no filler"], ["Calculators", "Solar and batteries, eggs, water and planting"], ["Products", "What to check before you buy"]],
    cta: "Read the guides",
    footer: "You're receiving this because you subscribed to the newsletter at selfreelife.com.",
    unsub: "Unsubscribe",
    tagline: "Live freely. Be self-sufficient.",
  },
  de: {
    subject: "Willkommen bei Selfree",
    kicker: "Selfree-Newsletter",
    title: "Du bist angemeldet",
    intro: "Danke für deine Anmeldung. Einmal im Monat schicken wir dir praktische Ratgeber, um unabhängiger zu leben: Energie, Wasser, Garten, Tiere und Haus. Kein Spam.",
    listTitle: "Zum Einstieg",
    items: [["Ratgeber", "Schritt für Schritt, ohne Füllstoff"], ["Rechner", "Solar und Batterien, Eier, Wasser und Aussaat"], ["Produkte", "Worauf du vor dem Kauf achten solltest"]],
    cta: "Zu den Ratgebern",
    footer: "Du erhältst diese E-Mail, weil du den Newsletter auf selfreelife.com abonniert hast.",
    unsub: "Abmelden",
    tagline: "Frei leben. Selbst versorgen.",
  },
  fr: {
    subject: "Bienvenue chez Selfree",
    kicker: "Newsletter Selfree",
    title: "Vous êtes inscrit",
    intro: "Merci de votre inscription. Une fois par mois, nous vous enverrons des guides pratiques pour moins dépendre du système : énergie, eau, potager, animaux et maison. Sans spam.",
    listTitle: "Pour commencer",
    items: [["Guides", "Pas à pas, sans remplissage"], ["Calculateurs", "Solaire et batteries, œufs, eau et semis"], ["Produits", "Ce qu'il faut vérifier avant d'acheter"]],
    cta: "Voir les guides",
    footer: "Vous recevez cet e-mail car vous vous êtes inscrit à la newsletter sur selfreelife.com.",
    unsub: "Se désinscrire",
    tagline: "Vivre libre. Être autonome.",
  },
};

/** Correo de bienvenida al suscriptor, en su idioma, con enlace de baja. */
export async function sendWelcome(s: SubscriberSummary, guidesPath: string) {
  const w = WELCOME[s.lang] ?? WELCOME.en;
  const { html, text } = renderEmail({
    lang: s.lang,
    preheader: w.intro.slice(0, 90),
    kicker: w.kicker,
    title: w.title,
    intro: w.intro,
    sections: [{ title: w.listTitle, rows: w.items }],
    action: { label: w.cta, href: `${SITE_URL}${guidesPath}` },
    footer: w.footer,
    tagline: w.tagline,
    unsubscribe: { label: w.unsub, href: `${SITE_URL}/api/unsubscribe?t=${encodeURIComponent(s.token)}` },
  });
  return sendEmail(s.email, w.subject, text, NOTIFY_EMAIL, html);
}
