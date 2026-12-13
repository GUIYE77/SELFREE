import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { countSince } from "@/lib/data";
import { AdminPage, Badge, Box, Stat, Table } from "@/components/admin";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string }> }) {
  await requirePermission("dashboard.view");
  const { denied } = await searchParams;
  const n = (q: { n: number } | undefined) => q?.n ?? 0;
  const newQuotes = n(db.select({ n: sql<number>`count(*)` }).from(schema.quoteRequests).where(eq(schema.quoteRequests.status, "new")).get());
  const pendingRecipients = n(db.select({ n: sql<number>`count(*)` }).from(schema.quoteRecipients).where(eq(schema.quoteRecipients.status, "pending")).get());
  const newApps = n(db.select({ n: sql<number>`count(*)` }).from(schema.companyApplications).where(eq(schema.companyApplications.status, "new")).get());
  const subs = n(db.select({ n: sql<number>`count(*)` }).from(schema.subscribers).get());
  const conv = db.select({ n: sql<number>`count(*)`, c: sql<number>`coalesce(sum(${schema.conversions.commission}),0)` }).from(schema.conversions).where(sql`${schema.conversions.createdAt} >= ${Date.now() - 30 * 86400_000}`).get();
  const countriesMissing = db.select().from(schema.countries).all().filter((c) => Object.keys(c.data).length === 0).length;
  const recent = db.select().from(schema.quoteRequests).orderBy(desc(schema.quoteRequests.createdAt)).limit(8).all();

  return (
    <AdminPage title="Panel" notice={denied ? "No tienes permiso para esa sección." : null}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Cálculos (30 días)" value={countSince("events", 30, "calc_complete")} href="/admin/stats" />
        <Stat label="Solicitudes nuevas" value={newQuotes} href="/admin/quotes" />
        <Stat label="Clics de afiliado (30 d)" value={countSince("clicks", 30)} href="/admin/stats" />
        <Stat label="Conversiones (30 d)" value={`${conv?.n ?? 0}`} href="/admin/stats" />
        <Stat label="Envíos pendientes" value={pendingRecipients} href="/admin/quotes" />
        <Stat label="Solicitudes de empresas" value={newApps} href="/admin/companies" />
        <Stat label="Suscriptores" value={subs} />
        <Stat label="Países sin datos" value={countriesMissing} href="/admin/countries" />
      </div>
      {countriesMissing > 0 && (
        <p className="mt-6 rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {countriesMissing} países no tienen datos de referencia: la calculadora pedirá todos los valores al usuario. <Link href="/admin/countries" className="font-semibold underline">Cargar datos con fuentes →</Link>
        </p>
      )}
      <Box title="Últimas solicitudes de presupuesto" className="mt-8">
        <Table
          head={["Ref.", "Fecha", "Área", "País", "Contacto", "Estado"]}
          rows={recent.map((q) => [
            <Link key="r" href={`/admin/quotes/${q.id}`} className="font-semibold text-forest underline">{q.publicId}</Link>,
            q.createdAt.toLocaleString("es-ES"),
            q.area,
            `${q.country}${q.region ? " · " + q.region : ""}`,
            q.name,
            <Badge key="s" tone={q.status === "new" ? "amber" : q.status === "forwarded" ? "green" : "sand"}>{q.status}</Badge>,
          ])}
        />
      </Box>
    </AdminPage>
  );
}
