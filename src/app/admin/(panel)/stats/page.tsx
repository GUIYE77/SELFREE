import { desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { AdminPage, Box, Table } from "@/components/admin";

export default async function Stats({ searchParams }: { searchParams: Promise<{ days?: string }> }) {
  await requirePermission("stats.view");
  const days = Math.min(365, Math.max(1, Number((await searchParams).days) || 30));
  const since = Date.now() - days * 86400_000;
  const ev = db.select({ type: schema.events.type, n: sql<number>`count(*)` }).from(schema.events).where(sql`${schema.events.createdAt} >= ${since}`).groupBy(schema.events.type).all();
  const byCountry = db.select({ c: schema.events.country, n: sql<number>`count(*)` }).from(schema.events)
    .where(sql`${schema.events.type} = 'calc_complete' and ${schema.events.createdAt} >= ${since}`).groupBy(schema.events.country).orderBy(desc(sql`count(*)`)).limit(15).all();
  const daily = db.select({ d: sql<string>`date(${schema.events.createdAt}/1000, 'unixepoch')`, n: sql<number>`count(*)` }).from(schema.events)
    .where(sql`${schema.events.type} = 'calc_complete' and ${schema.events.createdAt} >= ${since}`).groupBy(sql`1`).orderBy(sql`1`).all();
  const clicks = db.select({ name: schema.products.nameEs, net: schema.products.affiliateNetwork, n: sql<number>`count(${schema.clicks.id})` })
    .from(schema.clicks).innerJoin(schema.products, eq(schema.products.id, schema.clicks.productId))
    .where(sql`${schema.clicks.createdAt} >= ${since}`).groupBy(schema.products.id).orderBy(desc(sql`count(${schema.clicks.id})`)).limit(20).all();
  const conv = db.select().from(schema.conversions).where(sql`${schema.conversions.createdAt} >= ${since}`).orderBy(desc(schema.conversions.createdAt)).limit(50).all();
  const recips = db.select({ s: schema.quoteRecipients.status, n: sql<number>`count(*)` }).from(schema.quoteRecipients).groupBy(schema.quoteRecipients.status).all();
  const max = Math.max(1, ...daily.map((x) => x.n));
  const totalClicks = clicks.reduce((a, b) => a + b.n, 0);

  return (
    <AdminPage title={`Estadísticas · últimos ${days} días`} action={
      <form className="flex gap-2"><select name="days" defaultValue={String(days)} className="input !py-1.5">{[7, 30, 90, 365].map((d) => <option key={d} value={d}>{d} días</option>)}</select><button className="btn-secondary !py-1.5">Ver</button></form>
    }>
      <div className="grid gap-6 lg:grid-cols-2">
        <Box title="Eventos">
          <Table head={["Evento", "Total"]} rows={ev.map((e) => [e.type, e.n])} />
        </Box>
        <Box title="Cálculos completados por día">
          {daily.length === 0 ? <p className="text-sm text-ink-muted">Sin datos.</p> : (
            <div className="flex h-40 items-end gap-[2px]" role="img" aria-label="Cálculos por día">
              {daily.map((x) => (
                <div key={x.d} title={`${x.d}: ${x.n}`} className="flex-1 rounded-t-[3px] bg-forest hover:bg-leaf" style={{ height: `${(x.n / max) * 100}%` }} />
              ))}
            </div>
          )}
          <p className="mt-2 text-xs text-ink-muted">Pasa el ratón por cada barra para ver el valor.</p>
        </Box>
        <Box title="Cálculos por país">
          <Table head={["País", "Cálculos"]} rows={byCountry.map((r) => [r.c ?? "—", r.n])} />
        </Box>
        <Box title="Estado de envíos a empresas (histórico)">
          <Table head={["Estado", "Total"]} rows={recips.map((r) => [r.s, r.n])} />
        </Box>
        <Box title={`Clics de afiliado (${totalClicks})`}>
          <Table head={["Producto", "Red", "Clics"]} rows={clicks.map((c) => [c.name, c.net ?? "—", c.n])} />
        </Box>
        <Box title="Conversiones (postback)">
          <Table head={["Fecha", "Red", "Importe", "Comisión", "Clic"]} rows={conv.map((c) => [c.createdAt.toLocaleDateString("es-ES"), c.network, c.amount ?? "—", c.commission !== null ? `${c.commission} ${c.currency ?? ""}` : "—", c.clickId ?? "—"])} />
        </Box>
      </div>
      <p className="mt-6 text-xs text-ink-muted">Analítica propia sin cookies. GA4/Plausible pueden activarse con variables de entorno (solo tras consentimiento).</p>
    </AdminPage>
  );
}
