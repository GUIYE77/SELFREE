/**
 * Metodología y textos legales. El aviso legal, la privacidad y las cookies
 * están en legal-texts.ts. Los datos del titular no se escriben en el código:
 * se configuran con variables de entorno (ver legalOwner()).
 */
import { path, type Locale } from "../i18n/config";
import { COOKIES, LEGAL_NOTICE, PRIVACY } from "./legal-texts";

type Page = { title: string; description: string; body: string };

export const LEGAL: Record<"methodology" | "privacy" | "cookies" | "legal-notice", Record<Locale, Page>> = {
  methodology: {
    es: {
      title: "Metodología y fuentes",
      description: "Cómo calcula Selfree la inversión, el ahorro y el porcentaje de autosuficiencia, y de dónde proceden los datos.",
      body: `## Principios

- **No inventamos datos.** Cada cifra del informe indica si es un *dato verificado*, una *estimación de referencia*, *tu dato* o un *supuesto* del método.
- **Si falta un dato, lo decimos.** Los conceptos sin dato se excluyen de los totales y se te pide que lo introduzcas.
- **Fuentes configurables por país y región.** Los datos se mantienen desde el panel de administración con su fuente y fecha.

## Tipos de valores

| Tipo | Qué significa |
|---|---|
| Dato verificado | Procede de una fuente oficial o autorizada, revisada por el equipo. |
| Estimación de referencia | Valor de referencia con fuente, pendiente de verificación o de carácter aproximado. |
| Tu dato | Valor introducido por ti; tiene prioridad sobre el del país. |
| Supuesto | Regla técnica de dimensionado (no es un precio), editable y visible en el informe. |

## Cálculos principales

- **Tamaño del hogar:** escala de equivalencia de la OCDE modificada (1 / 0,5 / 0,3).
- **Energía solar:** kWp = consumo anual × cobertura ÷ producción anual por kWp. Sin baterías, la cobertura se limita al autoconsumo directo (supuesto).
- **Baterías:** kWh = consumo diario × cobertura × días de autonomía ÷ profundidad de descarga.
- **Agua de lluvia:** m³/año = superficie de tejado × precipitación (mm) × coeficiente de escorrentía ÷ 1000.
- **Alimentación:** cobertura limitada por un tope realista por escenario; superficie de huerto proporcional a las personas equivalentes.
- **Ahorro:** diferencia de gasto en energía, agua y alimentación antes y después.
- **Amortización:** inversión en equipos ÷ ahorro neto anual (descontado el mantenimiento). No incluye terreno ni mejoras de vivienda.
- **Ingreso recomendado:** gastos mensuales tras el proyecto × (1 + colchón de seguridad). Opcionalmente se suma el ahorro necesario para financiar la inversión en N años.
- **Autosuficiencia global:** media de la cobertura de energía, agua y alimentación ponderada por su gasto.

## Escenarios

- **Económico:** solar sin baterías, recogida de lluvia básica y huerto pequeño.
- **Equilibrado:** alcanza tu objetivo con baterías, filtración y gallinero (en entorno rural).
- **Completo:** tu objetivo con margen: más días de batería, sobredimensionado solar, generador (objetivos ≥ 75 %), invernadero, conservación y pozo si la lluvia no basta.

## Fuentes recomendadas para los datos de país

- Producción solar: PVGIS (Comisión Europea) o NREL PVWatts (EE. UU.).
- Precios de electricidad: Eurostat, reguladores nacionales de energía, EIA (EE. UU.).
- Salarios y gasto de los hogares: institutos nacionales de estadística, Eurostat, OCDE.
- Precipitación: servicios meteorológicos nacionales.

## Limitaciones

Los resultados son orientativos y no sustituyen un presupuesto profesional ni un estudio técnico.`,
    },
    en: {
      title: "Methodology & sources",
      description: "How Selfree calculates investment, savings and self-sufficiency, and where the data comes from.",
      body: `## Principles

- **We don't make up numbers.** Every figure in the report says whether it is *verified data*, a *reference estimate*, *your data* or a method *assumption*.
- **If data is missing, we say so.** Items without data are excluded from totals and you're asked to enter them.
- **Sources configurable by country and region.** Data is maintained from the admin panel with its source and date.

## Value types

| Type | Meaning |
|---|---|
| Verified data | From an official or authorised source, reviewed by the team. |
| Reference estimate | Sourced reference value, pending verification or approximate. |
| Your data | A value you entered; it overrides the country value. |
| Assumption | A technical sizing rule (not a price), editable and shown in the report. |

## Main calculations

- **Household size:** OECD-modified equivalence scale (1 / 0.5 / 0.3).
- **Solar:** kWp = annual use × coverage ÷ annual yield per kWp. Without batteries, coverage is capped at direct self-consumption (assumption).
- **Batteries:** kWh = daily use × coverage × days of autonomy ÷ depth of discharge.
- **Rainwater:** m³/year = roof area × rainfall (mm) × runoff coefficient ÷ 1000.
- **Food:** coverage capped at a realistic level per scenario; garden area proportional to equivalent adults.
- **Savings:** difference in energy, water and food spending before and after.
- **Payback:** equipment investment ÷ net annual savings (after maintenance). Excludes land and home improvements.
- **Recommended income:** monthly costs after the project × (1 + safety buffer), optionally plus the savings needed to fund the investment within N years.
- **Overall self-sufficiency:** energy, water and food coverage weighted by spending.

## Scenarios

- **Budget:** solar without batteries, basic rainwater harvesting and a small garden.
- **Balanced:** reaches your goal with batteries, filtration and chickens (rural settings).
- **Complete:** your goal with margin: more battery days, solar oversizing, generator (goals ≥ 75%), greenhouse, preserving, and a well if rain isn't enough.

## Recommended sources for country data

- Solar yield: PVGIS (European Commission) or NREL PVWatts (US).
- Electricity prices: Eurostat, national energy regulators, EIA (US).
- Wages and household spending: national statistics offices, Eurostat, OECD.
- Rainfall: national meteorological services.

## Limitations

Results are indicative and don't replace a professional quote or technical study.`,
    },
    de: {
      title: "Methodik & Quellen",
      description: "Wie Selfree Investition, Einsparungen und Selbstversorgung berechnet und woher die Daten stammen.",
      body: `## Grundsätze

- **Wir erfinden keine Zahlen.** Jede Zahl im Bericht zeigt, ob sie ein *geprüfter Wert*, eine *Referenzschätzung*, *deine Angabe* oder eine *Annahme* der Methode ist.
- **Fehlen Daten, sagen wir es.** Posten ohne Daten werden nicht in die Summen eingerechnet, und du wirst gebeten, sie einzugeben.
- **Quellen pro Land und Region konfigurierbar.** Die Daten werden im Verwaltungsbereich mit Quelle und Datum gepflegt.

## Arten von Werten

| Art | Bedeutung |
|---|---|
| Geprüfter Wert | Aus einer offiziellen oder autorisierten Quelle, vom Team geprüft. |
| Referenzschätzung | Referenzwert mit Quelle, noch nicht geprüft oder ungefähr. |
| Deine Angabe | Ein von dir eingegebener Wert; er ersetzt den Länderwert. |
| Annahme | Eine technische Auslegungsregel (kein Preis), änderbar und im Bericht sichtbar. |

## Wichtigste Berechnungen

- **Haushaltsgröße:** modifizierte OECD-Äquivalenzskala (1 / 0,5 / 0,3).
- **Solar:** kWp = Jahresverbrauch × Deckung ÷ Jahresertrag pro kWp. Ohne Speicher ist die Deckung auf den direkten Eigenverbrauch begrenzt (Annahme).
- **Speicher:** kWh = Tagesverbrauch × Deckung × Autonomietage ÷ Entladetiefe.
- **Regenwasser:** m³/Jahr = Dachfläche × Niederschlag (mm) × Abflussbeiwert ÷ 1000.
- **Ernährung:** Deckung je Szenario auf ein realistisches Maß begrenzt; Gartenfläche proportional zu den Äquivalenz-Erwachsenen.
- **Einsparung:** Differenz der Ausgaben für Energie, Wasser und Lebensmittel vorher und nachher.
- **Amortisation:** Investition in Ausrüstung ÷ jährliche Nettoeinsparung (nach Wartung). Ohne Grundstück und Umbauten.
- **Empfohlenes Einkommen:** monatliche Kosten nach dem Projekt × (1 + Sicherheitspuffer), optional plus die Ersparnis, die nötig ist, um die Investition in N Jahren zu finanzieren.
- **Gesamte Selbstversorgung:** Deckung bei Energie, Wasser und Ernährung, gewichtet nach Ausgaben.

## Szenarien

- **Sparsam:** Solar ohne Speicher, einfache Regenwassernutzung und ein kleiner Garten.
- **Ausgewogen:** erreicht dein Ziel mit Speicher, Filterung und Hühnern (ländliche Lage).
- **Komplett:** dein Ziel mit Reserve: mehr Speichertage, größere Solaranlage, Generator (Ziele ≥ 75 %), Gewächshaus, Haltbarmachen und ein Brunnen, wenn der Regen nicht reicht.

## Empfohlene Quellen für Länderdaten

- Solarertrag: PVGIS (Europäische Kommission) oder NREL PVWatts (USA).
- Strompreise: Eurostat, nationale Energieregulierer, EIA (USA).
- Löhne und Haushaltsausgaben: nationale Statistikämter, Eurostat, OECD.
- Niederschlag: nationale Wetterdienste.

## Grenzen

Die Ergebnisse sind Richtwerte und ersetzen kein Fachangebot und keine technische Planung.`,
    },
    fr: {
      title: "Méthodologie et sources",
      description: "Comment Selfree calcule l’investissement, les économies et l’autonomie, et d’où viennent les données.",
      body: `## Principes

- **Nous n’inventons pas de chiffres.** Chaque chiffre du rapport indique s’il s’agit d’une *donnée vérifiée*, d’une *estimation de référence*, de *votre donnée* ou d’une *hypothèse* de la méthode.
- **S’il manque une donnée, nous le disons.** Les postes sans données sont exclus des totaux et vous êtes invité à les saisir.
- **Sources configurables par pays et région.** Les données sont gérées depuis le panneau d’administration avec leur source et leur date.

## Types de valeurs

| Type | Signification |
|---|---|
| Donnée vérifiée | Issue d’une source officielle ou autorisée, revue par l’équipe. |
| Estimation de référence | Valeur de référence sourcée, en attente de vérification ou approximative. |
| Votre donnée | Une valeur que vous avez saisie ; elle remplace celle du pays. |
| Hypothèse | Une règle technique de dimensionnement (pas un prix), modifiable et affichée dans le rapport. |

## Calculs principaux

- **Taille du foyer :** échelle d’équivalence OCDE modifiée (1 / 0,5 / 0,3).
- **Solaire :** kWc = consommation annuelle × couverture ÷ production annuelle par kWc. Sans batteries, la couverture est limitée à l’autoconsommation directe (hypothèse).
- **Batteries :** kWh = consommation journalière × couverture × jours d’autonomie ÷ profondeur de décharge.
- **Eau de pluie :** m³/an = surface de toit × pluviométrie (mm) × coefficient de ruissellement ÷ 1000.
- **Alimentation :** couverture plafonnée à un niveau réaliste selon le scénario ; surface de potager proportionnelle aux adultes équivalents.
- **Économies :** différence des dépenses d’énergie, d’eau et d’alimentation avant et après.
- **Retour sur investissement :** investissement en équipement ÷ économie annuelle nette (après entretien). Hors terrain et travaux.
- **Revenu recommandé :** coûts mensuels après le projet × (1 + marge de sécurité), plus en option l’épargne nécessaire pour financer l’investissement en N années.
- **Autonomie globale :** couverture en énergie, eau et alimentation pondérée par les dépenses.

## Scénarios

- **Économique :** solaire sans batteries, récupération d’eau de pluie simple et petit potager.
- **Équilibré :** atteint votre objectif avec batteries, filtration et poules (en milieu rural).
- **Complet :** votre objectif avec marge : plus de jours de batterie, solaire surdimensionné, groupe électrogène (objectifs ≥ 75 %), serre, conserves et un puits si la pluie ne suffit pas.

## Sources recommandées pour les données par pays

- Production solaire : PVGIS (Commission européenne) ou NREL PVWatts (États-Unis).
- Prix de l’électricité : Eurostat, régulateurs nationaux de l’énergie, EIA (États-Unis).
- Salaires et dépenses des ménages : instituts nationaux de statistique, Eurostat, OCDE.
- Pluviométrie : services météorologiques nationaux.

## Limites

Les résultats sont indicatifs et ne remplacent ni un devis professionnel ni une étude technique.`,
    },
  },
  privacy: PRIVACY,
  cookies: COOKIES,
  "legal-notice": LEGAL_NOTICE,
};

