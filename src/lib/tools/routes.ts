/** Calculadoras y su dirección en cada idioma (/es/calculadora/huevos, /en/calculator/eggs…). */
import type { Locale } from "@/lib/i18n/config";

export const TOOLS = ["solar", "eggs", "water", "sowing"] as const;
export type ToolId = (typeof TOOLS)[number];

export const TOOL_SLUGS: Record<ToolId, Record<Locale, string>> = {
  solar: { es: "solar", en: "solar", de: "solar", fr: "solaire" },
  eggs: { es: "huevos", en: "eggs", de: "eier", fr: "oeufs" },
  water: { es: "agua", en: "water", de: "wasser", fr: "eau" },
  sowing: { es: "siembra", en: "planting", de: "aussaat", fr: "semis" },
};

/** Guía relacionada con cada calculadora (translationKey de la tabla de artículos). */
export const TOOL_GUIDE: Record<ToolId, string> = { solar: "size-solar", eggs: "backyard-chickens", water: "rainwater", sowing: "home-garden" };

/** Ilustración de cada calculadora. */
export const TOOL_ART: Record<ToolId, string> = { solar: "solar_panel", eggs: "chicken_coop", water: "rain_kit", sowing: "seeds" };

export function toolFromSlug(lang: Locale, slug: string): ToolId | null {
  return TOOLS.find((t) => TOOL_SLUGS[t][lang] === slug) ?? null;
}
