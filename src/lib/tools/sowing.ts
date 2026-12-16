/**
 * Calendario de siembra: a partir de las heladas y temperaturas de un lugar, calcula para cada cultivo
 * cuándo hacer semillero, cuándo sembrar o plantar al aire libre y cuándo se cosecha.
 *
 * Reglas (servicios de extensión agraria de UNH, Utah State, Penn State, Minnesota y Virginia Tech):
 *  - Fecha de referencia: la última helada media de primavera. Cada cultivo se siembra o planta
 *    un número de semanas antes o después de ella; los semilleros se empiezan X semanas antes de plantar.
 *  - Última siembra de otoño (Virginia Tech): primera helada − días hasta cosecha − 14 días de «factor
 *    de otoño» (crece más despacio), − 14 más si no aguanta helada y −14 de cosecha para los de fruto.
 *  - Temperatura: no se siembra hasta que la media diaria alcanza el mínimo de cada cultivo; los de
 *    clima fresco no se programan para madurar con calor (se espigan) y los de fruto necesitan calor
 *    suficiente para madurar y noches no demasiado cálidas para cuajar.
 *  - Sin heladas: solo cuentan las temperaturas, y el año es continuo.
 */
import type { Frost } from "./frost-fetch";

export type CropGroup = "summer" | "cool" | "staple" | "fruit" | "herb";
export type FrostClass = "tender" | "half" | "hardy";

export type Crop = {
  id: string;
  group: CropGroup;
  /** "transplant": semillero y luego plantar; "direct": siembra directa. */
  method: "transplant" | "direct";
  /** Semanas de semillero antes de plantar [mín, máx]. */
  indoor?: [number, number];
  /** Semanas respecto a la última helada a partir de las que se puede sembrar/plantar fuera. */
  lfFrom: number;
  /** Semanas tras la última helada a partir de las que ya no conviene sembrar (cultivos solo de primavera). */
  lfTo?: number;
  frost: FrostClass;
  /** Temperatura media diaria mínima para sembrar o plantar (°C). */
  minT: number;
  /** Media de las máximas que no debe superarse en la recta final (espigado o mal cuajado). */
  heatMax?: number;
  /** Media de las mínimas que no debe superarse en floración (cultivos de fruto). */
  nightMax?: number;
  /** Media de las temperaturas medias necesaria durante el cultivo para madurar (cultivos de calor). */
  ripenT?: number;
  /** Días desde la siembra/plantación hasta la primera cosecha y días que dura la cosecha. */
  dtm: number;
  harvest: number;
  /** Se puede sembrar en otoño para pasar el invierno donde este es suave (habas): días hasta cosecha en ese caso. */
  overwinter?: number;
};

