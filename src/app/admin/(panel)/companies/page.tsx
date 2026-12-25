import Link from "next/link";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { activeTier } from "@/lib/data";
import { AdminPage, Badge, Table } from "@/components/admin";

export default async function Companies({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("companies.manage");
  const { saved } = await searchParams;
  const rows = db.select().from(schema.companies).orderBy(schema.companies.name).all();
  const newApps = db.select({ s: schema.companyApplications.status }).from(schema.companyApplications).all().filter((a) => a.s === "new").length;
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
      <p className="mt-6 text-sm text-ink-muted">Las solicitudes del formulario «Para empresas» están en <Link href="/admin/applications" className="font-semibold text-forest underline">Solicitudes de empresas</Link>{newApps > 0 ? ` (${newApps} nuevas)` : ""}.</p>
    </AdminPage>
  );
}
