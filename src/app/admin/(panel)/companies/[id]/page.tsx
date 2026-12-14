import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { COMPANY_CATEGORIES } from "@/lib/db/schema";
import { getDict } from "@/lib/i18n";
import { AdminPage, Box, Check, F, Sel } from "@/components/admin";
import { saveCompany } from "../../../actions";

export default async function EditCompany({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("companies.manage");
  const { id } = await params;
  const c = id === "new" ? null : db.select().from(schema.companies).where(eq(schema.companies.id, Number(id))).get();
  if (id !== "new" && !c) notFound();
  const cats = getDict("es").companies.categories;
  return (
    <AdminPage title={c ? `Editar: ${c.name}` : "Nueva empresa"}>
      <form action={saveCompany} className="space-y-6">
        {c && <input type="hidden" name="id" value={c.id} />}
        <Box title="Ficha">
          <div className="grid gap-4 sm:grid-cols-3">
            <F label="Nombre" name="name" defaultValue={c?.name} required />
            <F label="Slug" name="slug" defaultValue={c?.slug} />
            <F label="Logotipo (URL)" name="logoUrl" defaultValue={c?.logoUrl} />
            <F label="Web" name="website" defaultValue={c?.website} />
            <F label="Email (recibe las solicitudes)" name="email" type="email" defaultValue={c?.email} />
            <F label="Teléfono" name="phone" defaultValue={c?.phone} />
            <F label="Dirección" name="address" defaultValue={c?.address} className="sm:col-span-3" />
            <F label="Países (ISO, coma; vacío = todos)" name="countries" defaultValue={c?.countries.join(", ")} />
            <F label="Regiones de servicio (coma)" name="regions" defaultValue={c?.regions.join(", ")} className="sm:col-span-2" />
          </div>
          <fieldset className="mt-5">
            <legend className="label">Categorías</legend>
            <div className="grid gap-2 sm:grid-cols-4">
              {COMPANY_CATEGORIES.map((k) => <Check key={k} label={cats[k]} name="categories" value={k} defaultChecked={c?.categories.includes(k)} />)}
            </div>
          </fieldset>
        </Box>
        <div className="grid gap-6 lg:grid-cols-2">
          <Box title="Español">
            <div className="space-y-4">
              <F label="Descripción" name="descEs" defaultValue={c?.descEs} rows={5} />
              <F label="Productos y servicios (uno por línea)" name="servicesEs" defaultValue={c?.servicesEs.join("\n")} rows={4} />
            </div>
          </Box>
          <Box title="English">
            <div className="space-y-4">
              <F label="Description" name="descEn" defaultValue={c?.descEn} rows={5} />
              <F label="Products & services (one per line)" name="servicesEn" defaultValue={c?.servicesEn.join("\n")} rows={4} />
            </div>
          </Box>
        </div>
        <Box title="Patrocinio y acuerdo comercial">
          <div className="grid gap-4 sm:grid-cols-4">
            <Sel label="Nivel" name="sponsorTier" defaultValue={c?.sponsorTier ?? "none"} options={[["none", "Sin patrocinio"], ["featured", "Destacada"], ["category", "Patrocinador de categoría"], ["main", "Patrocinador principal"]]} />
            <Sel label="Categoría patrocinada" name="sponsorCategory" defaultValue={c?.sponsorCategory} options={[["", "—"], ...COMPANY_CATEGORIES.map((k) => [k, cats[k]] as [string, string])]} />
            <F label="Patrocinio hasta" name="sponsorUntil" type="date" defaultValue={c?.sponsorUntil?.toISOString().slice(0, 10)} />
            <F label="Modelo de acuerdo (interno)" name="dealModel" defaultValue={c?.dealModel} placeholder="por contacto / por venta / cuota" />
          </div>
          <div className="mt-5 flex flex-wrap gap-6">
            <Check label="Publicada" name="active" defaultChecked={c?.active ?? false} />
            <Check label="Verificada por Selfree" name="verified" defaultChecked={c?.verified} />
            <Check label="Acepta solicitudes de presupuesto" name="acceptsQuotes" defaultChecked={c?.acceptsQuotes ?? true} />
          </div>
          <p className="mt-3 text-xs text-ink-muted">Las empresas con patrocinio vigente se muestran con la etiqueta «Patrocinado» en todo el sitio.</p>
        </Box>
        <button className="btn-primary">Guardar empresa</button>
      </form>
    </AdminPage>
  );
}