export const CROPS: Crop[] = [
  // Hortalizas de verano (no aguantan helada)
  { id: "tomato", group: "summer", method: "transplant", indoor: [6, 8], lfFrom: 1, frost: "tender", minT: 15, heatMax: 35, nightMax: 23, ripenT: 16, dtm: 75, harvest: 60 },
  { id: "pepper", group: "summer", method: "transplant", indoor: [8, 10], lfFrom: 2, frost: "tender", minT: 16, heatMax: 35, nightMax: 24, ripenT: 18, dtm: 80, harvest: 60 },
  { id: "eggplant", group: "summer", method: "transplant", indoor: [8, 10], lfFrom: 2, frost: "tender", minT: 17, heatMax: 37, nightMax: 26, ripenT: 19, dtm: 80, harvest: 50 },
  { id: "zucchini", group: "summer", method: "direct", lfFrom: 1, frost: "tender", minT: 13, heatMax: 35, nightMax: 24, ripenT: 14, dtm: 50, harvest: 60 },
  { id: "cucumber", group: "summer", method: "direct", lfFrom: 1, frost: "tender", minT: 15, heatMax: 34, nightMax: 24, ripenT: 16, dtm: 55, harvest: 45 },
  { id: "squash", group: "summer", method: "direct", lfFrom: 1, frost: "tender", minT: 13, heatMax: 35, nightMax: 24, ripenT: 15, dtm: 100, harvest: 21 },
  { id: "okra", group: "summer", method: "direct", lfFrom: 3, frost: "tender", minT: 20, heatMax: 38, ripenT: 22, dtm: 60, harvest: 60 },
  { id: "melon", group: "fruit", method: "transplant", indoor: [3, 4], lfFrom: 2, frost: "tender", minT: 17, heatMax: 38, nightMax: 25, ripenT: 20, dtm: 85, harvest: 30 },
  { id: "bean", group: "summer", method: "direct", lfFrom: 1, frost: "tender", minT: 12, heatMax: 34, nightMax: 23, ripenT: 14, dtm: 55, harvest: 30 },
  { id: "corn", group: "summer", method: "direct", lfFrom: 1, frost: "tender", minT: 13, heatMax: 35, nightMax: 24, ripenT: 16.5, dtm: 85, harvest: 14 },
  // Frutas de huerto
  { id: "strawberry", group: "fruit", method: "transplant", lfFrom: -4, frost: "hardy", minT: 5, dtm: 0, harvest: 45 },
  { id: "watermelon", group: "fruit", method: "transplant", indoor: [3, 4], lfFrom: 2, frost: "tender", minT: 18, heatMax: 38, nightMax: 26, ripenT: 21, dtm: 85, harvest: 30 },
  { id: "physalis", group: "fruit", method: "transplant", indoor: [6, 8], lfFrom: 2, frost: "tender", minT: 16, heatMax: 34, nightMax: 23, ripenT: 17, dtm: 75, harvest: 60 },
  // Temporada fresca (aguantan algo o bastante de helada)
  { id: "lettuce", group: "cool", method: "direct", lfFrom: -4, frost: "half", minT: 5, heatMax: 26, nightMax: 18, dtm: 50, harvest: 21 },
  { id: "spinach", group: "cool", method: "direct", lfFrom: -6, frost: "hardy", minT: 3, heatMax: 24, nightMax: 16, dtm: 45, harvest: 30 },
  { id: "pea", group: "cool", method: "direct", lfFrom: -6, frost: "half", minT: 5, heatMax: 26, nightMax: 18, dtm: 65, harvest: 21 },
  { id: "radish", group: "cool", method: "direct", lfFrom: -5, frost: "half", minT: 5, heatMax: 28, nightMax: 20, dtm: 28, harvest: 10 },
  { id: "carrot", group: "cool", method: "direct", lfFrom: -3, frost: "hardy", minT: 7, heatMax: 30, nightMax: 22, dtm: 75, harvest: 60 },
  { id: "beet", group: "cool", method: "direct", lfFrom: -3, frost: "half", minT: 8, heatMax: 30, nightMax: 22, dtm: 60, harvest: 40 },
  { id: "chard", group: "cool", method: "direct", lfFrom: -2, frost: "half", minT: 8, heatMax: 32, dtm: 55, harvest: 120 },
  { id: "broccoli", group: "cool", method: "transplant", indoor: [5, 7], lfFrom: -2, frost: "hardy", minT: 7, heatMax: 27, nightMax: 20, dtm: 70, harvest: 21 },
  { id: "cabbage", group: "cool", method: "transplant", indoor: [5, 7], lfFrom: -4, frost: "hardy", minT: 5, heatMax: 28, nightMax: 21, dtm: 80, harvest: 30 },
  { id: "kale", group: "cool", method: "transplant", indoor: [4, 6], lfFrom: -4, frost: "hardy", minT: 4, heatMax: 30, nightMax: 22, dtm: 60, harvest: 120 },
  { id: "cauliflower", group: "cool", method: "transplant", indoor: [5, 7], lfFrom: -2, frost: "half", minT: 7, heatMax: 26, nightMax: 19, dtm: 75, harvest: 14 },
  { id: "brussels", group: "cool", method: "transplant", indoor: [5, 7], lfFrom: -2, frost: "hardy", minT: 7, heatMax: 30, nightMax: 21, dtm: 100, harvest: 60 },
  { id: "leek", group: "cool", method: "transplant", indoor: [8, 10], lfFrom: -2, frost: "hardy", minT: 7, heatMax: 32, dtm: 110, harvest: 90 },
  { id: "celery", group: "cool", method: "transplant", indoor: [10, 12], lfFrom: 1, frost: "half", minT: 12, heatMax: 30, nightMax: 21, dtm: 100, harvest: 30 },
  { id: "turnip", group: "cool", method: "direct", lfFrom: -4, frost: "half", minT: 5, heatMax: 28, nightMax: 20, dtm: 50, harvest: 21 },
  { id: "kohlrabi", group: "cool", method: "direct", lfFrom: -4, frost: "half", minT: 6, heatMax: 28, nightMax: 20, dtm: 55, harvest: 14 },
  { id: "arugula", group: "cool", method: "direct", lfFrom: -4, frost: "half", minT: 5, heatMax: 26, nightMax: 18, dtm: 35, harvest: 21 },
  { id: "fava", group: "cool", method: "direct", lfFrom: -8, frost: "hardy", minT: 4, heatMax: 26, nightMax: 16, dtm: 90, harvest: 21, overwinter: 175 },
  { id: "onion", group: "cool", method: "transplant", indoor: [8, 10], lfFrom: -4, lfTo: 6, frost: "half", minT: 6, heatMax: 35, dtm: 100, harvest: 21 },
  // Cultivos que dan calorías
  { id: "potato", group: "staple", method: "direct", lfFrom: -2, frost: "tender", minT: 8, heatMax: 32, nightMax: 20, dtm: 100, harvest: 30 },
  { id: "sweetpotato", group: "staple", method: "transplant", indoor: [6, 8], lfFrom: 3, frost: "tender", minT: 19, heatMax: 38, ripenT: 21, dtm: 110, harvest: 21 },
  { id: "drybean", group: "staple", method: "direct", lfFrom: 1, frost: "tender", minT: 13, heatMax: 34, nightMax: 23, ripenT: 16, dtm: 95, harvest: 14 },
  { id: "garlic", group: "staple", method: "direct", lfFrom: 0, frost: "hardy", minT: 0, dtm: 240, harvest: 30 },
  // Aromáticas
  { id: "basil", group: "herb", method: "transplant", indoor: [4, 6], lfFrom: 2, frost: "tender", minT: 15, heatMax: 36, dtm: 30, harvest: 90 },
  { id: "cilantro", group: "herb", method: "direct", lfFrom: -3, frost: "half", minT: 6, heatMax: 26, nightMax: 18, dtm: 50, harvest: 30 },
  { id: "dill", group: "herb", method: "direct", lfFrom: -1, frost: "half", minT: 8, heatMax: 30, dtm: 55, harvest: 30 },
  { id: "parsley", group: "herb", method: "direct", lfFrom: -3, frost: "hardy", minT: 7, heatMax: 30, dtm: 75, harvest: 150 },
];

