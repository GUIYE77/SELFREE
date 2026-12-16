/**
 * Heladas y temperaturas de un punto a partir de 20 años de datos diarios de NASA POWER
 * (T2M_MIN y T2M_MAX, temperatura del aire a 2 m, rejilla de ~50 km). Solo en el servidor.
 *
 * Fechas de helada (≤ 0 °C), con el mismo criterio que las tablas de NOAA:
 *  - última helada de primavera: fecha que en la mitad de los años ya no vuelve a helar (mediana);
 *  - «segura»: fecha tras la que solo hiela 1 de cada 10 años (percentil 90);
 *  - primera helada de otoño: mediana de la primera helada.
 * En el hemisferio sur la temporada va de julio a junio. Si hiela menos de la mitad de los años,
 * el lugar se considera sin heladas.
 * Los días se dan como día del año (1–365) del calendario normal.
 */
export type Frost = {
  /** Años analizados y años en que heló al menos una vez. */
  years: number;
  frostYears: number;
  /** Día del año de la última helada de primavera (mediana) y de la fecha segura (9 de cada 10 años); null si no hiela. */
  last: number | null;
  lastSafe: number | null;
  /** Día del año de la primera helada de otoño (mediana); null si no hiela. */
  first: number | null;
  /** Medias mensuales (ene…dic) de la temperatura mínima, máxima y media en °C. */
  tmin: number[];
  tmax: number[];
  /** Lluvia media mensual en mm (ene…dic). */
  rain: number[];
};

const r1 = (n: number) => Math.round(n * 10) / 10;
const DAYS_IN = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

function quantile(sorted: number[], q: number) {
  const i = (sorted.length - 1) * q;
  const lo = Math.floor(i);
  const hi = Math.ceil(i);
  return sorted[lo] + (sorted[hi] - sorted[lo]) * (i - lo);
}

export function frostFromDaily(dates: string[], tminD: number[], tmaxD: number[], rainD: number[], south: boolean): Frost {
  // Agrupa por temporada: año natural en el norte; julio–junio en el sur (la helada cae a mitad de año).
  const seasons = new Map<number, { s: number; t: number }[]>();
  const monthT = Array.from({ length: 12 }, () => ({ mn: 0, mx: 0, n: 0, rain: 0 }));
  const yearsSeen = new Set<number>();
  for (let i = 0; i < dates.length; i++) {
    const d = dates[i];
    const y = Number(d.slice(0, 4));
    const m = Number(d.slice(4, 6)) - 1;
    const day = Number(d.slice(6, 8));
    const tn = tminD[i];
    const tx = tmaxD[i];
    if (tn <= -900 || tx <= -900) continue;
    yearsSeen.add(y);
    const mt = monthT[m];
    mt.mn += tn;
    mt.mx += tx;
    mt.n++;
    if (rainD[i] > -900) mt.rain += rainD[i];
    // Día dentro de la temporada (1 = 1 de enero en el norte, 1 de julio en el sur).
    let doy = DAYS_IN.slice(0, m).reduce((a, b) => a + b, 0) + Math.min(day, DAYS_IN[m]);
    let season = y;
    if (south) {
      if (m >= 6) doy -= 181;
      else { doy += 184; season = y - 1; }
    }
    if (!seasons.has(season)) seasons.set(season, []);
    seasons.get(season)!.push({ s: doy, t: tn });
  }
  const lastList: number[] = [];
  const firstList: number[] = [];
  let frostYears = 0;
  for (const days of seasons.values()) {
    if (days.length < 330) continue; // temporadas incompletas (primera y última del sur)
    const spring = days.filter((x) => x.s <= 212 && x.t <= 0).map((x) => x.s);
    const autumn = days.filter((x) => x.s > 212 && x.t <= 0).map((x) => x.s);
    if (spring.length || autumn.length) frostYears++;
    // Un año sin heladas en primavera cuenta como «última helada muy temprana», y viceversa en otoño.
    lastList.push(spring.length ? Math.max(...spring) : 0);
    firstList.push(autumn.length ? Math.min(...autumn) : 366);
  }
  const years = lastList.length;
  const nYears = yearsSeen.size || 1;
  const toDoy = (s: number) => {
    if (!south) return Math.round(s);
    const v = Math.round(s) + 181;
    return v > 365 ? v - 365 : v;
  };
  lastList.sort((a, b) => a - b);
  firstList.sort((a, b) => a - b);
  const noFrost = frostYears * 2 < years;
  const last = noFrost ? null : quantile(lastList, 0.5);
  const lastSafe = noFrost ? null : quantile(lastList, 0.9);
  const first = noFrost ? null : quantile(firstList, 0.5);
  return {
    years,
    frostYears,
    last: last == null || last < 1 ? null : toDoy(last),
    lastSafe: lastSafe == null || lastSafe < 1 ? null : toDoy(lastSafe),
    first: first == null || first > 365 ? null : toDoy(first),
    tmin: monthT.map((m) => r1(m.mn / (m.n || 1))),
    tmax: monthT.map((m) => r1(m.mx / (m.n || 1))),
    rain: monthT.map((m) => r1(m.rain / nYears)),
  };
}

