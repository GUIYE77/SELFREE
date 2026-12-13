import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { getDict } from "@/lib/i18n";
import { AdminPage, Box, Check, F, Sel } from "@/components/admin";
import { saveProduct } from "../../../actions";

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("products.manage");
  const { id } = await params;
  const p = id === "new" ? null : db.select().from(schema.products).where(eq(schema.products.id, Number(id))).get();
  if (id !== "new" && !p) notFound();
  const kinds = getDict("es").products.kinds;
  const j = (a?: string[]) => (a ?? []).join("\n");
  return (
    <AdminPage title={p ? `Editar: ${p.nameEs}` : "Nuevo producto"}>
      <form action={saveProduct} className="space-y-6">
        {p && <input type="hidden" name="id" value={p.id} />}
        <Box title="General">
          <div className="grid gap-4 sm:grid-cols-3">
            <Sel label="Área" name="area" defaultValue={p?.area ?? "energy"} options={[["energy", "Energía"], ["water", "Agua"], ["food", "Alimentación"], ["housing", "Vivienda"]]} />
            <Sel label="Tipo (usado por las recomendaciones)" name="kind" defaultValue={p?.kind} options={Object.entries(kinds)} />
            <F label="Slug" name="slug" defaultValue={p?.slug} />
            <F label="Marca" name="brand" defaultValue={p?.brand} />
            <F label="Imagen (URL con licencia)" name="imageUrl" defaultValue={p?.imageUrl} className="sm:col-span-2" />
            <F label="Mercados (códigos ISO, coma; vacío = todos)" name="markets" defaultValue={p?.markets.join(", ")} />
            <div className="flex flex-wrap items-end gap-5 sm:col-span-2">
              <Check label="Activo" name="active" defaultChecked={p?.active ?? true} />
              <Check label="Destacado" name="featured" defaultChecked={p?.featured} />
              <Check label="Ficha genérica (tipo de producto, no modelo concreto)" name="isGeneric" defaultChecked={p?.isGeneric ?? true} />
            </div>
          </div>
        </Box>
        <div className="grid gap-6 lg:grid-cols-2">
          {(["Es", "En"] as const).map((L) => (
            <Box key={L} title={L === "Es" ? "Español" : "English"}>
              <div className="space-y-4">
                <F label="Nombre" name={`name${L}`} defaultValue={p?.[`name${L}`]} required />
                <F label="Descripción" name={`desc${L}`} defaultValue={p?.[`desc${L}`]} rows={3} />
                <F label="Características (una por línea)" name={`features${L}`} defaultValue={j(p?.[`features${L}`])} rows={4} />
                <F label="Ventajas (una por línea)" name={`pros${L}`} defaultValue={j(p?.[`pros${L}`])} rows={4} />
                <F label="Desventajas (una por línea)" name={`cons${L}`} defaultValue={j(p?.[`cons${L}`])} rows={4} />
              </div>
            </Box>
          ))}
        </div>
        <Box title="Datos comerciales (solo de fuentes autorizadas)">
          <p className="mb-4 text-xs text-ink-muted">No introduzcas precios estimados. Cada precio requiere su fuente (p. ej. «Amazon PA-API», «Tarifa del distribuidor X») y fecha; se muestran al usuario.</p>
          <div className="grid gap-4 sm:grid-cols-4">
            <F label="Precio" name="price" type="number" defaultValue={p?.price} />
            <F label="Moneda (ISO)" name="currency" defaultValue={p?.currency} placeholder="EUR" />
            <F label="Fuente del precio" name="priceSource" defaultValue={p?.priceSource} />
            <F label="Fecha del precio" name="priceUpdatedAt" type="date" defaultValue={p?.priceUpdatedAt?.toISOString().slice(0, 10)} />
            <F label="Enlace de afiliación" name="affiliateUrl" defaultValue={p?.affiliateUrl} className="sm:col-span-2" />
            <Sel label="Red" name="affiliateNetwork" defaultValue={p?.affiliateNetwork} options={[["", "—"], ["amazon", "Amazon Associates"], ["awin", "Awin"], ["cj", "CJ"], ["impact", "Impact"], ["direct", "Acuerdo directo"]]} />
            <F label="ID externo (ASIN, SKU…)" name="externalId" defaultValue={p?.externalId} />
          </div>
        </Box>
        <button className="btn-primary">Guardar producto</button>
      </form>
    </AdminPage>
  );
}
