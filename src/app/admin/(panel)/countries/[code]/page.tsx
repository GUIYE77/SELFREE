import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { COUNTRY_DATA_KEYS } from "@/lib/calc/params";
import { AdminPage, Box, Check, F, Sel } from "@/components/admin";
import { saveCountry } from "../../../actions";

const GROUPS: Record<string, string> = { living: "Coste de vida e ingresos", energy: "Energía", water: "Agua", food: "Alimentación", tools: "Herramientas" };

export default async function EditCountry({ params }: { params: Promise<{ code: string }> }) {
  await requirePermission("countries.manage");
  const { code } = await params;
  const isNew = code === "new";
  const c = isNew ? null : db.select().from(schema.countries).where(eq(schema.countries.code, code.toUpperCase())).get();
  if (!isNew && !c) notFound();
  return (
    <AdminPage title={c ? `${c.code} · ${c.nameEs}` : "Nuevo país"}>
      <form action={saveCountry} className="space-y-6">
        <Box title="General">
          <div className="grid gap-4 sm:grid-cols-5">
            {c ? <input type="hidden" name="code" value={c.code} /> : <F label="Código ISO" name="code" required />}
            <F label="Nombre (ES)" name="nameEs" defaultValue={c?.nameEs} required />
            <F label="Name (EN)" name="nameEn" defaultValue={c?.nameEn} required />
            <F label="Moneda (ISO 4217)" name="currency" defaultValue={c?.currency} required />
            <Sel label="Unidades" name="units" defaultValue={c?.units} options={[["metric", "Métrico"], ["imperial", "Imperial"]]} />
            <div className="flex items-end"><Check label="Activo" name="active" defaultChecked={c?.active ?? true} /></div>
          </div>
          <div className="mt-4"><F label="Regiones (una por línea)" name="regions" rows={5} defaultValue={c?.regions.map((r) => r.name).join("\n")} /></div>
        </Box>
        {Object.entries(GROUPS).map(([g, title]) => (
          <Box key={g} title={title}>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[900px] text-sm">
                <thead><tr className="text-left text-xs uppercase text-ink-muted"><th className="pb-2">Dato</th><th className="pb-2">Valor</th><th className="pb-2">Estado</th><th className="pb-2">Fuente</th><th className="pb-2">URL fuente</th><th className="pb-2">Fecha</th></tr></thead>
                <tbody>
                  {COUNTRY_DATA_KEYS.filter((k) => k.group === g).map((k) => {
                    const dp = c?.data[k.key];
                    return (
                      <tr key={k.key} className="border-t border-sand-200">
                        <td className="py-2 pr-3"><span className="font-medium">{k.es}</span><br /><span className="text-[11px] text-ink-muted">{k.unit.replace("currency", c?.currency ?? "moneda")}</span></td>
                        <td className="py-2 pr-2"><input name={`${k.key}.value`} type="number" step="any" defaultValue={dp?.value ?? ""} className="input !w-28 !py-1.5" /></td>
                        <td className="py-2 pr-2">
                          <select name={`${k.key}.status`} defaultValue={dp?.status ?? "estimate"} className="input !py-1.5"><option value="verified">Verificado</option><option value="estimate">Estimación</option></select>
                        </td>
                        <td className="py-2 pr-2"><input name={`${k.key}.source`} defaultValue={dp?.source ?? ""} placeholder="p. ej. Eurostat nrg_pc_204, 2025-S1" className="input !py-1.5" /></td>
                        <td className="py-2 pr-2"><input name={`${k.key}.sourceUrl`} defaultValue={dp?.sourceUrl ?? ""} placeholder="https://" className="input !py-1.5" /></td>
                        <td className="py-2"><input name={`${k.key}.updatedAt`} type="date" defaultValue={dp?.updatedAt ?? ""} className="input !py-1.5" /></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Box>
        ))}
        <p className="text-xs text-ink-muted">Para borrar un dato, deja el valor vacío. Un dato con valor sin fuente no se guardará.</p>
        <button className="btn-primary">Guardar país</button>
      </form>
    </AdminPage>
  );
}
