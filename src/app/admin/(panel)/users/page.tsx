import Link from "next/link";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { PERMISSIONS } from "@/lib/auth/permissions";
import { AdminPage, Badge, Box, Table } from "@/components/admin";

export default async function Users({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("users.manage");
  const { saved } = await searchParams;
  const rows = db.select().from(schema.users).all();
  return (
    <AdminPage title="Usuarios y roles" notice={saved ? "Guardado." : null} action={<Link href="/admin/users/new" className="btn-primary">+ Nuevo usuario</Link>}>
      <Table head={["Nombre", "Email", "Rol", "Último acceso", "Estado"]} rows={rows.map((u) => [
        <Link key="n" href={`/admin/users/${u.id}`} className="font-semibold text-forest hover:underline">{u.name}</Link>, u.email, u.role,
        u.lastLoginAt?.toLocaleString("es-ES") ?? "—", u.active ? <Badge key="a" tone="green">activo</Badge> : <Badge key="a" tone="rose">desactivado</Badge>,
      ])} />
      <Box title="Permisos por rol" className="mt-8">
        <Table head={["Permiso", "admin", "editor", "sales"]} rows={Object.entries(PERMISSIONS).map(([p, roles]) => [p, ...(["admin", "editor", "sales"] as const).map((r) => ((roles as readonly string[]).includes(r) ? "✓" : ""))])} />
      </Box>
    </AdminPage>
  );
}
