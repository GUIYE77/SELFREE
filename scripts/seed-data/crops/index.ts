/**
 * Las 6 guías de cultivo (ES, EN, DE, FR). Basadas en servicios de extensión agraria, la RHS y
 * experiencias de propietarios en comunidades de usuarios. Sin leyes ni trámites: la misma guía en todos los países.
 */
import type { A, Body } from "../articles";
import * as S from "./sources";
import { SUMMER_ES, SUMMER_EN, SUMMER_DE, SUMMER_FR } from "./summer";
import { COOL_ES, COOL_EN, COOL_DE, COOL_FR } from "./cool";
import { STAPLE_ES, STAPLE_EN, STAPLE_DE, STAPLE_FR } from "./staple";
import { FRUIT_ES, FRUIT_EN, FRUIT_DE, FRUIT_FR } from "./fruit";
import { BERRIES_ES, BERRIES_EN, BERRIES_DE, BERRIES_FR } from "./berries";
import { PERENNIAL_ES, PERENNIAL_EN, PERENNIAL_DE, PERENNIAL_FR } from "./perennial";

const GARDEN = ["semillas-de-huerto", "herramientas-de-huerto", "riego-por-goteo"];

export const CROP_ARTICLES: A[] = [
  {
    key: "summer-vegetables", category: "gardening", related: [...GARDEN, "invernadero"],
    sources: [S.UMD_TRANSPLANTS, S.PURDUE_TIMING, S.UGA_SOIL, S.RHS_TENDER, S.MSU_HARDEN, S.UVM_HARDEN, S.ILLINOIS_EARLY, S.UCANR_SEED, S.UCIPM_BER, S.UDEL_BER, S.RHS_BER, S.UMN_CORN, S.PURDUE_CORN],
    es: SUMMER_ES, en: SUMMER_EN,
  },
  {
    key: "cool-season-vegetables", category: "gardening", related: [...GARDEN, "invernadero"],
    sources: [S.PSU_COOL, S.OSU_COLD, S.SDSU_FROST, S.RHS_BOLT, S.MSU_BOLT, S.UMD_LETTUCE, S.GARDENORG_FALL, S.CORNELL_SUCC, S.OSU_GARLIC, S.UMN_GARLIC, S.GFM_GARLIC, S.WSU_DAYLENGTH],
    es: COOL_ES, en: COOL_EN,
  },
  {
    key: "calorie-crops", category: "gardening", related: [...GARDEN, "equipos-de-conservacion"],
    sources: [S.MEN_STAPLE, S.GROWBIO_CAL, S.UMN_POTATO, S.UMAINE_POTATO, S.USU_POTATO, S.PSU_SWEETPOTATO, S.UMASS_SWEETPOTATO, S.UDEL_SQUASH, S.ISU_STORAGE, S.WSU_DRYBEAN, S.WSU_BEAN_POST, S.PERMIES_CAL, S.PERMIES_CAL2, S.PERMIES_DRYBEAN],
    es: STAPLE_ES, en: STAPLE_EN,
  },
  {
    key: "fruit-trees", category: "gardening", related: ["herramientas-de-huerto", "riego-por-goteo", "equipos-de-conservacion"],
    sources: [S.OSU_TREEFRUIT, S.OKSTATE_FRUIT, S.AZ_CHILL, S.NCSU_FRUIT, S.UCIPM_CITRUS, S.UGA_CITRUS, S.LSU_COLD, S.UCIPM_CURL, S.PSU_THIN, S.UCIPM_THIN, S.OSU_THIN, S.PERMIES_ORCHARD, S.PERMIES_ORCHARD2, S.PERMIES_ORCHARD3],
    es: FRUIT_ES, en: FRUIT_EN,
  },
  {
    key: "berries", category: "gardening", related: ["herramientas-de-huerto", "riego-por-goteo", "equipos-de-conservacion"],
    sources: [S.WISC_FRUIT, S.UMASS_BERRIES, S.ILLINOIS_BERRIES, S.PSU_STRAW, S.CSU_STRAW, S.UMD_STRAW, S.OSU_RASP, S.UCONN_BRAMBLES, S.RUTGERS_BLUE, S.WSU_BERRIES, S.UCANR_BERRIES, S.OHIO_GRAPE, S.USU_GRAPE, S.OSU_GRAPE, S.PERMIES_BLUE, S.PERMIES_BLUE2],
    es: BERRIES_ES, en: BERRIES_EN,
  },
  {
    key: "perennials-herbs", category: "gardening", related: GARDEN,
    sources: [S.VT_ASPARAGUS, S.UMASS_ASPARAGUS, S.OKSTATE_ASPARAGUS, S.OHIO_RHUBARB, S.PURDUE_RHUBARB, S.WSU_RHUBARB, S.WISC_RHUBARB, S.UCANR_ARTICHOKE, S.USU_ARTICHOKE, S.UMAINE_ARTICHOKE, S.RHS_HERBS, S.UGA_HERBS, S.ILLINOIS_CONTAINER, S.PERMIES_PERENNIAL],
    es: PERENNIAL_ES, en: PERENNIAL_EN,
  },
];

export const CROP_DE: Record<string, Body> = {
  "summer-vegetables": SUMMER_DE, "cool-season-vegetables": COOL_DE, "calorie-crops": STAPLE_DE,
  "fruit-trees": FRUIT_DE, berries: BERRIES_DE, "perennials-herbs": PERENNIAL_DE,
};
export const CROP_FR: Record<string, Body> = {
  "summer-vegetables": SUMMER_FR, "cool-season-vegetables": COOL_FR, "calorie-crops": STAPLE_FR,
  "fruit-trees": FRUIT_FR, berries: BERRIES_FR, "perennials-herbs": PERENNIAL_FR,
};
