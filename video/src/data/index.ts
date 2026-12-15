import t_apicultura_en from "./apicultura-en.json";
import t_apicultura_es from "./apicultura-es.json";
import t_biomasa_en from "./biomasa-en.json";
import t_biomasa_es from "./biomasa-es.json";
import t_conservas_en from "./conservas-en.json";
import t_conservas_es from "./conservas-es.json";
import t_empezar_en from "./empezar-en.json";
import t_empezar_es from "./empezar-es.json";
import t_gallinas_en from "./gallinas-en.json";
import t_gallinas_es from "./gallinas-es.json";
import t_huerto_en from "./huerto-en.json";
import t_huerto_es from "./huerto-es.json";
import t_invernadero_en from "./invernadero-en.json";
import t_invernadero_es from "./invernadero-es.json";
import t_lluvia_en from "./lluvia-en.json";
import t_lluvia_es from "./lluvia-es.json";
import t_patos_en from "./patos-en.json";
import t_patos_es from "./patos-es.json";
import t_pozo_en from "./pozo-en.json";
import t_pozo_es from "./pozo-es.json";
import t_selfree_en from "./selfree-en.json";
import t_selfree_es from "./selfree-es.json";
import t_solar_en from "./solar-en.json";
import t_solar_es from "./solar-es.json";

export const TIMINGS = {
  "apicultura-en": t_apicultura_en,
  "apicultura-es": t_apicultura_es,
  "biomasa-en": t_biomasa_en,
  "biomasa-es": t_biomasa_es,
  "conservas-en": t_conservas_en,
  "conservas-es": t_conservas_es,
  "empezar-en": t_empezar_en,
  "empezar-es": t_empezar_es,
  "gallinas-en": t_gallinas_en,
  "gallinas-es": t_gallinas_es,
  "huerto-en": t_huerto_en,
  "huerto-es": t_huerto_es,
  "invernadero-en": t_invernadero_en,
  "invernadero-es": t_invernadero_es,
  "lluvia-en": t_lluvia_en,
  "lluvia-es": t_lluvia_es,
  "patos-en": t_patos_en,
  "patos-es": t_patos_es,
  "pozo-en": t_pozo_en,
  "pozo-es": t_pozo_es,
  "selfree-en": t_selfree_en,
  "selfree-es": t_selfree_es,
  "solar-en": t_solar_en,
  "solar-es": t_solar_es,
} as Record<string, import("../Short").Timing>;
