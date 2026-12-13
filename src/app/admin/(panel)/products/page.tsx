import Link from "next/link";
import { sql } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { AdminPage, Badge, Table } from "@/components/admin";

export default async function Products({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("products.manage");
  const { saved } = await searchParams;
  const rows = db.select().from(schema.products).orderBy(schema.products.area, schema.products.kind).all();
  const clicks = Object.fromEntries(
    db.select({ id: schema.clicks.productId, n: sql<number>`count(*)` }).from(schema.clicks).groupBy(schema.clicks.productId).all().map((r) => [r.id, r.n]),
  );
  return (
    <AdminPage title="Productos y afiliación" notice={saved ? "Guardado." : null} action={<Link href="/admin/products/new" className="btn-primary">+ Nuevo producto</Link>}>
      <Table
        head={["Producto", "Área / tipo", "Precio", "Afiliación", "Clics", "Estado"]}
        rows={rows.map((p) => [
          <Link key="n" href={`/admin/products/${p.id}`} className="font-semibold text-forest hover:underline">{p.nameEs}</Link>,
          `${p.area} · ${p.kind}`,
          p.price !== null ? <span key="p">{p.price} {p.currency}<br /><span className="text-xs text-ink-muted">{p.priceSource}</span></span> : <span key="p" className="text-xs text-ink-muted">—</span>,
          p.affiliateUrl ? <Badge key="a" tone="green">{p.affiliateNetwork ?? "link"}</Badge> : <Badge key="a">sin enlace</Badge>,
          clicks[p.id] ?? 0,
          <span key="s" className="flex gap-1">{p.active ? <Badge tone="green">activo</Badge> : <Badge tone="rose">inactivo</Badge>}{p.featured && <Badge tone="amber">destacado</Badge>}{p.isGeneric && <Badge tone="sky">genérico</Badge>}</span>,
        ])}
      />
    </AdminPage>
  );
}
