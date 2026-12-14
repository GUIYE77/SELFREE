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
