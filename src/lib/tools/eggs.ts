/**
 * Calculadora de huevos (gallinas y patos).
 * Puesta: cifras de las razas de las guías; la puesta depende de las horas de luz (unas 14 h para
 * mantenerla, se corta por debajo de ~12 h) y de la muda de otoño. Se reparte el total del año
 * entre meses según la luz de la latitud del usuario.
 */
import { DAYS_IN_MONTH } from "./solar";

export type Bird = "hen" | "duck";
export type Breed = { id: string; bird: Bird; eggsYear: number; range: [number, number]; weightG: number };

export const BREEDS: Breed[] = [
  { id: "hybrid", bird: "hen", eggsYear: 280, range: [250, 300], weightG: 60 },
  { id: "leghorn", bird: "hen", eggsYear: 270, range: [250, 300], weightG: 58 },
  { id: "rir", bird: "hen", eggsYear: 250, range: [200, 300], weightG: 60 },
  { id: "australorp", bird: "hen", eggsYear: 250, range: [230, 270], weightG: 60 },
  { id: "plymouth", bird: "hen", eggsYear: 240, range: [200, 280], weightG: 58 },
  { id: "sussex", bird: "hen", eggsYear: 240, range: [220, 260], weightG: 58 },
  { id: "khaki", bird: "duck", eggsYear: 290, range: [250, 340], weightG: 75 },
  { id: "harlequin", bird: "duck", eggsYear: 240, range: [150, 330], weightG: 80 },
  { id: "runner", bird: "duck", eggsYear: 220, range: [150, 300], weightG: 70 },
];

/** Consumo y espacio por ave (rangos de las guías; se usa el valor central). */
export const BIRD = {
  hen: { feedG: 110, waterL: 0.3, houseM2: 0.35, runM2: 1, perchCm: 22, perNest: 4.5 },
  duck: { feedG: 150, waterL: 1, houseM2: 0.45, runM2: 1, perchCm: 0, perNest: 0 },
} as const;

/** Bajada de la puesta con la edad: 2.º año ≈ 85 %, 3.º ≈ 70 % del primero. */
export const AGE_FACTOR = [1, 0.85, 0.7];

/** Horas de luz del día 15 de cada mes en una latitud (fórmula astronómica estándar). */
export function daylight(lat: number) {
  const rad = Math.PI / 180;
  return [15, 46, 74, 105, 135, 166, 196, 227, 258, 288, 319, 349].map((doy) => {
    const decl = 23.44 * Math.sin(rad * (360 / 365) * (doy - 81));
    const x = -Math.tan(lat * rad) * Math.tan(decl * rad);
    if (x <= -1) return 24;
    if (x >= 1) return 0;
    return (2 * Math.acos(x)) / rad / 15;
  });
}

/** Reparto mensual de la puesta (suma 1): sin luz suficiente baja; la muda corta un mes de otoño. */
export function layShape(lat: number, bird: Bird) {
  const dl = daylight(lat);
  // Sin luz artificial la puesta baja en invierno pero no se para del todo (más en razas rústicas que en híbridas).
  const floor = bird === "duck" ? 0.55 : 0.45;
  const f = dl.map((h) => Math.min(1, Math.max(floor, (h - 9) / 5)));
  const molt = lat >= 0 ? 9 : 3; // octubre en el norte, abril en el sur
  f[molt] *= 0.6;
  const total = f.reduce((a, b) => a + b, 0);
  return f.map((v) => v / total);
}

export type EggsInput = {
  lat: number;
  breed: Breed;
  birds: number;
  eggsPerWeek: number; // consumo de la casa
  year: 0 | 1 | 2;
  eggPrice: number | null; // por docena
  feedPrice: number | null; // por kg
};

/**
 * Aves recomendadas: las que cubren vuestro consumo todos los meses salvo los dos más flojos
 * (pleno invierno o muda), con un mínimo de 3 porque son animales sociales.
 */
export function birdsNeeded(eggsPerWeek: number, breed: Breed, year: 0 | 1 | 2 = 0, lat = 40) {
  const shape = layShape(lat, breed.bird);
  const perBirdYear = breed.eggsYear * AGE_FACTOR[year];
  const need = shape
    .map((s, m) => ((eggsPerWeek / 7) * DAYS_IN_MONTH[m]) / (perBirdYear * s))
    .sort((a, b) => b - a);
  return Math.max(3, Math.ceil(need[2] - 0.05));
}

export function eggs(i: EggsInput) {
  const shape = layShape(i.lat, i.breed.bird);
  const perYear = i.breed.eggsYear * AGE_FACTOR[i.year] * i.birds;
  const wantMonth = (m: number) => (i.eggsPerWeek / 7) * DAYS_IN_MONTH[m];
  const months = shape.map((s, m) => {
    const laid = perYear * s;
    return { laid, want: wantMonth(m), balance: laid - wantMonth(m) };
  });
  const b = BIRD[i.breed.bird];
  const feedKgYear = (b.feedG / 1000) * 365 * i.birds;
  const eatenYear = months.reduce((a, m) => a + Math.min(m.laid, m.want), 0);
  const surplusYear = months.reduce((a, m) => a + Math.max(0, m.balance), 0);
  const feedCost = i.feedPrice === null ? null : feedKgYear * i.feedPrice;
  return {
    months,
    perYear,
    perWeekAvg: perYear / 52,
    lowMonth: months.reduce((lo, m, idx) => (m.laid < months[lo].laid ? idx : lo), 0),
    shortMonths: months.filter((m) => m.balance < 0).length,
    eatenYear,
    surplusYear,
    feedKgYear,
    feedKgMonth: feedKgYear / 12,
    waterLDay: b.waterL * i.birds,
    houseM2: b.houseM2 * i.birds,
    runM2: b.runM2 * i.birds,
    perchM: (b.perchCm * i.birds) / 100,
    nests: b.perNest ? Math.ceil(i.birds / b.perNest) : 0,
    feedCost,
    storeValue: i.eggPrice === null ? null : (eatenYear / 12) * i.eggPrice,
    costPerDozen: feedCost === null || !perYear ? null : feedCost / (perYear / 12),
  };
}
