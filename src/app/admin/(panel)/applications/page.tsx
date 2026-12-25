import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import es from "@/lib/i18n/dictionaries/es";
import { AdminPage, Badge, Box } from "@/components/admin";
import { deleteApplication, setApplicationStatus } from "../../actions";

const STATUSES = [
  ["new", "Nueva"],
  ["contacted", "Contactada"],
  ["approved", "Aprobada"],
  ["rejected", "Rechazada"],
] as const;
const TONE = { new: "amber", contacted: "sky", approved: "green", rejected: "rose" } as const;
const INTEREST: Record<string, string> = { listing: "Ficha en el directorio", featured: "Patrocinador destacado", category: "Patrocinio de categoría", main: "Patrocinador principal" };

export default async function Applications({ searchParams }: { searchParams: Promise<{ status?: string; deleted?: string }> }) {
  await requirePermission("companies.manage");
  const { status, deleted } = await searchParams;
  const st = STATUSES.find(([s]) => s === status)?.[0];
  const q = db.select().from(schema.companyApplications);
  const rows = (st ? q.where(eq(schema.companyApplications.status, st)) : q).orderBy(desc(schema.companyApplications.createdAt)).limit(300).all();
  const all = db.select({ s: schema.companyApplications.status }).from(schema.companyApplications).all();
  const n = (s?: string) => all.filter((r) => !s || r.s === s).length;
  const cat = es.companies.categories as Record<string, string>;
  return (
    <AdminPage title="Solicitudes de empresas" notice={deleted ? "Solicitud eliminada." : null}>
      <p className="-mt-2 mb-4 text-sm text-ink-muted">Empresas que han rellenado el formulario «Para empresas». También te llegan por correo a {process.env.NOTIFY_EMAIL || "selfreelife@gmail.com"}.</p>
      <div className="mb-5 flex flex-wrap gap-2 text-sm">
        <Link href="/admin/applications" className={`chip !px-3 !py-1 ${!st ? "bg-forest text-white" : "bg-white"}`}>Todas ({n()})</Link>
        {STATUSES.map(([s, l]) => (
          <Link key={s} href={`/admin/applications?status=${s}`} className={`chip !px-3 !py-1 ${st === s ? "bg-forest text-white" : "bg-white"}`}>{l} ({n(s)})</Link>
        ))}
      </div>
      {rows.length === 0 && <Box><p className="text-sm text-ink-muted">No hay solicitudes{st ? " con este estado" : " todavía"}.</p></Box>}
      <div className="space-y-4">
        {rows.map((a) => (
          <Box key={a.id}>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-lg font-bold text-forest">{a.companyName}</h2>
                <p className="text-xs text-ink-muted">{a.createdAt.toLocaleString("es-ES")} · {a.country}</p>
              </div>
              <Badge tone={TONE[a.status]}>{STATUSES.find(([s]) => s === a.status)?.[1]}</Badge>
            </div>
            <dl className="mt-4 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
              <div><dt className="label">Contacto</dt><dd>{a.contactName}</dd></div>
              <div><dt className="label">Email</dt><dd><a className="text-forest underline" href={`mailto:${a.email}?subject=${encodeURIComponent("Selfree: tu solicitud")}`}>{a.email}</a></dd></div>
              {a.phone && <div><dt className="label">Teléfono</dt><dd>{a.phone}</dd></div>}
              {a.website && <div><dt className="label">Web</dt><dd><a className="text-forest underline" href={/^https?:\/\//.test(a.website) ? a.website : `https://${a.website}`} target="_blank" rel="noreferrer noopener">{a.website}</a></dd></div>}
              <div><dt className="label">Interés</dt><dd>{INTEREST[a.interest ?? ""] ?? a.interest ?? "—"}</dd></div>
              <div className="sm:col-span-2"><dt className="label">Categorías</dt><dd className="mt-1 flex flex-wrap gap-1">{a.categories.length ? a.categories.map((c) => <span key={c} className="chip !px-2 !py-0.5 bg-sand text-xs">{cat[c] ?? c}</span>) : "—"}</dd></div>
              {a.message && <div className="sm:col-span-2"><dt className="label">Mensaje</dt><dd className="whitespace-pre-wrap">{a.message}</dd></div>}
            </dl>
            <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-sand-200 pt-4">
              <form action={setApplicationStatus} className="flex items-center gap-2">
                <input type="hidden" name="id" value={a.id} />
                <input type="hidden" name="back" value="/admin/applications" />
                <select name="status" defaultValue={a.status} className="input !py-1.5 !text-sm" aria-label="Estado">
                  {STATUSES.map(([s, l]) => <option key={s} value={s}>{l}</option>)}
                </select>
                <button className="btn-secondary !px-3 !py-1.5 text-sm">Cambiar estado</button>
              </form>
              <form action={deleteApplication}>
                <input type="hidden" name="id" value={a.id} />
                <button className="text-sm font-semibold text-rose-700 hover:underline">Eliminar</button>
              </form>
            </div>
          </Box>
        ))}
      </div>
      <p className="mt-4 text-xs text-ink-muted">Al marcar «Aprobada» se crea una ficha oculta con estos datos en Empresas y patrocinios, para que la completes y publiques.</p>
    </AdminPage>
  );
}
