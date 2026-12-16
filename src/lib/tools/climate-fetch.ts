/** Consulta del clima de un punto: PVGIS (producción solar) y NASA POWER (lluvia). Solo en el servidor. */
export type Climate = {
  /** kWh producidos por 1 kWp en cada mes (ene…dic). */
  pv: number[];
  pvYear: number;
  /** Inclinación y orientación óptimas usadas (grados; azimut 0 = sur, como en PVGIS). */
  angle: number;
  aspect: number;
  /** Lluvia media de cada mes en mm (ene…dic). */
  rain: number[];
  rainYear: number;
};

const DAYS = [31, 28.25, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
const r1 = (n: number) => Math.round(n * 10) / 10;

export async function fetchClimate(lat: number, lon: number): Promise<Climate> {
  const pvUrl = `https://re.jrc.ec.europa.eu/api/v5_3/PVcalc?lat=${lat}&lon=${lon}&peakpower=1&loss=14&optimalangles=1&outputformat=json`;
  const rainUrl = `https://power.larc.nasa.gov/api/temporal/climatology/point?parameters=PRECTOTCORR&community=RE&longitude=${lon}&latitude=${lat}&format=JSON`;
  const [pvRes, rainRes] = await Promise.all([
    fetch(pvUrl, { signal: AbortSignal.timeout(25_000) }),
    fetch(rainUrl, { signal: AbortSignal.timeout(25_000) }),
  ]);
  if (!pvRes.ok) throw new Error(`PVGIS ${pvRes.status}`);
  if (!rainRes.ok) throw new Error(`NASA POWER ${rainRes.status}`);
  const pvJ = await pvRes.json();
  const rainJ = await rainRes.json();
  const pv = (pvJ.outputs.monthly.fixed as { E_m: number }[]).map((m) => r1(m.E_m));
  const mount = pvJ.inputs.mounting_system.fixed;
  const perDay = rainJ.properties.parameter.PRECTOTCORR as Record<string, number>;
  const rain = MONTHS.map((m, i) => r1(perDay[m] * DAYS[i]));
  return {
    pv,
    pvYear: r1(pv.reduce((a, b) => a + b, 0)),
    angle: Math.round(mount.slope.value),
    aspect: Math.round(mount.azimuth.value),
    rain,
    rainYear: r1(rain.reduce((a, b) => a + b, 0)),
  };
}
