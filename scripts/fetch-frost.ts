/**
 * Calcula las heladas y temperaturas de cada ubicación de referencia (NASA POWER, datos diarios 2005–2024)
 * y escribe src/lib/tools/frost-data.ts.
 * Uso: NODE_USE_ENV_PROXY=1 npx tsx scripts/fetch-frost.ts
 */
import { writeFileSync } from "node:fs";
import { PLACES } from "../src/lib/tools/places";
import { fetchFrost } from "../src/lib/tools/frost-fetch";

const doy = (d: number | null) => (d == null ? "—" : new Date(Date.UTC(2023, 0, d)).toISOString().slice(5, 10));

(async () => {
  const out: Record<string, unknown> = {};
  for (const [country, list] of Object.entries(PLACES)) {
    for (const p of list) {
      let f;
      for (let a = 1; ; a++) {
        try { f = await fetchFrost(p.lat, p.lon); break; }
        catch (e) { if (a >= 5) throw e; await new Promise((r) => setTimeout(r, 3000 * a)); }
      }
      out[`${country}:${p.id}`] = f;
      console.log(country.padEnd(3), p.id.padEnd(16), "última", doy(f.last), "segura", doy(f.lastSafe), "primera", doy(f.first), `heló ${f.frostYears}/${f.years}`);
    }
  }
  const body = `// Generado por scripts/fetch-frost.ts el ${new Date().toISOString().slice(0, 10)}. No editar a mano.\nimport type { Frost } from "./frost-fetch";\n\nexport const FROST: Record<string, Frost> = ${JSON.stringify(out)};\n`;
  writeFileSync("src/lib/tools/frost-data.ts", body);
})();
