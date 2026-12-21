/**
 * Plan del boletín mensual: UNA guía de la web al mes, elegida por temporada
 * (hemisferio norte, donde están la mayoría de los suscriptores).
 * Cada mes tiene 3 guías posibles y se va rotando año a año: 36 meses sin repetir.
 * Las claves son el `translationKey` de cada guía, así el enlace sale en el idioma del suscriptor.
 */
export const NEWSLETTER_PLAN: Record<number, [string, string, string]> = {
  1: ["seeds", "fruit-trees", "backup-power"],
  2: ["compost", "incubation", "size-solar"],
  3: ["backyard-chickens", "cool-season-vegetables", "greenhouse"],
  4: ["summer-vegetables", "beekeeping", "rainwater"],
  5: ["backyard-ducks", "predator-fencing", "perennials-herbs"],
  6: ["berries", "safe-water", "solar-hot-water"],
  7: ["food-preservation", "off-grid-cooking", "well-water"],
  8: ["dairy-goats", "hydroponics", "off-grid-sanitation"],
  9: ["calorie-crops", "long-term-pantry", "wind-hydro"],
  10: ["biomass-heating", "home-crafts", "home-workshop"],
  11: ["home-safety", "home-garden", "start-self-sufficiency"],
  12: ["start-self-sufficiency", "size-solar", "rainwater"],
};

/** Primer año del boletín: 2027 usa la 1.ª guía de cada mes, 2028 la 2.ª, 2029 la 3.ª… */
const FIRST_YEAR = 2027;

/** Guía del mes para un periodo AAAA-MM. */
export function guideForPeriod(period: string): string {
  const [y, m] = period.split("-").map(Number);
  const opts = NEWSLETTER_PLAN[m];
  return opts[(((y - FIRST_YEAR) % 3) + 3) % 3];
}