/** Email de contacto público para temas legales y de privacidad. */
export const LEGAL_EMAIL = process.env.LEGAL_EMAIL || "selfreelife@gmail.com";

/** Variables de entorno con los datos del titular (LSSI-CE art. 10 y RGPD art. 13). */
export const LEGAL_OWNER_VARS = ["LEGAL_OWNER_NAME", "LEGAL_OWNER_ID", "LEGAL_OWNER_ADDRESS"] as const;

export function legalOwnerMissing(): string[] {
  return LEGAL_OWNER_VARS.filter((k) => !process.env[k]?.trim());
}

const OWNER_LABELS: Record<Locale, { name: string; id: string; address: string; email: string; site: string }> = {
  es: { name: "Titular", id: "NIF/NIE", address: "Domicilio", email: "Email de contacto", site: "Sitio web" },
  en: { name: "Owner", id: "Tax ID", address: "Address", email: "Contact email", site: "Website" },
  de: { name: "Betreiber", id: "Steuer-ID", address: "Anschrift", email: "Kontakt-E-Mail", site: "Website" },
  fr: { name: "Titulaire", id: "Identifiant fiscal", address: "Adresse", email: "E-mail de contact", site: "Site web" },
};

function siteHost(): string {
  try {
    const h = new URL(process.env.SITE_URL ?? "").host;
    return h && !h.startsWith("localhost") ? h : "www.selfreelife.com";
  } catch {
    return "www.selfreelife.com";
  }
}

/** Sustituye {{OWNER}} y {{EMAIL}} por los datos configurados. */
export function fillLegal(body: string, lang: Locale): string {
  const L = OWNER_LABELS[lang];
  const env = (k: string) => process.env[k]?.trim();
  const lines = [
    `- **${L.site}:** Selfree (${siteHost()})`,
    env("LEGAL_OWNER_NAME") && `- **${L.name}:** ${env("LEGAL_OWNER_NAME")}`,
    env("LEGAL_OWNER_ID") && `- **${L.id}:** ${env("LEGAL_OWNER_ID")}`,
    env("LEGAL_OWNER_ADDRESS") && `- **${L.address}:** ${env("LEGAL_OWNER_ADDRESS")}`,
    `- **${L.email}:** ${LEGAL_EMAIL}`,
  ].filter(Boolean);
  return body.replaceAll("{{OWNER}}", lines.join("\n")).replaceAll("{{EMAIL}}", LEGAL_EMAIL)
    .replaceAll("](methodology)", `](${path(lang, "methodology")})`);
}
