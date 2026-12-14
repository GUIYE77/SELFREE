/**
 * Textos legales base. Los campos entre [corchetes] DEBEN completarse con los
 * datos reales del titular antes de publicar, y conviene revisarlos con un
 * asesor legal para cada mercado.
 */
import type { Locale } from "../i18n/config";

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
  privacy: {
    es: {
      title: "Política de privacidad",
      description: "Cómo trata Selfree tus datos personales conforme al RGPD.",
      body: `> Plantilla base: completa los datos entre corchetes y revísala con tu asesor legal antes de publicar.

## Responsable del tratamiento

[Nombre o razón social] · [NIF] · [Dirección] · [Email de contacto de privacidad]

## Qué datos tratamos y para qué

| Tratamiento | Datos | Base jurídica | Conservación |
|---|---|---|---|
| Calculadora | Respuestas del formulario (sin datos identificativos) | Interés legítimo (prestación del servicio) | 24 meses |
| Solicitudes de presupuesto | Nombre, email, teléfono, descripción del proyecto | Consentimiento explícito | Hasta 24 meses o retirada del consentimiento |
| Cesión a empresas | Los datos anteriores, solo a las empresas que selecciones | Consentimiento explícito | Según la política de cada empresa |
| Boletín | Email | Consentimiento | Hasta la baja |
| Solicitudes de empresas | Datos de contacto profesional | Medidas precontractuales | 24 meses |
| Seguridad y antifraude | Hash irreversible de la IP | Interés legítimo | 12 meses |

## Destinatarios

Solo compartimos tus datos con las empresas que selecciones expresamente en el formulario de presupuesto. Proveedores técnicos (alojamiento, email) actúan como encargados del tratamiento.

## Tus derechos

Puedes ejercer los derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad, y retirar tu consentimiento, escribiendo a [email]. También puedes reclamar ante la autoridad de control (en España, la AEPD).`,
    },
    en: {
      title: "Privacy policy",
      description: "How Selfree processes your personal data under the GDPR.",
      body: `> Base template: complete the bracketed details and review with legal counsel before publishing.

## Controller

[Name or company name] · [Tax ID] · [Address] · [Privacy contact email]

## What we process and why

| Processing | Data | Legal basis | Retention |
|---|---|---|---|
| Calculator | Form answers (no identifying data) | Legitimate interest (service provision) | 24 months |
| Quote requests | Name, email, phone, project description | Explicit consent | Up to 24 months or until consent is withdrawn |
| Sharing with companies | The above, only with companies you select | Explicit consent | Per each company's policy |
| Newsletter | Email | Consent | Until unsubscribed |
| Business enquiries | Professional contact details | Pre-contractual steps | 24 months |
| Security and anti-fraud | Irreversible IP hash | Legitimate interest | 12 months |

## Recipients

We only share your data with the companies you explicitly select in the quote form. Technical providers (hosting, email) act as processors.

## Your rights

You can exercise your rights of access, rectification, erasure, objection, restriction and portability, and withdraw consent, by writing to [email]. You can also complain to your data protection authority.`,
    },
    de: {
      title: "Datenschutzerklärung",
      description: "Wie Selfree deine personenbezogenen Daten gemäß DSGVO verarbeitet.",
      body: `> Basisvorlage: Angaben in eckigen Klammern ergänzen und vor der Veröffentlichung rechtlich prüfen lassen.

## Verantwortlicher

[Name oder Firma] · [Steuernummer] · [Anschrift] · [E-Mail für Datenschutz]

## Was wir verarbeiten und warum

| Verarbeitung | Daten | Rechtsgrundlage | Speicherdauer |
|---|---|---|---|
| Rechner | Antworten im Formular (keine identifizierenden Daten) | Berechtigtes Interesse (Erbringung des Dienstes) | 24 Monate |
| Angebotsanfragen | Name, E-Mail, Telefon, Projektbeschreibung | Ausdrückliche Einwilligung | Bis zu 24 Monate oder bis zum Widerruf |
| Weitergabe an Unternehmen | Die obigen Daten, nur an von dir ausgewählte Unternehmen | Ausdrückliche Einwilligung | Gemäß der Richtlinie jedes Unternehmens |
| Newsletter | E-Mail | Einwilligung | Bis zur Abmeldung |
| Unternehmensanfragen | Berufliche Kontaktdaten | Vorvertragliche Maßnahmen | 24 Monate |
| Sicherheit und Betrugsschutz | Nicht umkehrbarer IP-Hash | Berechtigtes Interesse | 12 Monate |

## Empfänger

Wir geben deine Daten nur an die Unternehmen weiter, die du im Angebotsformular ausdrücklich auswählst. Technische Dienstleister (Hosting, E-Mail) handeln als Auftragsverarbeiter.

## Deine Rechte

Du kannst deine Rechte auf Auskunft, Berichtigung, Löschung, Widerspruch, Einschränkung und Datenübertragbarkeit ausüben und deine Einwilligung widerrufen, indem du an [E-Mail] schreibst. Du kannst dich auch bei deiner Datenschutzbehörde beschweren.`,
    },
    fr: {
      title: "Politique de confidentialité",
      description: "Comment Selfree traite vos données personnelles conformément au RGPD.",
      body: `> Modèle de base : complétez les informations entre crochets et faites-le relire par un conseiller juridique avant publication.

## Responsable du traitement

[Nom ou raison sociale] · [Numéro d’identification fiscale] · [Adresse] · [E-mail de contact confidentialité]

## Ce que nous traitons et pourquoi

| Traitement | Données | Base légale | Conservation |
|---|---|---|---|
| Calculateur | Réponses au formulaire (aucune donnée identifiante) | Intérêt légitime (fourniture du service) | 24 mois |
| Demandes de devis | Nom, e-mail, téléphone, description du projet | Consentement explicite | Jusqu’à 24 mois ou jusqu’au retrait du consentement |
| Partage avec des entreprises | Les données ci-dessus, uniquement avec les entreprises que vous choisissez | Consentement explicite | Selon la politique de chaque entreprise |
| Newsletter | E-mail | Consentement | Jusqu’à la désinscription |
| Demandes des entreprises | Coordonnées professionnelles | Mesures précontractuelles | 24 mois |
| Sécurité et lutte contre la fraude | Empreinte irréversible de l’IP | Intérêt légitime | 12 mois |

## Destinataires

Nous ne partageons vos données qu’avec les entreprises que vous sélectionnez explicitement dans le formulaire de devis. Les prestataires techniques (hébergement, e-mail) agissent en tant que sous-traitants.

## Vos droits

Vous pouvez exercer vos droits d’accès, de rectification, d’effacement, d’opposition, de limitation et de portabilité, et retirer votre consentement, en écrivant à [e-mail]. Vous pouvez aussi introduire une réclamation auprès de votre autorité de protection des données.`,
    },
  },
  cookies: {
    es: {
      title: "Política de cookies",
      description: "Qué cookies utiliza Selfree y cómo gestionarlas.",
      body: `## Cookies técnicas (siempre activas)

| Cookie | Finalidad | Duración |
|---|---|---|
| selfora_lang | Recordar tu idioma | 1 año |
| selfree_market | Recordar el país de compra que eliges (tiendas y productos) | 1 año |
| selfora_consent | Recordar tu elección de cookies | 6 meses |
| selfora_admin | Sesión del panel de administración (solo personal autorizado) | 8 horas |

## Cookies opcionales (solo con tu consentimiento)

- **Analítica** (Google Analytics 4 o Plausible, si están activados): medir el uso de la web de forma agregada.
- **Publicidad** (Google AdSense, si está activado): mostrar anuncios.

Los clics en enlaces de afiliado y las visitas se registran en nuestro servidor sin cookies: guardamos la página, el idioma, el país de compra, la web de procedencia y el tipo de dispositivo, con un identificador diario irreversible que no permite reconocerte de un día para otro. No guardamos tu IP.

Puedes cambiar tu elección en cualquier momento borrando las cookies del navegador o desde el aviso de cookies.`,
    },
    en: {
      title: "Cookie policy",
      description: "Which cookies Selfree uses and how to manage them.",
      body: `## Necessary cookies (always on)

| Cookie | Purpose | Duration |
|---|---|---|
| selfora_lang | Remember your language | 1 year |
| selfree_market | Remember the shopping country you choose (stores and products) | 1 year |
| selfora_consent | Remember your cookie choice | 6 months |
| selfora_admin | Admin panel session (authorised staff only) | 8 hours |

## Optional cookies (only with your consent)

- **Analytics** (Google Analytics 4 or Plausible, if enabled): aggregate usage measurement.
- **Advertising** (Google AdSense, if enabled): displaying ads.

Affiliate link clicks and page views are logged on our server without cookies: we store the page, language, shopping country, referring site and device type, with a non-reversible daily identifier that cannot recognise you from one day to the next. We do not store your IP.

You can change your choice at any time by clearing your browser cookies or from the cookie notice.`,
    },
    de: {
      title: "Cookie-Richtlinie",
      description: "Welche Cookies Selfree verwendet und wie du sie verwaltest.",
      body: `## Notwendige Cookies (immer aktiv)

| Cookie | Zweck | Dauer |
|---|---|---|
| selfora_lang | Deine Sprache speichern | 1 Jahr |
| selfree_market | Das gewählte Einkaufsland speichern (Shops und Produkte) | 1 Jahr |
| selfora_consent | Deine Cookie-Auswahl speichern | 6 Monate |
| selfora_admin | Sitzung im Verwaltungsbereich (nur autorisiertes Personal) | 8 Stunden |

## Optionale Cookies (nur mit deiner Einwilligung)

- **Analyse** (Google Analytics 4 oder Plausible, falls aktiviert): zusammengefasste Nutzungsmessung.
- **Werbung** (Google AdSense, falls aktiviert): Anzeige von Werbung.

Klicks auf Affiliate-Links und Seitenaufrufe werden ohne Cookies auf unserem Server erfasst: Wir speichern Seite, Sprache, Einkaufsland, verweisende Website und Gerätetyp mit einer nicht umkehrbaren Tageskennung, die dich von einem Tag zum nächsten nicht wiedererkennen kann. Deine IP speichern wir nicht.

Du kannst deine Wahl jederzeit ändern, indem du die Cookies deines Browsers löschst oder über den Cookie-Hinweis.`,
    },
    fr: {
      title: "Politique de cookies",
      description: "Quels cookies Selfree utilise et comment les gérer.",
      body: `## Cookies nécessaires (toujours actifs)

| Cookie | Finalité | Durée |
|---|---|---|
| selfora_lang | Mémoriser votre langue | 1 an |
| selfree_market | Mémoriser le pays d’achat choisi (boutiques et produits) | 1 an |
| selfora_consent | Mémoriser votre choix sur les cookies | 6 mois |
| selfora_admin | Session du panneau d’administration (personnel autorisé uniquement) | 8 heures |

## Cookies optionnels (uniquement avec votre consentement)

- **Mesure d’audience** (Google Analytics 4 ou Plausible, si activé) : mesure agrégée de l’utilisation.
- **Publicité** (Google AdSense, si activé) : affichage d’annonces.

Les clics sur les liens d’affiliation et les pages vues sont enregistrés sur notre serveur sans cookies : nous conservons la page, la langue, le pays d’achat, le site d’origine et le type d’appareil, avec un identifiant journalier irréversible qui ne permet pas de vous reconnaître d’un jour à l’autre. Nous ne conservons pas votre IP.

Vous pouvez modifier votre choix à tout moment en supprimant les cookies de votre navigateur ou depuis le bandeau cookies.`,
    },
  },
  "legal-notice": {
    es: {
      title: "Aviso legal",
      description: "Información legal sobre el titular de Selfree y condiciones de uso.",
      body: `> Plantilla base: completa los datos entre corchetes antes de publicar.

## Titular

[Nombre o razón social] · [NIF] · [Dirección] · [Email] · [Datos registrales, si aplica]

## Condiciones de uso

La información y los cálculos de Selfree son orientativos y no constituyen asesoramiento técnico, financiero ni legal. Antes de realizar cualquier inversión, solicita presupuestos y asesoramiento profesional.

## Afiliación y patrocinio

Algunos enlaces son de afiliado: si compras a través de ellos podemos recibir una comisión sin coste adicional para ti. En calidad de Afiliado de Amazon, Selfree obtiene ingresos por las compras adscritas que cumplen los requisitos aplicables. Las empresas patrocinadoras se identifican siempre con la etiqueta «Patrocinado». El patrocinio no altera los cálculos de la calculadora.

## Propiedad intelectual

Los contenidos, el diseño y la marca Selfree pertenecen a su titular o se usan con licencia.`,
    },
    en: {
      title: "Legal notice",
      description: "Legal information about the owner of Selfree and terms of use.",
      body: `> Base template: complete the bracketed details before publishing.

## Owner

[Name or company name] · [Tax ID] · [Address] · [Email] · [Registry details, if applicable]

## Terms of use

Selfree's information and calculations are indicative and do not constitute technical, financial or legal advice. Get quotes and professional advice before making any investment.

## Affiliates and sponsorship

Some links are affiliate links: if you buy through them we may earn a commission at no extra cost to you. As an Amazon Associate, Selfree earns from qualifying purchases. Sponsored companies are always labelled "Sponsored". Sponsorship does not affect the calculator's results.

## Intellectual property

The content, design and Selfree brand belong to their owner or are used under licence.`,
    },
    de: {
      title: "Impressum",
      description: "Rechtliche Angaben zum Betreiber von Selfree und Nutzungsbedingungen.",
      body: `> Basisvorlage: Angaben in eckigen Klammern vor der Veröffentlichung ergänzen.

## Betreiber

[Name oder Firma] · [Steuernummer] · [Anschrift] · [E-Mail] · [Registerangaben, falls zutreffend]

## Nutzungsbedingungen

Die Informationen und Berechnungen von Selfree sind Richtwerte und stellen keine technische, finanzielle oder rechtliche Beratung dar. Hol dir vor jeder Investition Angebote und fachlichen Rat ein.

## Affiliate-Links und Sponsoring

Einige Links sind Affiliate-Links: Wenn du darüber kaufst, erhalten wir möglicherweise eine Provision, ohne Mehrkosten für dich. Als Amazon-Partner verdient Selfree an qualifizierten Verkäufen. Gesponserte Unternehmen sind immer als „Gesponsert“ gekennzeichnet. Sponsoring beeinflusst die Ergebnisse des Rechners nicht.

## Geistiges Eigentum

Inhalte, Design und die Marke Selfree gehören ihrem Inhaber oder werden unter Lizenz verwendet.`,
    },
    fr: {
      title: "Mentions légales",
      description: "Informations légales sur l’éditeur de Selfree et conditions d’utilisation.",
      body: `> Modèle de base : complétez les informations entre crochets avant publication.

## Éditeur

[Nom ou raison sociale] · [Numéro d’identification fiscale] · [Adresse] · [E-mail] · [Immatriculation, le cas échéant]

## Conditions d’utilisation

Les informations et calculs de Selfree sont indicatifs et ne constituent pas un conseil technique, financier ou juridique. Demandez des devis et l’avis d’un professionnel avant tout investissement.

## Affiliation et parrainage

Certains liens sont des liens d’affiliation : si vous achetez par leur intermédiaire, nous pouvons percevoir une commission, sans surcoût pour vous. En tant que Partenaire Amazon, Selfree réalise un bénéfice sur les achats remplissant les conditions requises. Les entreprises sponsorisées sont toujours signalées « Sponsorisé ». Le parrainage n’influence pas les résultats du calculateur.

## Propriété intellectuelle

Les contenus, le design et la marque Selfree appartiennent à leur titulaire ou sont utilisés sous licence.`,
    },
  },
};
