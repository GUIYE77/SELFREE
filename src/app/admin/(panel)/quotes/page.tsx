import Link from "next/link";
import { desc, eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { AdminPage, Badge, Table } from "@/components/admin";

const STATUSES = ["new", "forwarded", "closed", "spam"] as const;

export default async function Quotes({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  await requirePermission("quotes.manage");
  const { status } = await searchParams;
  const st = STATUSES.find((s) => s === status);
  const q = db.select().from(schema.quoteRequests);
  const rows = (st ? q.where(eq(schema.quoteRequests.status, st)) : q).orderBy(desc(schema.quoteRequests.createdAt)).limit(200).all();
  const recips = db.select({ quoteId: schema.quoteRecipients.quoteId, status: schema.quoteRecipients.status, name: schema.companies.name })
    .from(schema.quoteRecipients).innerJoin(schema.companies, eq(schema.companies.id, schema.quoteRecipients.companyId)).all();
  return (
    <AdminPage title="Solicitudes de presupuesto">
      <div className="mb-4 flex flex-wrap gap-2 text-sm">
        <Link href="/admin/quotes" className={`chip !px-3 !py-1 ${!st ? "bg-forest text-white" : "bg-white"}`}>Todas</Link>
        {STATUSES.map((s) => <Link key={s} href={`/admin/quotes?status=${s}`} className={`chip !px-3 !py-1 ${st === s ? "bg-forest text-white" : "bg-white"}`}>{s}</Link>)}
      </div>
      <Table
        head={["Ref.", "Fecha", "Área", "País / región", "Contacto", "Empresas destinatarias", "Estado"]}
        rows={rows.map((r) => [
          <Link key="r" href={`/admin/quotes/${r.id}`} className="font-semibold text-forest underline">{r.publicId}</Link>,
          r.createdAt.toLocaleString("es-ES"),
          r.area,
          `${r.country}${r.region ? " · " + r.region : ""}`,
          <span key="c">{r.name}<br /><span className="text-xs text-ink-muted">{r.email}</span></span>,
          <span key="e" className="text-xs">{recips.filter((x) => x.quoteId === r.id).map((x) => `${x.name} (${x.status})`).join(", ") || "—"}</span>,
          <Badge key="s" tone={r.status === "new" ? "amber" : r.status === "forwarded" ? "green" : r.status === "spam" ? "rose" : "sand"}>{r.status}</Badge>,
        ])}
      />
    </AdminPage>
  );
}
