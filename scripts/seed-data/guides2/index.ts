/**
 * 16 guías prácticas ligadas a los productos nuevos: energía de respaldo, viento y agua,
 * agua caliente solar, saneamiento, agua segura, compost, semillas, hidroponía, despensa,
 * incubación, cercado, cabras, cocina sin red, seguridad, taller y oficios caseros.
 */
import type { A, Body } from "../articles";
import * as S from "./sources";
import { BACKUP_ES, BACKUP_EN, WIND_ES, WIND_EN, SOLARHW_ES, SOLARHW_EN } from "./energy";
import { SANITATION_ES, SANITATION_EN, SAFEWATER_ES, SAFEWATER_EN } from "./water";
import { COMPOST_ES, COMPOST_EN, SEEDS_ES, SEEDS_EN, HYDRO_ES, HYDRO_EN } from "./grow";
import { PANTRY_ES, PANTRY_EN, INCUBATION_ES, INCUBATION_EN, FENCE_ES, FENCE_EN, GOATS_ES, GOATS_EN } from "./food";
import { COOKING_ES, COOKING_EN, SAFETY_ES, SAFETY_EN, WORKSHOP_ES, WORKSHOP_EN, CRAFTS_ES, CRAFTS_EN } from "./home";
import { BACKUP_DE, WIND_DE, SOLARHW_DE, SANITATION_DE, SAFEWATER_DE } from "./de-a";
import { COMPOST_DE, SEEDS_DE, HYDRO_DE, PANTRY_DE, INCUBATION_DE, FENCE_DE, GOATS_DE } from "./de-b";
import { COOKING_DE, SAFETY_DE, WORKSHOP_DE, CRAFTS_DE } from "./de-c";
import { BACKUP_FR, WIND_FR, SOLARHW_FR, SANITATION_FR, SAFEWATER_FR } from "./fr-a";
import { COMPOST_FR, SEEDS_FR, HYDRO_FR, PANTRY_FR, INCUBATION_FR, FENCE_FR, GOATS_FR } from "./fr-b";
import { COOKING_FR, SAFETY_FR, WORKSHOP_FR, CRAFTS_FR } from "./fr-c";