export const DEFAULT_CROPS = ["tomato", "pepper", "zucchini", "bean", "lettuce", "carrot", "onion", "fava", "potato", "garlic", "strawberry", "watermelon", "basil", "parsley"];

export type ClimateType = "cold" | "temperate" | "dry" | "warm";

/** Rangos de días (del año, 1–365) en los que hacer cada cosa. Un rango puede pasar de diciembre a enero. */
export type Span = [number, number];
export type CropPlan = {
  id: string;
  seedbed: Span[];
  outdoor: Span[];
  harvest: Span[];
  /** Si no hay ventana al aire libre, por qué. */
  issue?: "cold" | "heat" | "short";
};

const MID = [15, 45, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349];
const N = 365;
const wrap = (d: number) => ((((Math.round(d) - 1) % N) + N) % N) + 1;

/** Interpola valores mensuales a cada día del año (curva cíclica). */
export function daily(monthly: number[]) {
  const out = new Array<number>(N + 1);
  for (let d = 1; d <= N; d++) {
    let i = MID.findIndex((m) => m > d) - 1;
    if (i === -2) i = 11; // después del 15 de diciembre
    const a = i < 0 ? 11 : i;
    const b = (a + 1) % 12;
    const da = MID[a] - (a === 11 && d < MID[0] ? N : 0);
    const db = MID[b] + (b === 0 && d >= MID[11] ? N : 0);
    const f = (d - da) / (db - da);
    out[d] = monthly[a] + (monthly[b] - monthly[a]) * f;
  }
  return out;
}

