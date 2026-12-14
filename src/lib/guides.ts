/** Orden de lectura recomendado de las guías (por translationKey) y su ilustración. */
export const GUIDE_ORDER = [
  "start-self-sufficiency",
  "home-garden",
  "backyard-chickens",
  "rainwater",
  "well-water",
  "size-solar",
  "food-preservation",
  "home-heating",
];

export const GUIDE_ART: Record<string, string> = {
  "start-self-sufficiency": "",
  "home-garden": "seeds",
  "backyard-chickens": "chicken_coop",
  rainwater: "",
  "well-water": "water_filter",
  "size-solar": "",
  "food-preservation": "preservation",
  "home-heating": "heating",
};

export function sortGuides<T extends { translationKey: string }>(list: T[]): T[] {
  const rank = (k: string) => { const i = GUIDE_ORDER.indexOf(k); return i === -1 ? GUIDE_ORDER.length : i; };
  return list.map((a, i) => ({ a, i })).sort((x, y) => rank(x.a.translationKey) - rank(y.a.translationKey) || x.i - y.i).map((x) => x.a);
}
