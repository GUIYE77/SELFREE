import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { AdminPage, Box, Check, F, Sel } from "@/components/admin";
import { saveUser } from "../../../actions";

export default async function EditUser({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("users.manage");
  const { id } = await params;
  const u = id === "new" ? null : db.select().from(schema.users).where(eq(schema.users.id, Number(id))).get();
  if (id !== "new" && !u) notFound();
  return (
    <AdminPage title={u ? `Usuario: ${u.name}` : "Nuevo usuario"}>
      <form action={saveUser} className="max-w-xl">
        {u && <input type="hidden" name="id" value={u.id} />}
        <Box>
          <div className="space-y-4">
            <F label="Nombre" name="name" defaultValue={u?.name} required />
            {u ? <p className="text-sm">Email: <b>{u.email}</b></p> : <F label="Email" name="email" type="email" required />}
            <Sel label="Rol" name="role" defaultValue={u?.role ?? "editor"} options={[["admin", "Administrador (todo)"], ["editor", "Editor (contenido, productos, datos)"], ["sales", "Comercial (empresas, patrocinios, solicitudes)"]]} />
            <F label={u ? "Nueva contraseña (vacío = no cambiar)" : "Contraseña"} name="password" type="password" help="Mínimo 12 caracteres." />
            <Check label="Activo" name="active" defaultChecked={u?.active ?? true} />
            <button className="btn-primary">Guardar</button>
          </div>
        </Box>
      </form>
    </AdminPage>
  );
}
