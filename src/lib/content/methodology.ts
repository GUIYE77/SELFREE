/** Página de metodología: se genera a partir de los textos y las fuentes de las tres calculadoras. */
import type { Locale } from "../i18n/config";
import { TOOL_TEXT } from "../tools/text";
import { TOOL_PRICES } from "../tools/prices";
import { TOOL_COUNTRIES } from "../tools/places";

const INTRO: Record<Locale, { title: string; description: string; principles: string; climate: string; prices: string; country: string; item: string; status: string }> = {
  es: {
    title: "Metodología y fuentes",
    description: "Cómo calculan las calculadoras de Selfree y de dónde sale cada dato.",
    principles: `## Principios

- **No inventamos datos.** Cada precio indica si es un *dato verificado* (fuente oficial), una *estimación* (fuente secundaria o rango de presupuestos) o *tu dato*.
- **Si falta un dato, lo decimos** y te pedimos que lo escribas.
- **Todo se puede ajustar.** Los precios y la lluvia se pueden cambiar por los de tu zona.
- **Son estimaciones para orientarte, no presupuestos.**`,
    climate: `## Clima\n\n- **Producción solar:** PVGIS 5.3 (Centro Común de Investigación de la Comisión Europea), inclinación y orientación óptimas y 14 % de pérdidas. [re.jrc.ec.europa.eu/pvg_tools](https://re.jrc.ec.europa.eu/pvg_tools/en/)\n- **Lluvia:** NASA POWER, climatología mensual (PRECTOTCORR). Es una rejilla de unos 50 km: en zonas de montaña o costa puede diferir de la de tu pueblo. [power.larc.nasa.gov](https://power.larc.nasa.gov/)\n- **Horas de luz:** fórmula astronómica según la latitud.\n- **Heladas y temperaturas:** NASA POWER, 20 años (2005–2024) de temperaturas mínimas y máximas diarias a 2 m. Junto al mar se combina con la celda vecina de tierra.`,
    prices: "## Precios por país",
    country: "País", item: "Dato", status: "Tipo",
  },
  en: {
    title: "Methodology and sources",
    description: "How Selfree's calculators work and where every figure comes from.",
    principles: `## Principles

- **We don't make up data.** Every price says whether it is *verified* (official source), an *estimate* (secondary source or quote range) or *your figure*.
- **If a figure is missing, we say so** and ask you to enter it.
- **Everything can be adjusted.** Prices and rainfall can be changed to match your area.
- **These are estimates to guide you, not quotes.**`,
    climate: `## Climate\n\n- **Solar output:** PVGIS 5.3 (European Commission Joint Research Centre), optimal tilt and azimuth, 14% system losses. [re.jrc.ec.europa.eu/pvg_tools](https://re.jrc.ec.europa.eu/pvg_tools/en/)\n- **Rainfall:** NASA POWER monthly climatology (PRECTOTCORR). It is a grid of about 50 km, so in mountain or coastal areas it may differ from your town. [power.larc.nasa.gov](https://power.larc.nasa.gov/)\n- **Daylight:** astronomical formula from latitude.\n- **Frost and temperatures:** NASA POWER, 20 years (2005–2024) of daily minimum and maximum temperatures at 2 m. By the sea it is blended with the neighbouring land cell.`,
    prices: "## Prices by country",
    country: "Country", item: "Figure", status: "Type",
  },
  de: {
    title: "Methodik und Quellen",
    description: "Wie die Rechner von Selfree rechnen und woher jede Zahl stammt.",
    principles: `## Grundsätze

- **Wir erfinden keine Daten.** Jeder Preis zeigt, ob er *geprüft* (amtliche Quelle), eine *Schätzung* (Sekundärquelle oder Angebotsspanne) oder *dein Wert* ist.
- **Fehlt ein Wert, sagen wir es** und bitten dich, ihn einzugeben.
- **Alles ist anpassbar.** Preise und Niederschlag kannst du an deine Gegend anpassen.
- **Es sind Schätzungen zur Orientierung, keine Angebote.**`,
    climate: `## Klima\n\n- **Solarertrag:** PVGIS 5.3 (Gemeinsame Forschungsstelle der EU-Kommission), optimale Neigung und Ausrichtung, 14 % Systemverluste. [re.jrc.ec.europa.eu/pvg_tools](https://re.jrc.ec.europa.eu/pvg_tools/en/)\n- **Niederschlag:** NASA POWER, monatliche Klimatologie (PRECTOTCORR). Raster von etwa 50 km: in Berg- oder Küstenlagen kann er von deinem Ort abweichen. [power.larc.nasa.gov](https://power.larc.nasa.gov/)\n- **Tageslicht:** astronomische Formel nach Breitengrad.\n- **Frost und Temperaturen:** NASA POWER, 20 Jahre (2005–2024) tägliche Minimum- und Maximumtemperaturen in 2 m Höhe. Am Meer wird mit der benachbarten Landzelle gemittelt.`,
    prices: "## Preise nach Land",
    country: "Land", item: "Wert", status: "Art",
  },
  fr: {
    title: "Méthodologie et sources",
    description: "Comment calculent les calculateurs de Selfree et d'où vient chaque chiffre.",
    principles: `## Principes

- **Nous n'inventons pas de données.** Chaque prix indique s'il est *vérifié* (source officielle), une *estimation* (source secondaire ou fourchette de devis) ou *ta donnée*.
- **S'il manque une donnée, nous le disons** et te demandons de la saisir.
- **Tout est modifiable.** Les prix et la pluie peuvent être adaptés à ta région.
- **Ce sont des estimations pour t'orienter, pas des devis.**`,
    climate: `## Climat\n\n- **Production solaire :** PVGIS 5.3 (Centre commun de recherche de la Commission européenne), inclinaison et orientation optimales, 14 % de pertes. [re.jrc.ec.europa.eu/pvg_tools](https://re.jrc.ec.europa.eu/pvg_tools/en/)\n- **Pluie :** NASA POWER, climatologie mensuelle (PRECTOTCORR). Grille d'environ 50 km : en montagne ou sur la côte, elle peut différer de celle de ta commune. [power.larc.nasa.gov](https://power.larc.nasa.gov/)\n- **Durée du jour :** formule astronomique selon la latitude.\n- **Gel et températures :** NASA POWER, 20 ans (2005–2024) de températures minimales et maximales quotidiennes à 2 m. Près de la mer, combinées avec la maille voisine sur terre.`,
    prices: "## Prix par pays",
    country: "Pays", item: "Donnée", status: "Type",
  },
};

