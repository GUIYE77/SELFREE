/** Artículos iniciales (contenido propio). Los ejemplos numéricos son ilustrativos y se indican como tales. */
type A = { key: string; category: string; featured?: boolean; related: string[]; sources: { title: string; url?: string }[]; es: Body; en: Body };
type Body = { slug: string; title: string; seoTitle: string; meta: string; excerpt: string; content: string };

const PVGIS = { title: "PVGIS — Photovoltaic Geographical Information System (Comisión Europea, JRC)", url: "https://re.jrc.ec.europa.eu/pvg_tools/" };
const OECD = { title: "OECD — What are equivalence scales?", url: "https://www.oecd.org/els/soc/OECD-Note-EquivalenceScales.pdf" };
const WHO = { title: "WHO — Guidelines for drinking-water quality", url: "https://www.who.int/publications/i/item/9789240045064" };

export const SEED_ARTICLES: A[] = [
  {
    key: "start-self-sufficiency",
    category: "self_sufficiency",
    featured: true,
    related: ["paneles-solares-monocristalinos", "kit-recogida-agua-lluvia", "riego-por-goteo", "aislamiento-termico"],
    sources: [OECD, PVGIS],
    es: {
      slug: "como-empezar-a-ser-autosuficiente",
      title: "Cómo empezar a ser autosuficiente: guía práctica en 7 pasos",
      seoTitle: "Cómo ser autosuficiente: guía práctica en 7 pasos | Selfree",
      meta: "Aprende por dónde empezar a ser autosuficiente en energía, agua y alimentos: diagnóstico, prioridades, inversión y errores comunes.",
      excerpt: "La autosuficiencia no es todo o nada. Te explicamos cómo medir tu punto de partida, priorizar y avanzar por etapas sin malgastar dinero.",
      content: `La autosuficiencia no es un interruptor que se enciende: es un camino en el que cada paso reduce tu dependencia de servicios externos. La buena noticia es que no hace falta mudarse al campo ni invertir una fortuna para empezar.

## 1. Mide tu punto de partida

Antes de comprar nada, reúne tus últimas facturas y anota:

- **Electricidad**: consumo mensual en kWh y precio por kWh.
- **Agua**: consumo en m³ y precio.
- **Alimentación**: cuánto gastáis al mes en comida.
- **Vivienda**: alquiler o hipoteca y si dispones de terreno o tejado aprovechable.

Con estos datos, la [calculadora de autosuficiencia](/es/calculadora) estima tu inversión, ahorro y amortización.

## 2. Reduce antes de producir

El kWh más barato es el que no consumes. Mejorar el aislamiento, cambiar a electrodomésticos eficientes o ajustar hábitos reduce el tamaño (y el coste) de cualquier instalación posterior.

## 3. Elige un objetivo realista

Plantearse un 25 % o un 50 % de autosuficiencia es mucho más alcanzable que el 100 %. El último tramo suele ser el más caro: exige baterías grandes, respaldo y mucho terreno para alimentos.

## 4. Prioriza por retorno

En la mayoría de hogares el orden lógico es:

1. Eficiencia energética.
2. Autoconsumo solar.
3. Recogida de agua de lluvia para riego.
4. Huerto y pequeños animales.
5. Baterías y sistemas de respaldo.

## 5. Ajusta los gastos al tamaño del hogar

No cuesta lo mismo alimentar a una persona que a cuatro, pero tampoco es proporcional. Por eso usamos la **escala de equivalencia de la OCDE modificada**: el primer adulto cuenta 1, cada persona adicional de 14 años o más 0,5 y cada niño 0,3.

## 6. Pide varios presupuestos

Las cifras de cualquier calculadora son orientativas. Antes de invertir, solicita presupuestos a profesionales de tu zona y compara lo que incluye cada uno.

## 7. Avanza por etapas

Empieza por lo que más ahorra con menos inversión, mide los resultados y reinvierte el ahorro en el siguiente paso.

> Consejo: guarda tus datos de consumo antes y después de cada mejora; es la mejor forma de comprobar el retorno real.`,
    },
    en: {
      slug: "how-to-start-being-self-sufficient",
      title: "How to start becoming self-sufficient: a practical 7-step guide",
      seoTitle: "How to become self-sufficient: a practical 7-step guide | Selfree",
      meta: "Where to start with energy, water and food self-sufficiency: assess, prioritise, invest wisely and avoid common mistakes.",
      excerpt: "Self-sufficiency isn't all or nothing. Here's how to measure your starting point, prioritise and progress in stages without wasting money.",
      content: `Self-sufficiency isn't a switch you flip — it's a path where each step reduces your reliance on outside services. The good news: you don't need to move to the countryside or spend a fortune to begin.

## 1. Measure your starting point

Before buying anything, gather your latest bills and note:

- **Electricity**: monthly use in kWh and price per kWh.
- **Water**: use in m³ and price.
- **Food**: what your household spends each month.
- **Housing**: rent or mortgage, and whether you have usable land or roof space.

With these figures, the [self-sufficiency calculator](/en/calculator) estimates your investment, savings and payback.

## 2. Reduce before you produce

The cheapest kWh is the one you don't use. Better insulation, efficient appliances and small habit changes shrink the size — and cost — of any later system.

## 3. Pick a realistic goal

Aiming for 25% or 50% self-sufficiency is far more achievable than 100%. The last stretch is usually the most expensive: it needs large batteries, backup and plenty of land for food.

## 4. Prioritise by return

For most homes the logical order is:

1. Energy efficiency.
2. Solar self-consumption.
3. Rainwater harvesting for irrigation.
4. A vegetable garden and small livestock.
5. Batteries and backup systems.

## 5. Scale costs to your household

Feeding four people doesn't cost four times as much as feeding one. That's why we use the **OECD-modified equivalence scale**: the first adult counts 1, each additional person aged 14+ counts 0.5 and each child 0.3.

## 6. Get several quotes

Any calculator's figures are indicative. Before investing, get quotes from local professionals and compare what each includes.

## 7. Progress in stages

Start with what saves the most for the least investment, measure the results and reinvest the savings in the next step.

> Tip: keep your consumption data before and after each improvement — it's the best way to see your real return.`,
    },
  },
  {
    key: "size-solar",
    category: "solar",
    featured: true,
    related: ["paneles-solares-monocristalinos", "inversor-hibrido", "baterias-litio-lfp", "regulador-de-carga-mppt"],
    sources: [PVGIS],
    es: {
      slug: "como-dimensionar-instalacion-solar",
      title: "Cómo dimensionar una instalación solar para tu casa",
      seoTitle: "Cómo calcular cuántos paneles solares necesitas | Selfree",
      meta: "Calcula la potencia solar y la batería que necesitas a partir de tu consumo y de la producción solar de tu ubicación, paso a paso.",
      excerpt: "La fórmula para saber cuántos kWp necesitas, cuándo merece la pena una batería y cómo obtener la producción real de tu ubicación.",
      content: `Dimensionar bien una instalación solar evita dos errores caros: quedarse corto y seguir dependiendo de la red, o sobredimensionar y pagar energía que no vas a aprovechar.

## Paso 1: tu consumo anual

Suma los kWh de tus facturas de los últimos 12 meses. Si solo tienes una factura, multiplica el consumo mensual por 12, pero ten en cuenta que el consumo varía entre estaciones.

## Paso 2: la producción solar de tu ubicación

Cada kWp instalado produce una cantidad distinta de energía al año según la radiación, la orientación y la inclinación. Herramientas públicas como **PVGIS**, de la Comisión Europea, calculan la producción anual por kWp para tu ubicación exacta.

## Paso 3: la fórmula

**Potencia necesaria (kWp) = consumo anual (kWh) × % a cubrir ÷ producción anual por kWp**

*Ejemplo ilustrativo:* un hogar que consume 3.600 kWh al año, quiere cubrir el 50 % y está en un lugar donde cada kWp produce 1.500 kWh/año necesitaría 3.600 × 0,5 ÷ 1.500 = 1,2 kWp.

## ¿Y las baterías?

Sin baterías solo aprovechas la energía mientras la produces. En una vivienda típica eso limita el autoconsumo a una fracción del total, porque gran parte del consumo ocurre por la tarde y la noche. Para ir más allá necesitas almacenamiento:

**Batería (kWh) ≈ consumo diario × % a cubrir × días de autonomía ÷ profundidad de descarga**

## Instalaciones aisladas

Si quieres prescindir de la red, dimensiona para el peor mes (normalmente invierno), añade varios días de autonomía y un generador de respaldo.

## Antes de comprar

- Comprueba sombras a lo largo del año.
- Revisa la normativa y los permisos de tu municipio.
- Pide presupuestos detallados con marcas, garantías y producción estimada.

Puedes obtener una estimación completa para tu caso con la [calculadora de autosuficiencia](/es/calculadora).`,
    },
    en: {
      slug: "how-to-size-a-home-solar-system",
      title: "How to size a solar system for your home",
      seoTitle: "How many solar panels do you need? Sizing guide | Selfree",
      meta: "Work out the solar capacity and battery you need from your consumption and the solar yield of your location, step by step.",
      excerpt: "The formula to find how many kWp you need, when a battery is worth it and how to get the real yield for your location.",
      content: `Sizing a solar system properly avoids two costly mistakes: going too small and staying grid-dependent, or oversizing and paying for energy you can't use.

## Step 1: your annual consumption

Add up the kWh on your bills for the last 12 months. If you only have one bill, multiply by 12 — but remember that usage varies by season.

## Step 2: solar yield at your location

Each installed kWp produces a different amount of energy per year depending on irradiation, orientation and tilt. Public tools such as the European Commission's **PVGIS** calculate the annual yield per kWp for your exact location.

## Step 3: the formula

**Required capacity (kWp) = annual consumption (kWh) × share to cover ÷ annual yield per kWp**

*Illustrative example:* a home using 3,600 kWh a year that wants to cover 50%, where each kWp produces 1,500 kWh/year, would need 3,600 × 0.5 ÷ 1,500 = 1.2 kWp.

## What about batteries?

Without batteries you can only use energy while it's being produced. In a typical home that caps self-consumption at a fraction of the total, because much of the demand happens in the evening and at night. To go further you need storage:

**Battery (kWh) ≈ daily use × share to cover × days of autonomy ÷ depth of discharge**

## Off-grid systems

If you want to leave the grid, size for the worst month (usually winter), add several days of autonomy and a backup generator.

## Before you buy

- Check shading throughout the year.
- Check local regulations and permits.
- Get detailed quotes with brands, warranties and estimated output.

Get a full estimate for your situation with the [self-sufficiency calculator](/en/calculator).`,
    },
  },
  {
    key: "rainwater",
    category: "water",
    featured: true,
    related: ["kit-recogida-agua-lluvia", "deposito-de-agua", "sistema-filtracion-agua", "bomba-de-agua"],
    sources: [WHO],
    es: {
      slug: "recogida-agua-de-lluvia-cuanta-puedes-captar",
      title: "Recogida de agua de lluvia: cuánta puedes captar y cómo usarla",
      seoTitle: "Recogida de agua de lluvia: cálculo y usos | Selfree",
      meta: "Calcula cuánta agua de lluvia puedes recoger en tu tejado, qué tamaño de depósito necesitas y qué tratamiento requiere según su uso.",
      excerpt: "Un milímetro de lluvia sobre un metro cuadrado son un litro de agua. Con ese dato puedes calcular lo que tu tejado puede aportar.",
      content: `La recogida de agua de lluvia es una de las formas más sencillas de reducir la dependencia del suministro municipal, sobre todo para riego.

## La regla básica

**1 mm de lluvia sobre 1 m² de superficie = 1 litro de agua.**

Por tanto:

**Agua captable (litros/año) = superficie de tejado (m²) × precipitación anual (mm) × coeficiente de escorrentía**

El coeficiente de escorrentía refleja las pérdidas por evaporación, salpicaduras y primeras lluvias. En cubiertas lisas suele tomarse un valor alrededor de 0,8.

*Ejemplo ilustrativo:* un tejado de 100 m² en una zona con 600 mm de lluvia al año podría captar unos 100 × 600 × 0,8 = 48.000 litros (48 m³) al año.

## ¿Qué tamaño de depósito?

Depende de cómo se reparte la lluvia. En climas con estaciones secas largas, el depósito debe cubrir varias semanas o meses de consumo. Un punto de partida razonable es dimensionarlo para el consumo de un mes y ajustarlo después.

## Usos y tratamiento

- **Riego y limpieza**: basta con filtro de hojas y separador de primeras lluvias.
- **Inodoros y lavadora**: filtración de sedimentos.
- **Consumo humano**: requiere filtración y desinfección adecuadas y análisis periódicos. Consulta las guías de calidad del agua de la OMS y la normativa local.

## Aspectos legales

La captación de agua de lluvia está regulada de forma distinta en cada país e incluso en cada región. Infórmate antes de instalar.

Calcula cuánta agua podrías aportar en tu caso con la [calculadora de autosuficiencia](/es/calculadora).`,
    },
    en: {
      slug: "rainwater-harvesting-how-much-can-you-collect",
      title: "Rainwater harvesting: how much can you collect and how to use it",
      seoTitle: "Rainwater harvesting: calculation and uses | Selfree",
      meta: "Work out how much rainwater your roof can collect, what tank size you need and what treatment it requires for each use.",
      excerpt: "One millimetre of rain on one square metre is one litre of water. With that fact you can work out what your roof can provide.",
      content: `Rainwater harvesting is one of the simplest ways to rely less on mains water — especially for irrigation.

## The basic rule

**1 mm of rain on 1 m² of surface = 1 litre of water.**

So:

**Collectable water (litres/year) = roof area (m²) × annual rainfall (mm) × runoff coefficient**

The runoff coefficient accounts for losses to evaporation, splashing and first-flush diversion. For smooth roofs a value around 0.8 is commonly used.

*Illustrative example:* a 100 m² roof in an area with 600 mm of rain a year could collect about 100 × 600 × 0.8 = 48,000 litres (48 m³) a year.

## What size tank?

It depends on how rainfall is spread over the year. In climates with long dry seasons, the tank needs to cover several weeks or months of use. A reasonable starting point is one month of consumption, adjusted later.

## Uses and treatment

- **Irrigation and cleaning**: a leaf filter and first-flush diverter are enough.
- **Toilets and laundry**: sediment filtration.
- **Drinking**: requires proper filtration, disinfection and regular testing. See the WHO drinking-water quality guidelines and your local regulations.

## Legal considerations

Rainwater harvesting rules differ between countries and even regions. Check before installing.

Work out how much water you could provide with the [self-sufficiency calculator](/en/calculator).`,
    },
  },
];
