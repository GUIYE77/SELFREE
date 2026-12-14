import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { emailConfigured } from "@/lib/email";
import { AdminPage, Box, Sel } from "@/components/admin";
import { resendPending, updateQuote } from "../../../actions";

export default async function QuoteDetail({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("quotes.manage");
  const { id } = await params;
  const q = db.select().from(schema.quoteRequests).where(eq(schema.quoteRequests.id, Number(id))).get();
  if (!q) notFound();
  const recips = db.select({ r: schema.quoteRecipients, c: schema.companies }).from(schema.quoteRecipients)
    .innerJoin(schema.companies, eq(schema.companies.id, schema.quoteRecipients.companyId)).where(eq(schema.quoteRecipients.quoteId, q.id)).all();
  const fields: [string, React.ReactNode][] = [
    ["Fecha", q.createdAt.toLocaleString("es-ES")], ["Idioma", q.lang], ["Área", q.area], ["País / región", `${q.country}${q.region ? " · " + q.region : ""}`],
    ["Vivienda", q.housingType], ["Consumo", q.energyKwhMonth ? `${q.energyKwhMonth} kWh/mes` : null], ["Instalación deseada", q.installation],
    ["Presupuesto", q.budget ? `${q.budget} ${q.currency ?? ""}` : null], ["Nombre", q.name], ["Email", <a key="e" href={`mailto:${q.email}`} className="underline">{q.email}</a>],
    ["Teléfono", q.phone], ["Mensaje", q.message],
    ["Informe de calculadora", q.calcResultId ? <Link key="c" href={`/${q.lang}/calculator?r=${q.calcResultId}`} target="_blank" className="underline">{q.calcResultId}</Link> : null],
  ];
  return (
    <AdminPage title={`Solicitud ${q.publicId}`}>
      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <Box title="Datos">
          <dl className="divide-y divide-sand-200 text-sm">
            {fields.filter(([, v]) => v).map(([k, v]) => (
              <div key={k} className="grid grid-cols-[160px_1fr] gap-3 py-2"><dt className="text-ink-muted">{k}</dt><dd className="whitespace-pre-line">{v}</dd></div>
            ))}
          </dl>
          <div className="mt-5 rounded-xl bg-sand p-4 text-xs">
            <p className="font-semibold">Consentimiento registrado ({q.consentAt.toLocaleString("es-ES")})</p>
            <p className="mt-1 text-ink-muted">{q.consentText}</p>
          </div>
        </Box>
        <form action={updateQuote}>
          <input type="hidden" name="id" value={q.id} />
          <Box title="Seguimiento">
            <Sel label="Estado de la solicitud" name="status" defaultValue={q.status} options={[["new", "Nueva"], ["forwarded", "Enviada"], ["closed", "Cerrada"], ["spam", "Spam"]]} />
            <h3 className="mt-6 text-sm font-bold">Empresas destinatarias</h3>
            {recips.length === 0 && <p className="mt-2 text-sm text-ink-muted">El usuario no seleccionó empresas (sin empresas disponibles). Consentimiento: solo contacto de Selfree.</p>}
            <div className="mt-3 space-y-4">
              {recips.map(({ r, c }) => (
                <div key={r.id} className="rounded-xl border border-sand-300 p-3">
                  <p className="font-semibold">{c.name} <span className="text-xs font-normal text-ink-muted">{c.email}</span></p>
                  <p className="text-xs text-ink-muted">{r.sentAt ? `Enviado ${r.sentAt.toLocaleString("es-ES")}` : "No enviado"}</p>
                  <select name={`recipient_${r.id}`} defaultValue={r.status} className="input mt-2 !py-1.5 text-sm">
                    {["pending", "sent", "failed", "contacted", "won", "lost"].map((s) => <option key={s}>{s}</option>)}
                  </select>
                  <textarea name={`notes_${r.id}`} defaultValue={r.notes ?? ""} rows={2} placeholder="Notas internas" className="input mt-2 text-sm" />
                </div>
              ))}
            </div>
            <button className="btn-primary mt-5 w-full">Guardar seguimiento</button>
          </Box>
        </form>
      </div>
      {recips.some(({ r }) => r.status === "pending" || r.status === "failed") && (
        <form action={resendPending} className="mt-6">
          <input type="hidden" name="id" value={q.id} />
          <button className="btn-secondary" disabled={!emailConfigured()}>Reenviar a empresas pendientes</button>
          {!emailConfigured() && <span className="ml-3 text-xs text-amber-800">Configura BREVO_API_KEY (o SMTP) para enviar emails.</span>}
        </form>
      )}
    </AdminPage>
  );
}