type Daily = { dates: string[]; tmin: number[]; tmax: number[]; rain: number[]; elev: number; range: number };

async function fetchDaily(lat: number, lon: number): Promise<Daily> {
  const url = `https://power.larc.nasa.gov/api/temporal/daily/point?parameters=T2M_MIN,T2M_MAX,PRECTOTCORR&community=AG&longitude=${lon}&latitude=${lat}&start=20050101&end=20241231&format=JSON`;
  const res = await fetch(url, { signal: AbortSignal.timeout(40_000) });
  if (!res.ok) throw new Error(`NASA POWER ${res.status}`);
  const j = await res.json();
  const p = j.properties.parameter as Record<string, Record<string, number>>;
  const dates = Object.keys(p.T2M_MIN);
  const tmin = dates.map((d) => p.T2M_MIN[d]);
  const tmax = dates.map((d) => p.T2M_MAX[d]);
  let sum = 0;
  let n = 0;
  for (let i = 0; i < dates.length; i++) if (tmin[i] > -900 && tmax[i] > -900) { sum += tmax[i] - tmin[i]; n++; }
  return { dates, tmin, tmax, rain: dates.map((d) => p.PRECTOTCORR[d]), elev: Number(j.geometry?.coordinates?.[2] ?? 0), range: n ? sum / n : 0 };
}

/**
 * Las celdas de la rejilla junto al mar mezclan tierra y agua: el día y la noche salen casi a la misma
 * temperatura y casi nunca hiela. Si la oscilación diaria media es menor de 6 °C, se busca la celda
 * vecina más continental (sin subir más de 200 m) y se promedian las dos.
 */
export async function fetchFrost(lat: number, lon: number): Promise<Frost> {
  const c = await fetchDaily(lat, lon);
  let d = c;
  if (c.range < 6) {
    const around = await Promise.all(
      [[0.5, 0], [-0.5, 0], [0, 0.625], [0, -0.625]].map(([a, b]) =>
        fetchDaily(Math.round((lat + a) * 100) / 100, Math.round((lon + b) * 100) / 100).catch(() => null),
      ),
    );
    const best = around
      .filter((x): x is Daily => !!x && x.elev - c.elev <= 200 && x.dates.length === c.dates.length)
      .sort((x, y) => y.range - x.range)[0];
    if (best && best.range > c.range + 1) {
      const mix = (u: number, v: number) => (u <= -900 || v <= -900 ? u : (u + v) / 2);
      d = { ...c, tmin: c.tmin.map((v, i) => mix(v, best.tmin[i])), tmax: c.tmax.map((v, i) => mix(v, best.tmax[i])) };
    }
  }
  return frostFromDaily(d.dates, d.tmin, d.tmax, d.rain, lat < 0);
}
