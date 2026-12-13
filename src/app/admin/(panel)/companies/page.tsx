import Link from "next/link";
import { desc } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { activeTier } from "@/lib/data";
import { AdminPage, Badge, Box, Table } from "@/components/admin";
import { setApplicationStatus } from "../../actions";

export default async function Companies({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("companies.manage");
  const { saved } = await searchParams;
  const rows = db.select().from(schema.companies).orderBy(schema.companies.name).all();
  const apps = db.select().from(schema.companyApplications).orderBy(desc(schema.companyApplications.createdAt)).limit(50).all();
  return (
    <AdminPage title="Empresas y patrocinios" notice={saved ? "Guardado." : null} action={<Link href="/admin/companies/new" className="btn-primary">+ Nueva empresa</Link>}>
      <Table
        head={["Empresa", "Países", "Categorías", "Patrocinio", "Solicitudes", "Estado"]}
        empty="Aún no hay empresas. Añade empresas reales o aprueba solicitudes."
        rows={rows.map((c) => {
          const t = activeTier(c);
          return [
            <Link key="n" href={`/admin/companies/${c.id}`} className="font-semibold text-forest hover:underline">{c.name}</Link>,
            c.countries.join(", ") || "Todos",
            <span key="c" className="text-xs">{c.categories.join(", ")}</span>,
            t !== "none" ? <Badge key="t" tone="amber">{t}{c.sponsorUntil ? ` · hasta ${c.sponsorUntil.toLocaleDateString("es-ES")}` : ""}</Badge> : c.sponsorTier !== "none" ? <Badge key="t" tone="rose">caducado</Badge> : "—",
            c.acceptsQuotes && c.email ? <Badge key="q" tone="green">sí</Badge> : <Badge key="q">no</Badge>,
            <span key="s" className="flex gap-1">{c.active ? <Badge tone="green">publicada</Badge> : <Badge tone="rose">oculta</Badge>}{c.verified && <Badge tone="sky">verificada</Badge>}</span>,
          ];
        })}
      />
      <Box title="Solicitudes de empresas (Para empresas)" className="mt-8">
        <Table
          head={["Fecha", "Empresa", "Contacto", "País / interés", "Mensaje", "Estado"]}
          rows={apps.map((a) => [
            a.createdAt.toLocaleDateString("es-ES"),
            <span key="n"><b>{a.companyName}</b><br /><span className="text-xs">{a.website}</span></span>,
            <span key="c">{a.contactName}<br /><a className="text-xs underline" href={`mailto:${a.email}`}>{a.email}</a> {a.phone}</span>,
            `${a.country} · ${a.interest}`,
            <span key="m" className="line-clamp-3 max-w-xs text-xs">{a.message}</span>,
            <form key="f" action={setApplicationStatus} className="flex items-center gap-1">
              <input type="hidden" name="id" value={a.id} />
              <select name="status" defaultValue={a.status} className="input !py-1 !text-xs">
                {["new", "contacted", "approved", "rejected"].map((s) => <option key={s}>{s}</option>)}
              </select>
              <button className="btn-secondary !px-3 !py-1 text-xs">OK</button>
            </form>,
          ])}
        />
        <p className="mt-3 text-xs text-ink-muted">Al aprobar se crea una ficha oculta con los datos de la solicitud para que la completes y publiques.</p>
      </Box>
    </AdminPage>
  );
}