export function climateType(f: Pick<Frost, "tmin" | "tmax" | "rain">, frost: { last: number | null; first: number | null }, south: boolean): ClimateType {
  const tmean = f.tmin.map((v, i) => (v + f.tmax[i]) / 2);
  const coldest = Math.min(...tmean);
  if (frost.last == null && coldest >= 11) return "warm";
  const season = frost.last != null && frost.first != null ? (frost.first - frost.last + N) % N : 365;
  if (season < 150 || coldest <= -3) return "cold";
  const summer = south ? [9, 10, 11, 0, 1, 2] : [3, 4, 5, 6, 7, 8];
  const winter = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].filter((m) => !summer.includes(m));
  const driestSummer = Math.min(...summer.map((m) => f.rain[m]));
  const wettestWinter = Math.max(...winter.map((m) => f.rain[m]));
  const year = f.rain.reduce((a, b) => a + b, 0);
  if (year < 400 || (driestSummer < 40 && driestSummer < wettestWinter / 3)) return "dry";
  return "temperate";
}

/** Convierte una lista de días marcados en rangos. */
function spans(ok: boolean[]): Span[] {
  const days = Array.from({ length: N }, (_, i) => ok[i + 1]);
  if (days.every(Boolean)) return [[1, N]];
  const out: Span[] = [];
  let start = -1;
  for (let i = 0; i < N; i++) {
    if (days[i] && start < 0) start = i + 1;
    if (!days[i] && start >= 0) { out.push([start, i]); start = -1; }
  }
  if (start >= 0) out.push([start, N]);
  // Une el rango de final de año con el de principio (pasa por enero).
  if (out.length > 1 && out[0][0] === 1 && out[out.length - 1][1] === N) {
    const last = out.pop()!;
    out[0] = [last[0], out[0][1]];
  }
  return out;
}

const avg = (arr: number[], from: number, to: number) => {
  let s = 0;
  let n = 0;
  for (let d = from; d <= to; d++) { s += arr[wrap(d)]; n++; }
  return n ? s / n : 0;
};

export type PlanInput = { tmin: number[]; tmax: number[]; last: number | null; first: number | null; south: boolean };