const NAMES: Record<string, Record<Locale, string>> = {
  US: { es: "Estados Unidos", en: "United States", de: "USA", fr: "États-Unis" },
  ES: { es: "España", en: "Spain", de: "Spanien", fr: "Espagne" },
  DE: { es: "Alemania", en: "Germany", de: "Deutschland", fr: "Allemagne" },
  FR: { es: "Francia", en: "France", de: "Frankreich", fr: "France" },
  CA: { es: "Canadá", en: "Canada", de: "Kanada", fr: "Canada" },
  GB: { es: "Reino Unido", en: "United Kingdom", de: "Vereinigtes Königreich", fr: "Royaume-Uni" },
  IE: { es: "Irlanda", en: "Ireland", de: "Irland", fr: "Irlande" },
  AU: { es: "Australia", en: "Australia", de: "Australien", fr: "Australie" },
};

export function methodology(lang: Locale) {
  const I = INTRO[lang];
  const T = TOOL_TEXT[lang];
  const tools = (["solar", "eggs", "water", "sowing"] as const)
    .map((id) => `## ${T.tools[id].name}\n\n${T[id].how.map((h) => `- ${h}`).join("\n")}`)
    .join("\n\n");
  const label = { pvPerKwp: T.solar.pvCost, batteryPerKwh: T.solar.batCost, eggsDozen: T.eggs.eggPrice, feedKg: T.eggs.feedPrice, waterM3: T.water.waterPrice } as const;
  const rows: string[] = [];
  for (const c of TOOL_COUNTRIES) {
    const p = TOOL_PRICES[c];
    for (const k of Object.keys(label) as (keyof typeof label)[]) {
      const x = p[k];
      if (!x) {
        rows.push(`| ${NAMES[c][lang]} | ${label[k]} | ${T.missing} |  |`);
        continue;
      }
      rows.push(`| ${NAMES[c][lang]} | ${label[k]} | ${x.status === "verified" ? T.verified : T.estimate} | [${x.source.replace(/\|/g, "/")}](${x.url}) · ${x.date} |`);
    }
  }
  const table = `| ${I.country} | ${I.item} | ${I.status} | ${T.source} |\n|---|---|---|---|\n${rows.join("\n")}`;
  const elec = { es: "El precio de la luz sale de Eurostat (UE), EIA (EE. UU., por estado), Ofgem (Reino Unido), AER (Australia, por estado) y una estimación para Canadá.", en: "Electricity prices come from Eurostat (EU), EIA (US, by state), Ofgem (UK), AER (Australia, by state) and an estimate for Canada.", de: "Strompreise stammen von Eurostat (EU), EIA (USA, nach Bundesstaat), Ofgem (UK), AER (Australien, nach Bundesstaat) und einer Schätzung für Kanada.", fr: "Le prix de l'électricité vient d'Eurostat (UE), de l'EIA (États-Unis, par État), d'Ofgem (Royaume-Uni), de l'AER (Australie, par État) et d'une estimation pour le Canada." }[lang];
  return { title: I.title, description: I.description, body: [I.principles, tools, I.climate, `${I.prices}\n\n${elec}\n\n${table}`, `> ${T.disclaimer}`].join("\n\n") };
}
