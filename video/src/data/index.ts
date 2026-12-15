import t_apicultura_es from "./apicultura-es.json";
import t_biomasa_es from "./biomasa-es.json";
import t_conservas_es from "./conservas-es.json";
import t_empezar_es from "./empezar-es.json";
import t_gallinas_es from "./gallinas-es.json";
import t_huerto_es from "./huerto-es.json";
import t_invernadero_es from "./invernadero-es.json";
import t_lluvia_es from "./lluvia-es.json";
import t_patos_es from "./patos-es.json";
import t_pozo_es from "./pozo-es.json";
import t_solar_es from "./solar-es.json";

export const TIMINGS = {
  "apicultura-es": t_apicultura_es,
  "biomasa-es": t_biomasa_es,
  "conservas-es": t_conservas_es,
  "empezar-es": t_empezar_es,
  "gallinas-es": t_gallinas_es,
  "huerto-es": t_huerto_es,
  "invernadero-es": t_invernadero_es,
  "lluvia-es": t_lluvia_es,
  "patos-es": t_patos_es,
  "pozo-es": t_pozo_es,
  "solar-es": t_solar_es,
} as Record<string, import("../Short").Timing>;