export function plan(crop: Crop, x: PlanInput): CropPlan {
  const tn = daily(x.tmin);
  const tx = daily(x.tmax);
  const tm = tn.map((v, i) => (v + tx[i]) / 2);
  const hasFrost = x.last != null;
  // Días de temporada: 1 = enero en el norte, julio en el sur, para que el invierno quede en los extremos.
  const off = x.south ? 181 : 0;
  const toSeason = (d: number) => wrap(d - off);
  const lf = hasFrost ? toSeason(x.last!) : 0;
  const ff = hasFrost ? (x.first != null ? toSeason(x.first) : N) : 0;

  const ok = new Array<boolean>(N + 1).fill(false);
  let fail: CropPlan["issue"];

  if (crop.id === "garlic") {
    // El ajo se planta en otoño, cerca de la primera helada, y necesita un invierno fresco.
    if (Math.min(...tm.slice(1)) > 15) return { id: crop.id, seedbed: [], outdoor: [], harvest: [], issue: "heat" };
    let start: number;
    if (hasFrost && x.first != null) start = x.first - 21;
    else {
      // Primer día de otoño en que la media baja de 16 °C.
      const autumn = x.south ? 60 : 244;
      start = autumn;
      for (let k = 0; k < N; k++) { const d = wrap(autumn + k); if (tm[d] < 16) { start = d; break; } }
    }
    for (let k = 0; k <= 42; k++) ok[wrap(start + k)] = true;
    // Cosecha: cuando la media sube a unos 19 °C en primavera-verano (o al mes más cálido), durante un mes.
    const target = Math.min(19, Math.max(...tm.slice(1)) - 1);
    let h = wrap(start + 150);
    for (let k = 150; k < 330; k++) { const d = wrap(start + k); if (tm[d] >= target) { h = d; break; } }
    const hv = new Array<boolean>(N + 1).fill(false);
    for (let k = 0; k <= 35; k++) hv[wrap(h + k)] = true;
    return { id: crop.id, seedbed: [], outdoor: spans(ok), harvest: spans(hv) };
  }

  // Cebolla sin heladas: forma el bulbo según la duración del día. En zonas templadas se planta de
  // finales de invierno a primavera; en las cálidas (variedades de día corto), en otoño.
  let onionDays: Set<number> | null = null;
  if (crop.id === "onion" && !hasFrost) {
    let cold = 1;
    for (let d = 1; d <= N; d++) if (tm[d] < tm[cold]) cold = d;
    const warm = Math.min(...x.tmin.map((v, i) => (v + x.tmax[i]) / 2)) >= 11;
    onionDays = new Set(Array.from({ length: 101 }, (_, k) => wrap(warm ? cold - 120 + k : cold - 14 + k)));
  }

  if (crop.id === "strawberry") return strawberry(crop.id, tm, tx, hasFrost ? x.last : null, hasFrost ? x.first : null, lf, ff);

  for (let s = 1; s <= N; s++) {
    const d = wrap(s + off); // día real del año
    const end = d + crop.dtm;
    if (hasFrost) {
      if (s < lf + crop.lfFrom * 7) continue;
      if (crop.lfTo != null && s > lf + crop.lfTo * 7) continue;
      // Margen antes de la primera helada: los que no la aguantan necesitan unas semanas de cosecha.
      const late = crop.dtm + (crop.frost === "tender" ? 21 : crop.frost === "half" ? 14 : 0);
      if (s > ff - late) { fail ??= "short"; continue; }
    }
    if (tm[d] < crop.minT) { fail = fail === "short" ? fail : "cold"; continue; }
    // Tiene que hacer algo más que el mínimo durante el cultivo para que crezca a buen ritmo.
    if (!crop.ripenT && avg(tm, d, end) < crop.minT + 2) { fail ??= "cold"; continue; }
    if (onionDays && !onionDays.has(d)) continue;
    if (crop.ripenT && avg(tm, d, end) < crop.ripenT) { fail ??= "cold"; continue; }
    if (crop.heatMax) {
      const tail = avg(tx, d + Math.round(crop.dtm * 0.5), end);
      const sowHot = crop.group === "cool" && crop.method === "direct" && tx[d] > crop.heatMax + 5;
      if (tail > crop.heatMax || sowHot) { fail = "heat"; continue; }
    }
    if (crop.nightMax && avg(tn, d + Math.round(crop.dtm * 0.4), d + Math.round(crop.dtm * 0.8)) > crop.nightMax) { fail = "heat"; continue; }
    ok[d] = true;
  }

  // Siembra de otoño para pasar el invierno (habas): con inviernos suaves, cuando la media baja de 15 °C.
  const winterOk = new Array<boolean>(N + 1).fill(false);
  if (crop.overwinter && Math.min(...tm.slice(1)) >= 3) {
    let warm = 1;
    for (let d = 1; d <= N; d++) if (tm[d] > tm[warm]) warm = d;
    let start = -1;
    for (let k = 0; k < N; k++) { const d = wrap(warm + k); if (tm[d] < 15) { start = d; break; } }
    if (start > 0) for (let k = 0; k <= 49; k++) { const d = wrap(start + k); if (tm[d] >= crop.minT + 2) { ok[d] = true; winterOk[d] = true; } }
  }

  const outdoor = spans(ok);
  if (!outdoor.length) return { id: crop.id, seedbed: [], outdoor: [], harvest: [], issue: fail ?? "cold" };

  const hv = new Array<boolean>(N + 1).fill(false);
  const sb = new Array<boolean>(N + 1).fill(false);
  for (let d = 1; d <= N; d++) {
    if (!ok[d]) continue;
    const dtm = winterOk[d] ? crop.overwinter! : crop.dtm;
    let stop = dtm + crop.harvest;
    if (hasFrost && crop.frost === "tender") {
      // La cosecha de los que no aguantan helada acaba con la primera helada.
      const sd = toSeason(d);
      stop = Math.min(stop, Math.max(dtm, ff - sd));
    }
    // Los que aguantan helada siguen cosechándose mientras la media no baje del umbral.
    const coldStop = crop.frost === "hardy" ? 0 : crop.frost === "half" ? 4 : -99;
    for (let k = dtm; k <= stop; k++) {
      const h = wrap(d + k);
      if (k > dtm && tm[h] < coldStop) break;
      hv[h] = true;
    }
    if (crop.indoor) for (let k = crop.indoor[0] * 7; k <= crop.indoor[1] * 7; k++) sb[wrap(d - k)] = true;
  }
  return { id: crop.id, seedbed: crop.indoor ? spans(sb) : [], outdoor, harvest: spans(hv) };
}

