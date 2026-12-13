import { requirePermission } from "@/lib/auth/session";
import { getMethodParams } from "@/lib/data";
import { DEFAULT_METHOD_PARAMS, METHOD_PARAM_LABELS, type MethodParams } from "@/lib/calc/params";
import { AdminPage, Box } from "@/components/admin";
import { saveMethodParams } from "../../actions";

export default async function Params({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("params.manage");
  const { saved } = await searchParams;
  const p = getMethodParams();
  return (
    <AdminPage title="Parámetros de cálculo (supuestos del método)" notice={saved ? "Guardado. Se aplica a los nuevos cálculos." : null}>
      <p className="mb-6 max-w-3xl text-sm text-ink-muted">Reglas técnicas de dimensionado. No son precios. Todos se muestran al usuario en el informe como «supuestos».</p>
      <form action={saveMethodParams}>
        <Box>
          <div className="grid gap-x-8 gap-y-3 md:grid-cols-2">
            {(Object.keys(DEFAULT_METHOD_PARAMS) as (keyof MethodParams)[]).map((k) => (
              <label key={k} className="flex items-center justify-between gap-4 border-b border-sand-200 py-2 text-sm">
                <span>{METHOD_PARAM_LABELS[k].es}<span className="block text-[11px] text-ink-muted">por defecto: {DEFAULT_METHOD_PARAMS[k]}</span></span>
                <input name={k} type="number" step="any" min={0} defaultValue={p[k]} className="input !w-28 !py-1.5" />
              </label>
            ))}
          </div>
        </Box>
        <button className="btn-primary mt-6">Guardar parámetros</button>
      </form>
    </AdminPage>
  );
}
