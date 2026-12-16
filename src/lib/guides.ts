/** Orden de lectura recomendado de las guías (por translationKey) y su ilustración. */
export const GUIDE_ORDER = [
  "start-self-sufficiency",
  "home-garden",
  "summer-vegetables",
  "cool-season-vegetables",
  "calorie-crops",
  "fruit-trees",
  "berries",
  "perennials-herbs",
  "greenhouse",
  "backyard-chickens",
  "backyard-ducks",
  "beekeeping",
  "rainwater",
  "well-water",
  "size-solar",
  "food-preservation",
  "biomass-heating",
];

export const GUIDE_ART: Record<string, string> = {
  "start-self-sufficiency": "",
  "home-garden": "seeds",
  "summer-vegetables": "tomato",
  "cool-season-vegetables": "cabbage",
  "calorie-crops": "potato",
  "fruit-trees": "fruit_tree",
  berries: "berries",
  "perennials-herbs": "herbs",
  greenhouse: "greenhouse",
  "backyard-chickens": "chicken_coop",
  "backyard-ducks": "duck",
  beekeeping: "beehive",
  rainwater: "",
  "well-water": "water_filter",
  "size-solar": "",
  "food-preservation": "preservation",
  "biomass-heating": "biomass",
};

export function sortGuides<T extends { translationKey: string }>(list: T[]): T[] {
  const rank = (k: string) => { const i = GUIDE_ORDER.indexOf(k); return i === -1 ? GUIDE_ORDER.length : i; };
  return list.map((a, i) => ({ a, i })).sort((x, y) => rank(x.a.translationKey) - rank(y.a.translationKey) || x.i - y.i).map((x) => x.a);
}

export const GUIDE_AREAS_LIST = ["energy", "water", "food", "housing"] as const;
export type GuideArea = (typeof GUIDE_AREAS_LIST)[number];

/** Áreas de cada guía; una guía general aparece en todas. */
const GUIDE_AREAS: Record<string, GuideArea[]> = {
  "start-self-sufficiency": ["energy", "water", "food", "housing"],
  "home-garden": ["food"],
  "summer-vegetables": ["food"],
  "cool-season-vegetables": ["food"],
  "calorie-crops": ["food"],
  "fruit-trees": ["food"],
  berries: ["food"],
  "perennials-herbs": ["food"],
  greenhouse: ["food"],
  "backyard-chickens": ["food"],
  "backyard-ducks": ["food"],
  beekeeping: ["food"],
  rainwater: ["water"],
  "well-water": ["water"],
  "size-solar": ["energy"],
  "food-preservation": ["food"],
  "biomass-heating": ["energy", "housing"],
};
const CATEGORY_AREA: Record<string, GuideArea> = { solar: "energy", water: "water", gardening: "food", rural_life: "food", preparedness: "food", homes: "housing", tools: "housing", comparisons: "housing", self_sufficiency: "housing" };

export function guideAreas(a: { translationKey: string; category: string }): GuideArea[] {
  return GUIDE_AREAS[a.translationKey] ?? [CATEGORY_AREA[a.category] ?? "housing"];
}
