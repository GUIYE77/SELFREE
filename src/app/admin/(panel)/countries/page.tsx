import Link from "next/link";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { COUNTRY_DATA_KEYS } from "@/lib/calc/params";
import { AdminPage, Badge, Table } from "@/components/admin";

export default async function Countries({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("countries.manage");
  const { saved } = await searchParams;
  const rows = db.select().from(schema.countries).orderBy(schema.countries.nameEs).all();
  const total = COUNTRY_DATA_KEYS.length;
  return (
    <AdminPage title="Datos por país" notice={saved ? `Guardado: ${saved}` : null} action={<Link href="/admin/countries/new" className="btn-primary">+ Añadir país</Link>}>
      <p className="mb-4 max-w-3xl text-sm text-ink-muted">
        Cada dato necesita valor, estado (verificado / estimación) y fuente. Los datos que falten se pedirán al usuario en la calculadora. Nunca introduzcas valores sin fuente.
      </p>
      <Table
        head={["País", "Moneda", "Regiones", "Datos cargados", "Verificados", "Actualizado", "Estado"]}
        rows={rows.map((c) => {
          const vals = Object.values(c.data).filter((d) => d && d.value !== null);
          const ver = vals.filter((d) => d!.status === "verified").length;
          return [
            <Link key="n" href={`/admin/countries/${c.code}`} className="font-semibold text-forest hover:underline">{c.code} · {c.nameEs}</Link>,
            c.currency,
            c.regions.length,
            <Badge key="d" tone={vals.length === 0 ? "rose" : vals.length < total ? "amber" : "green"}>{vals.length}/{total}</Badge>,
            ver,
            c.updatedAt.toLocaleDateString("es-ES"),
            c.active ? <Badge key="a" tone="green">activo</Badge> : <Badge key="a">inactivo</Badge>,
          ];
        })}
      />
    </AdminPage>
  );
}