export const PRACTICAL_ARTICLES: A[] = [
  { key: "backup-power", category: "solar", related: ["estacion-de-energia-portatil", "panel-solar-plegable", "generador-auxiliar", "radio-de-emergencia"],
    sources: [S.BOBVILA_PS, S.POWEROUTAGE_FRIDGE, S.FDA_OUTAGE, S.FOODSAFETY_OUTAGE, S.CDC_CO, S.CPSC_GEN, S.READY_KIT, S.SLASHGEAR_PS], es: BACKUP_ES, en: BACKUP_EN },
  { key: "wind-hydro", category: "solar", related: ["aerogenerador-domestico", "microturbina-hidroelectrica", "monitor-de-energia"],
    sources: [S.MIZZOU_WIND, S.UNL_WIND, S.DOE_WIND, S.ASES_SAGRILLO, S.GBA_WIND, S.LBORO_WIND, S.DOE_HYDRO, S.NRCAN_HYDRO, S.ATTRA_HYDRO], es: WIND_ES, en: WIND_EN },
  { key: "solar-hot-water", category: "solar", related: ["solar-termico-agua-caliente", "monitor-de-energia"],
    sources: [S.DOE_SWH, S.IEA_STAG, S.SRCC_FREEZE, S.HEATINGHELP_SOLAR], es: SOLARHW_ES, en: SOLARHW_EN },
  { key: "off-grid-sanitation", category: "water", related: ["bano-seco-compostador", "reutilizacion-aguas-grises", "depuradora-aguas-residuales"],
    sources: [S.HUMANURE, S.CAT_TOILET, S.ECOSAN_STORAGE, S.GREYWATER_ACTION, S.OASIS_L2L, S.SFPUC_L2L, S.EPA_SEPTIC, S.TAMU_WETLAND, S.UNHABITAT_WETLAND, S.PERMIES_ODORS, S.SUSANA_FLIES], es: SANITATION_ES, en: SANITATION_EN },
  { key: "safe-water", category: "water", related: ["filtro-de-agua-por-gravedad", "desinfeccion-uv", "kit-analisis-de-agua", "bomba-manual-de-agua"],
    sources: [S.CDC_WATER, S.EPA_DISINFECT, S.CDC_STORE, S.READY_WATER, S.CQ_CERAMIC], es: SAFEWATER_ES, en: SAFEWATER_EN },
  { key: "compost", category: "gardening", related: ["compostador-domestico", "vermicompostador", "trituradora-de-restos-vegetales", "medidor-de-suelo"],
    sources: [S.UGA_COMPOST, S.CORNELL_COMPOST, S.UMASS_COMPOST, S.UMN_MANURE, S.NCSU_VERMI, S.OKSTATE_VERMI, S.UGA_VERMI, S.MSSTATE_VERMI, S.GREENACTION_VERMI], es: COMPOST_ES, en: COMPOST_EN },
  { key: "seeds", category: "gardening", related: ["bandejas-de-semillero", "kit-conservacion-de-semillas", "semillas-de-huerto"],
    sources: [S.UMN_SEEDS, S.UCONN_SEEDS, S.USU_SEEDS, S.ILLINOIS_SAVE, S.UCANR_ISOLATION, S.MSU_ISOLATION, S.SSE_ISOLATION, S.ILLINOIS_OP, S.UCIPM_GNATS, S.OKSTATE_GNATS], es: SEEDS_ES, en: SEEDS_EN },
  { key: "hydroponics", category: "gardening", related: ["sistema-de-hidroponia"],
    sources: [S.UMN_HYDRO, S.PSU_HYDRO, S.UF_KRATKY, S.VT_DWC, S.GG_HOTROOTS], es: HYDRO_ES, en: HYDRO_EN },
  { key: "long-term-pantry", category: "preparedness", related: ["cubos-alimentarios-hermeticos", "molino-de-cereales-manual", "almacenamiento-raices-tuberculos"],
    sources: [S.USU_STORAGE, S.USU_FACTORS, S.USU_PACKAGING, S.UMASS_STORAGECROPS, S.UAF_CELLAR, S.MIZZOU_STORAGE], es: PANTRY_ES, en: PANTRY_EN },
  { key: "incubation", category: "rural_life", related: ["incubadora-de-huevos", "comederos-bebederos-automaticos"],
    sources: [S.MSSTATE_HATCH, S.TAMU_HATCH, S.UNL_INCUBATION, S.BYC_CALIBRATE, S.BYC_DRY, S.BRINSEA_POWER, S.BYC_POWER], es: INCUBATION_ES, en: INCUBATION_EN },
  { key: "predator-fencing", category: "rural_life", related: ["cercado-electrico-solar", "comederos-bebederos-automaticos", "gallinero"],
    sources: [S.MSU_FENCE, S.UMAINE_FENCE, S.PREMIER_FAQ, S.PREMIER_NETFAQ], es: FENCE_ES, en: FENCE_EN },
  { key: "dairy-goats", category: "rural_life", related: ["equipo-de-ordeno", "equipo-para-queso"],
    sources: [S.UGA_GOATMILK, S.UF_MASTITIS, S.USDA_GOATS, S.OSU_PASTEURIZE, S.OHIO_PASTEURIZE, S.NMSU_CHEESE, S.PERMIES_GOATS, S.OSU_MINERALS, S.MSSTATE_GOATMIN], es: GOATS_ES, en: GOATS_EN },
  { key: "off-grid-cooking", category: "homes", related: ["cocina-de-lena", "horno-solar"],
    sources: [S.UIDAHO_CREOSOTE, S.MIZZOU_WOOD, S.PERMIES_COOKSTOVE, S.SOLARCOOKING_SAFETY, S.SOLARCOOKING_INTRO, S.HEARTH_SUMMER, S.PERMIES_SUMMERCOOK], es: COOKING_ES, en: COOKING_EN },
  { key: "home-safety", category: "preparedness", related: ["detector-de-monoxido", "detector-de-humo", "extintor-domestico", "radio-de-emergencia"],
    sources: [S.REDCROSS_ALARMS, S.CPSC_COALARM, S.USFA_EXT, S.ILLINOIS_KITCHENFIRE, S.BU_PASS, S.CDC_CO], es: SAFETY_ES, en: SAFETY_EN },
  { key: "home-workshop", category: "tools", related: ["banco-de-trabajo", "tornillo-de-banco", "afiladora-de-herramientas", "equipo-de-soldadura", "compresor-de-aire", "herramientas-de-carpinteria"],
    sources: [S.UF_SHARPEN, S.UCANR_SHARPEN, S.KSU_TOOLS, S.MASS_WELDING, S.OSHA_WELDING], es: WORKSHOP_ES, en: WORKSHOP_EN },
  { key: "home-crafts", category: "homes", related: ["kit-para-hacer-jabon", "lavado-manual-de-ropa", "tendedero-solar", "kit-para-hacer-velas", "kit-de-costura", "kit-reparacion-calzado"],
    sources: [S.BRAMBLE_CP, S.SOAPQUEEN_LYE, S.USU_BEESWAX, S.CANDLESCIENCE_MELT], es: CRAFTS_ES, en: CRAFTS_EN },
];

export const PRACTICAL_DE: Record<string, Body> = {
  "backup-power": BACKUP_DE, "wind-hydro": WIND_DE, "solar-hot-water": SOLARHW_DE, "off-grid-sanitation": SANITATION_DE,
  "safe-water": SAFEWATER_DE, compost: COMPOST_DE, seeds: SEEDS_DE, hydroponics: HYDRO_DE, "long-term-pantry": PANTRY_DE,
  incubation: INCUBATION_DE, "predator-fencing": FENCE_DE, "dairy-goats": GOATS_DE, "off-grid-cooking": COOKING_DE,
  "home-safety": SAFETY_DE, "home-workshop": WORKSHOP_DE, "home-crafts": CRAFTS_DE,
};

export const PRACTICAL_FR: Record<string, Body> = {
  "backup-power": BACKUP_FR, "wind-hydro": WIND_FR, "solar-hot-water": SOLARHW_FR, "off-grid-sanitation": SANITATION_FR,
  "safe-water": SAFEWATER_FR, compost: COMPOST_FR, seeds: SEEDS_FR, hydroponics: HYDRO_FR, "long-term-pantry": PANTRY_FR,
  incubation: INCUBATION_FR, "predator-fencing": FENCE_FR, "dairy-goats": GOATS_FR, "off-grid-cooking": COOKING_FR,
  "home-safety": SAFETY_FR, "home-workshop": WORKSHOP_FR, "home-crafts": CRAFTS_FR,
};
