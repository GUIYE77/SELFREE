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
  },
};
