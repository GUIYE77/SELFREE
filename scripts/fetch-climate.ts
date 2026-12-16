/**
 * Descarga el clima de cada ubicación de referencia y escribe src/lib/tools/climate-data.ts:
 *  - Producción solar mensual de 1 kWp (PVGIS 5.3, Comisión Europea; inclinación y orientación óptimas, pérdidas 14 %).
 *  - Lluvia media mensual (NASA POWER, climatología PRECTOTCORR, mm/día × días del mes).
 * Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/fetch-climate.ts
 */
import { writeFileSync } from "node:fs";
import { PLACES } from "../src/lib/tools/places";
import { fetchClimate } from "../src/lib/tools/climate-fetch";

(async () => {
  const out: Record<string, unknown> = {};
  for (const [country, list] of Object.entries(PLACES)) {
    for (const p of list) {
      let c;
      for (let a = 1; ; a++) {
        try { c = await fetchClimate(p.lat, p.lon); break; }
        catch (e) { if (a >= 5) throw e; await new Promise((r) => setTimeout(r, 2000 * a)); }
      }
      out[`${country}:${p.id}`] = c;
      console.log(country, p.id, Math.round(c.pvYear), "kWh/kWp ·", Math.round(c.rainYear), "mm");
    }
  }
  const body = `// Generado por scripts/fetch-climate.ts el ${new Date().toISOString().slice(0, 10)}. No editar a mano.\nimport type { Climate } from "./climate-fetch";\n\nexport const CLIMATE: Record<string, Climate> = ${JSON.stringify(out)};\n`;
  writeFileSync("src/lib/tools/climate-data.ts", body);
})();