/** ¿Cae el día d dentro de alguno de los rangos? */
export function inSpans(list: Span[], d: number) {
  return list.some(([a, b]) => (a <= b ? d >= a && d <= b : d >= a || d <= b));
}

/**
 * Fresa: planta perenne. Con heladas se planta a finales de invierno o, donde el verano es largo, a
 * finales de verano (da fruto la primavera siguiente). Sin heladas se planta en otoño y da fruto de
 * invierno a primavera, hasta que aprieta el calor.
 */
function strawberry(id: string, tm: number[], tx: number[], last: number | null, first: number | null, lf: number, ff: number): CropPlan {
  const ok = new Array<boolean>(N + 1).fill(false);
  const hv = new Array<boolean>(N + 1).fill(false);
  if (last != null) {
    for (let k = -28; k <= 14; k++) ok[wrap(last + k)] = true;
    if (first != null && ff - lf >= 150) for (let k = -75; k <= -40; k++) ok[wrap(first + k)] = true;
    let h = last;
    for (let k = 0; k < 200; k++) { const d = wrap(last + k); if (tm[d] >= 13) { h = d; break; } }
    for (let k = 0; k <= 45; k++) hv[wrap(h + k)] = true;
    return { id, seedbed: [], outdoor: spans(ok), harvest: spans(hv) };
  }
  // Sin heladas: se planta cuando la media de otoño baja de 21 °C.
  let warm = 1;
  for (let d = 1; d <= N; d++) if (tm[d] > tm[warm]) warm = d;
  let start = -1;
  const trigger = Math.min(24, Math.min(...tm.slice(1)) + 6);
  for (let k = 0; k < N; k++) { const d = wrap(warm + k); if (tm[d] < trigger) { start = d; break; } }
  if (start < 0) return { id, seedbed: [], outdoor: [], harvest: [], issue: "heat" };
  for (let k = 0; k <= 42; k++) ok[wrap(start + k)] = true;
  for (let k = 70; k <= 190; k++) { const d = wrap(start + k); if (tx[d] > 31) break; hv[d] = true; }
  return { id, seedbed: [], outdoor: spans(ok), harvest: spans(hv) };
}
