/**
 * Artículos iniciales (contenido propio, basado en experiencias contrastadas de usuarios y consumidores
 * y en fuentes técnicas). Los ejemplos numéricos son ilustrativos y se indican como tales; las cifras
 * citadas de usuarios son experiencias de usuarios, no datos verificados.
 */
export type A = { key: string; category: string; featured?: boolean; related: string[]; sources: { title: string; url?: string }[]; es: Body; en: Body };
export type Body = { slug: string; title: string; seoTitle: string; meta: string; excerpt: string; content: string };

/**
 * Huella (sha256, 16 caracteres) del contenido de versiones anteriores de cada artículo inicial.
 * El seed solo sustituye un artículo ya cargado si su contenido sigue siendo exactamente uno de estos,
 * es decir, si nadie lo ha editado desde el panel.
 */
export const PREVIOUS_SEED_HASHES: Record<string, string[]> = {
  "start-self-sufficiency:es": ["2708b3d511329cbb", "0d0f3365d02f0343", "0ffb008fb7803ef4", "389d5a375f14885a", "e90eb78709e3dc05"],
  "start-self-sufficiency:en": ["0acb42666e06b280", "99dc88b43eddbdad", "a35f89d1d202fdff", "593b10153217b93f", "6b4540dc4b3be431", "81ad155567d10ced"],
  "size-solar:es": ["814e4537624d7470", "292b7436027fcf06", "8dd3e0964f864e8d", "fcccce1624798a3a"],
  "size-solar:en": ["ded5ec9c53c38f00", "348d97d69d02eb5b", "1a75f474ded1796a", "e68ecbb320dc34a0"],
  "rainwater:es": ["f8cbdd99bf50cb50", "1e76812147081141", "2677d5a2fcb8f50f", "406c4651d64224cf"],
  "rainwater:en": ["a35798d4ce41db0e", "4003ef456539c638", "a31fa0d3357ced62", "65d3a4c36cd0ef79"],
  "home-garden:es": ["5fa35622ca73a752", "c6458df1a53fe842", "0c05789d89329157"],
  "home-garden:en": ["b2335438835b0842", "7e25fbc7768913af"],
  "backyard-chickens:es": ["75aa8e1f444b0c0e", "af6bf74cbd206b08", "5f9b8149d04cedeb", "82511c2f4b0a0e92"],
  "backyard-chickens:en": ["5827c666bf0aff7b", "576f05a58ce2be28", "5fc23cba05457a9c", "1c3aee34f867b4fc"],
  "backyard-ducks:es": ["58b77eb805726bf7"],
  "backyard-ducks:en": ["1dd49b899c6e6bac"],
  "beekeeping:es": ["633a8ceadb132b60"],
  "beekeeping:en": ["c2b3a3510a1a2718"],
  "well-water:es": ["6b8dd8681099161f", "b8d51fcaeae47aa0"],
  "well-water:en": ["a838271e42d9c8d0", "c676774f3ec96f75"],
  "food-preservation:es": ["158c941898042e95"],
  "food-preservation:en": ["0f384205ff723692"],
  "home-heating:es": ["a947051f9ea46ce1"],
  "home-heating:en": ["cfdc2c93529e5c51", "811929155a157add"],
  "biomass-heating:es": ["1e05ea4e533c1990", "6b61e24f2fe03db6"],
  "biomass-heating:en": ["82e73db31a81d994", "701bc56dce985d8e"],
  "biomass-heating:de": ["efd2af1256a64ad4"],
  "biomass-heating:fr": ["5d70fc3bdbb913e8"],
  // Guías prácticas: versión publicada antes de añadir la experiencia de los usuarios.
  "backup-power:es": ["a5f8b2a4d626aef8"],
  "backup-power:en": ["7256bf326ad8d5e1"],
  "backup-power:de": ["61a08b1d49830e16"],
  "backup-power:fr": ["a2a8e007f5c9d2e6"],
  "off-grid-sanitation:es": ["a318c1d01f8bea0e"],
  "off-grid-sanitation:en": ["80db0ddf207b3b61"],
  "off-grid-sanitation:de": ["775333aaec79fcd9"],
  "off-grid-sanitation:fr": ["d4125ebc2af46355"],
  "compost:es": ["f44b76683ec13fcb"],
  "compost:en": ["b869488e3117f528"],
  "compost:de": ["051886c830f151e6"],
  "compost:fr": ["5e15c1519fe7cd3d"],
  "seeds:es": ["446daccf0492c5ef"],
  "seeds:en": ["d2dcba0872bfa3d4"],
  "seeds:de": ["e267579633da508c"],
  "seeds:fr": ["448f775be851bfa6"],
  "hydroponics:es": ["99e616311b0c9509"],
  "hydroponics:en": ["c80fe5fc16d3feee"],
  "hydroponics:de": ["741626cb57562114"],
  "hydroponics:fr": ["b97da5bf192604ad"],
  "incubation:es": ["cbf46dad27a33fb7"],
  "incubation:en": ["ffe42a70f0336f70"],
  "incubation:de": ["51171df0c24614e3"],
  "incubation:fr": ["00ab826e7cc73f17"],
  "predator-fencing:es": ["8e6450bec935bfaa"],
  "predator-fencing:en": ["916fa4dbf6aab6c9"],
  "predator-fencing:de": ["9980a1d52ab65077"],
  "predator-fencing:fr": ["16cb6a7023c52e61"],
  "dairy-goats:es": ["be6ebff62f1327c0"],
  "dairy-goats:en": ["5977eef224b12692"],
  "dairy-goats:de": ["012ff9c0416abc7a"],
  "dairy-goats:fr": ["120b12468fe98839"],
  "off-grid-cooking:es": ["20589c38b04b26b6"],
  "off-grid-cooking:en": ["2bc59319707d14e6"],
  "off-grid-cooking:de": ["f469777f20232603"],
  "off-grid-cooking:fr": ["b2e87bb255fa9413"],
};

const PVGIS = { title: "PVGIS — Photovoltaic Geographical Information System (Comisión Europea, JRC)", url: "https://re.jrc.ec.europa.eu/pvg_tools/" };
const OECD = { title: "OECD — What are equivalence scales?", url: "https://www.oecd.org/els/soc/OECD-Note-EquivalenceScales.pdf" };
const WHO = { title: "WHO — Guidelines for drinking-water quality", url: "https://www.who.int/publications/i/item/9789240045064" };

const PERMIES_COMMANDMENTS = { title: "Permies (comunidad de usuarios) — Commandments for starting a homestead/farm", url: "https://permies.com/t/37413/Commandments-starting-homestead-farm" };
const PERMIES_FAMILY = { title: "Permies (comunidad de usuarios) — Tips for a family's first homestead", url: "https://permies.com/t/14776/Tips-family-st-homestead" };
const PERMIES_SCRATCH = { title: "Permies (comunidad de usuarios) — Starting from scratch", url: "https://permies.com/t/184022/Starting-scratch" };
const PERMIES_BEGINNER = { title: "Permies (comunidad de usuarios) — Advice for a beginner", url: "https://permies.com/t/117962/advice-beginner" };
const DIYSOLAR_AUDIT = { title: "DIY Solar Power Forum — Energy audit", url: "https://diysolarforum.com/threads/energy-audit.35556/" };
const DIYSOLAR_SIZE = { title: "DIY Solar Power Forum — Required off-grid system size using current daily kWh usage", url: "https://diysolarforum.com/threads/required-off-grid-system-size-using-current-daily-kwh-usage.81255/" };
const DIYSOLAR_WINTER = { title: "DIY Solar Power Forum — Off-grid cabin in NY: winter months feasibility", url: "https://diysolarforum.com/threads/off-grid-cabin-in-ny-winter-months-feasibility-need-input-advice.20232/" };
const DIYSOLAR_CLOUDY = { title: "DIY Solar Power Forum — After two cloudy days: sizing for battery recovery", url: "https://diysolarforum.com/threads/after-two-cloudy-days-sizing-for-battery-recovery-not-just-daily-consumption.130996/" };
const DIYSOLAR_REALITY = { title: "DIY Solar Power Forum — Reality check on building a family-sized home off-grid", url: "https://diysolarforum.com/threads/reality-check-on-building-a-family-sized-home-off-grid.85458/" };
const WINDSUN_COLD = { title: "Northern Arizona Wind & Sun (comunidad de usuarios) — carga de baterías LiFePO4 con frío", url: "https://forum.solar-electric.com/discussion/comment/422465" };
const SOLARWEB_NOVATO = { title: "SolarWeb (comunidad de usuarios) — Nueva instalación de autoconsumo conectada a red: novato con muchas dudas", url: "https://www.solarweb.net/forosolar/fotovoltaica-sistemas-conectados-red/42669-nueva-instalacion-autoconsumo-conectada-red-novato-muchas-dudas-17.html" };
const SOLARWEB_BATERIAS = { title: "SolarWeb (comunidad de usuarios) — Dudas autoconsumo FV con baterías", url: "https://www.solarweb.net/forosolar/fotovoltaica-sistemas-conectados-red/56751-dudas-autoconsumo-pv-baterias.html" };
const PERMIES_FIRSTFLUSH = { title: "Permies (comunidad de usuarios) — A first flush rainwater collection system that looked good on paper", url: "https://permies.com/t/71307/flush-rainwater-collection-system-looked" };
const PERMIES_POTABLE = { title: "Permies (comunidad de usuarios) — Potable water with rainwater", url: "https://permies.com/t/149103/Potable-water-rainwater" };
const PERMIES_RAINADVICE = { title: "Permies (comunidad de usuarios) — Rainwater harvesting advice", url: "https://permies.com/t/29132/Rainwater-harvesting-advice" };
const PERMIES_BUILDING = { title: "Permies (comunidad de usuarios) — Building a rainwater harvesting system", url: "https://permies.com/t/56728/Building-rainwater-harvesting-system-advise" };
const GRAFMAN = { title: "Grafman, To Catch the Rain — First-flush sizing (LibreTexts)", url: "https://eng.libretexts.org/Bookshelves/Environmental_Engineering_(Sustainability_and_Conservation)/Book%3A_To_Catch_the_Rain_(Grafman)/04%3A_Calculations/4.04%3A_First-Flush_Sizing" };
const TWDB = { title: "Texas Water Development Board — The effect of roof material on the quality of harvested rainwater", url: "https://www.twdb.texas.gov/innovativewater/rainwater/projects/rainquality/index.asp" };
const BRANZ = { title: "BRANZ — Collecting drinking water from roofs", url: "https://www.branz.co.nz/design-build/articles/collecting-drinking-water-from-roofs" };

export const SEED_ARTICLES: A[] = [
  {
    key: "start-self-sufficiency",
    category: "self_sufficiency",
    featured: true,
    related: ["paneles-solares-monocristalinos", "kit-recogida-agua-lluvia", "gallinero", "aislamiento-termico"],
    sources: [PERMIES_COMMANDMENTS, PERMIES_FAMILY, PERMIES_SCRATCH, PERMIES_BEGINNER, DIYSOLAR_AUDIT, OECD],
    es: {
      slug: "como-empezar-a-ser-autosuficiente",
      title: "Cómo empezar a ser autosuficiente: lo que aprenden quienes ya lo han hecho",
      seoTitle: "Cómo empezar a ser autosuficiente: consejos reales | Selfree",
      meta: "Lo que repiten quienes ya viven de forma autosuficiente: observar un año, medir el consumo, empezar cerca de casa, presupuestar de más y no endeudarse.",
      excerpt: "Hemos recopilado la experiencia de cientos de usuarios que ya viven de forma autosuficiente. Estos son los consejos que más se repiten, y los errores que más caros salen.",
      content: `Los usuarios que ya han montado su casa autosuficiente repiten la misma lección: casi nadie fracasa por falta de ganas, sino por hacer demasiado, demasiado pronto y sin medir. Esta guía resume los consejos que más se repiten.

## 1. Observa un año entero antes de hacer obras grandes

Es el consejo más citado entre quienes empiezan en un terreno nuevo. Durante un año completo anota:

- **Sol**: dónde da y dónde hay sombra en invierno, cuando el sol está más bajo. Un árbol o un muro que en verano no molesta puede tapar tus placas de noviembre a febrero.
- **Agua**: por dónde corre cuando llueve fuerte, dónde se encharca y qué zonas se secan antes.
- **Heladas y viento**: primeras y últimas heladas, zonas donde se acumula el frío y de dónde vienen los vientos dominantes.

Mientras observas, puedes empezar por lo que no se equivoca de sitio: medir el consumo, aislar y montar un pequeño huerto junto a la casa.

## 2. Mide antes de comprar nada

Los usuarios que ya han dimensionado su instalación solar insisten en lo mismo: **no se puede diseñar sin datos reales de consumo**.

- **Electricidad**: descarga tu consumo hora a hora desde el área de clientes de tu compañía eléctrica o la app de tu contador inteligente. Te dirá no solo cuánto gastas, sino *cuándo*, que es lo que decide si te compensa una batería.
- **Aparatos concretos**: un medidor de enchufe barato revela consumos fantasma (routers, descodificadores, cargadores) y los aparatos que más gastan.
- **Agua**: litros al día de la casa y, por separado, lo que necesitaría el riego en verano.
- **Comida**: anota durante un mes qué compráis y cuánto cuesta. Te dirá qué merece la pena producir.

Con esos datos, la [calculadora de autosuficiencia](/es/calculadora) puede estimar inversión, ahorro y amortización.

## 3. Reduce antes de producir

El kWh más barato es el que no consumes, y cada kWh diario que recortas reduce el tamaño de paneles **y** de baterías. Muchos usuarios cuentan que una auditoría de consumo reduzca de forma notable la instalación necesaria antes de gastar un euro en equipos. Lo mismo vale para el agua: un riego por goteo bien programado gasta mucho menos que la manguera.

## 4. Empieza cerca de casa y crece hacia fuera

La regla que más repiten es empezar por lo que ves cada día: un huerto pequeño junto a la puerta, unas pocas gallinas, la recogida de agua del tejado. Lo que está lejos se descuida y se pierde. Amplía solo cuando lo anterior funcione sin que te esclavice.

## 5. Agua antes que comida, y vallas antes que animales

- Sin agua asegurada no hay huerto en verano. Monta primero la [recogida de lluvia](/es/guias/recogida-agua-de-lluvia-cuanta-puedes-captar) y el riego.
- Los usuarios con más experiencia coinciden: **haz las vallas al principio**. Los animales que se escapan y los depredadores que entran son la causa más común de disgustos.
- Empieza con **gallinas**: son el animal más indulgente para aprender. No te llenes de animales el primer año; es uno de los errores más repetidos. Te lo contamos en [Gallinas en casa](/es/guias/gallinas-en-casa-guia-para-empezar).
- Si tienes pozo, [analiza el agua](/es/guias/agua-de-pozo-potable-analisis-y-tratamiento) antes de beberla.
- Para el huerto, mira [cuánto plantar](/es/guias/huerto-de-autoconsumo-cuanto-plantar) y, cuando sobre cosecha, cómo [conservarla de forma segura](/es/guias/conservar-alimentos-en-casa-de-forma-segura).

## 6. Ten paciencia con la tierra

Un suelo productivo tarda varias temporadas en construirse, y los primeros años el huerto suele dar menos de lo esperado. Empieza por lo que más coméis y más caro o perecedero resulta comprar (hierbas aromáticas, ensaladas, tomates, calabacines) en lugar de intentar cultivarlo todo.

## 7. Presupuesta de más y evita las deudas

Varios usuarios con años de experiencia lo resumen así: todo lo que no sea el terreno cuesta entre un 20 % y un 40 % más de lo previsto, y lleva hasta el doble de tiempo. Es una experiencia de usuarios, no una estadística, pero conviene tenerla en cuenta:

- Guarda un colchón para imprevistos.
- Evita financiar con deuda proyectos cuya rentabilidad depende de que todo salga bien.
- Avanza por fases que se puedan pagar y usar por separado.

## 8. Elige un objetivo realista

Un 25 % o un 50 % de autosuficiencia es alcanzable para muchos hogares. El último tramo hasta el 100 % es, con diferencia, el más caro: exige baterías grandes, respaldo para invierno y mucho terreno y trabajo para la comida.

Para ajustar los gastos al tamaño del hogar usamos la **escala de equivalencia de la OCDE modificada**: el primer adulto cuenta 1, cada persona adicional de 14 años o más 0,5 y cada niño 0,3.

## Errores que más repiten los usuarios

- Comprar el equipo antes de medir el consumo.
- Instalar placas donde en invierno hay sombra.
- Empezar demasiados proyectos a la vez.
- Llenarse de animales el primer año y sin vallas.
- Endeudarse contando con un ahorro que aún no existe.

Antes de invertir, pide varios presupuestos y compara qué incluye cada uno. Puedes hacerlo desde el [directorio de empresas](/es/empresas).`,
    },
    en: {
      slug: "how-to-start-being-self-sufficient",
      title: "How to start becoming self-sufficient: lessons from people who've done it",
      seoTitle: "Homesteading for beginners: how to start being self-sufficient | Selfree",
      meta: "What experienced homesteaders keep repeating: observe for a year, measure your usage, start near the house, over-budget and avoid debt.",
      excerpt: "We gathered the experience of hundreds of people already living self-sufficiently. These are the tips that come up again and again, and the mistakes that cost the most.",
      content: `People who have already built a self-sufficient home keep sharing the same lesson: almost nobody fails for lack of enthusiasm. They fail by doing too much, too soon, without measuring. This guide sums up the advice that comes up most.

## 1. Observe a full year before big projects

It's the most repeated tip for anyone starting on new land. For a full year, note:

- **Sun**: where it falls and where the shade is in winter, when the sun is lowest. A tree or wall that doesn't matter in summer can shade your panels from November to February.
- **Water**: where it runs in heavy rain, where it pools and which areas dry out first.
- **Frost and wind**: first and last frosts, frost pockets and the prevailing winds.

While you watch, start with things that can't go in the wrong place: measuring your usage, insulating and a small kitchen garden by the house.

## 2. Measure before you buy anything

Owners who have sized their own solar systems all say the same thing: **you can't design without real usage data**.

- **Electricity**: download your hourly usage from your power company's customer area or your smart-meter app. It shows not just how much you use, but *when*, which is what decides whether a battery pays.
- **Individual appliances**: a cheap plug-in meter reveals phantom loads (routers, set-top boxes, chargers) and your biggest consumers.
- **Water**: daily household use and, separately, what summer watering would need.
- **Food**: log what you buy for a month and what it costs. It shows what's worth growing.

With that data, the [self-sufficiency calculator](/en/calculator) can estimate investment, savings and payback.

## 3. Reduce before you produce

The cheapest kWh is the one you don't use, and every daily kWh you cut shrinks both the panels **and** the batteries. Many owners report that an energy audit cuts the required system noticeably before any money goes on equipment. The same applies to water: well-timed drip irrigation uses far less than a hose.

## 4. Start near the house and grow outward

The most repeated rule is to start with what you see every day: a small garden by the door, a few hens, rain catchment from the roof. What's far away gets neglected. Expand only when what you have runs without enslaving you.

## 5. Water before food, fences before animals

- Without reliable water there's no summer garden. Set up [rain catchment](/en/guides/rainwater-harvesting-how-much-can-you-collect) and irrigation first.
- Experienced homesteaders agree: **fence first**. Escaping animals and predators getting in cause the most heartbreak.
- Start with **chickens**: they're the most forgiving animal to learn with. Don't overstock in year one; it's one of the most repeated mistakes. See [Backyard chickens](/en/guides/backyard-chickens-beginners-guide).
- If you have a well, [test the water](/en/guides/private-well-water-testing-and-treatment) before drinking it.
- For the garden, see [how much to plant](/en/guides/home-vegetable-garden-how-much-to-plant) and, once there's surplus, how to [preserve it safely](/en/guides/home-food-preservation-safely).

## 6. Be patient with the soil

Productive soil takes several seasons to build, and early gardens often yield less than hoped. Start with what you eat most and what's expensive or perishable to buy (herbs, salad greens, tomatoes, courgettes/zucchini) rather than trying to grow everything.

## 7. Over-budget and avoid debt

Several long-time homesteaders put it this way: everything except the land costs 20–40% more than planned and takes up to twice as long. That's lived experience, not a statistic, but worth planning for:

- Keep a contingency fund.
- Avoid borrowing for projects whose payback depends on everything going right.
- Work in phases that can be paid for and used on their own.

## 8. Pick a realistic goal

25% or 50% self-sufficiency is achievable for many households. The last stretch to 100% is by far the most expensive: it needs large batteries, winter backup and a lot of land and work for food.

To scale costs to household size we use the **modified OECD equivalence scale**: the first adult counts 1, each additional person aged 14+ counts 0.5 and each child 0.3.

## Mistakes people make most often

- Buying equipment before measuring usage.
- Putting panels where there's winter shade.
- Starting too many projects at once.
- Overstocking animals in year one, without fences.
- Taking on debt against savings that don't exist yet.

Before investing, get several quotes and compare what each includes. You can request them through the [company directory](/en/companies).`,
    },
  },
  {
    key: "size-solar",
    category: "solar",
    featured: true,
    related: ["paneles-solares-monocristalinos", "inversor-hibrido", "baterias-litio-lfp", "generador-auxiliar"],
    sources: [DIYSOLAR_SIZE, DIYSOLAR_WINTER, DIYSOLAR_CLOUDY, DIYSOLAR_REALITY, DIYSOLAR_AUDIT, WINDSUN_COLD, SOLARWEB_NOVATO, SOLARWEB_BATERIAS, PVGIS],
    es: {
      slug: "como-dimensionar-instalacion-solar",
      title: "Cómo dimensionar una instalación solar: lo que no te cuentan las calculadoras",
      seoTitle: "Cómo dimensionar paneles y baterías solares | Selfree",
      meta: "Autoconsumo con red o aislada: cómo calcular paneles y baterías con tu curva horaria, el peor mes del año, el consumo del inversor y el frío.",
      excerpt: "Una instalación conectada a red y una aislada se dimensionan de forma opuesta. Te explicamos cómo hacerlo con la experiencia real de usuarios e instaladores.",
      content: `La pregunta «¿cuántos paneles necesito?» tiene dos respuestas muy distintas según si sigues conectado a la red o quieres prescindir de ella. Esta guía recoge lo que más repiten los usuarios e instaladores que comparten los datos reales de sus instalaciones.

## Antes de nada: tu consumo hora a hora

El error número uno, según los propios usuarios, es dimensionar con el consumo anual de la factura. Lo que importa es **cuándo** consumes:

- Descarga tu consumo hora a hora desde el área de clientes de tu compañía eléctrica o la app de tu contador inteligente. Bastan unos meses, pero lo ideal es un año entero.
- Mira qué parte de tu consumo cae en horas de sol y qué parte por la tarde y la noche.
- Mide los aparatos grandes por separado: termo eléctrico, bomba de calor, horno, bomba de pozo.

## Caso 1: autoconsumo conectado a la red

### Paneles

**Potencia (kWp) ≈ consumo anual a cubrir (kWh) ÷ producción anual por kWp de tu ubicación**

La producción por kWp de tu tejado exacto la dan gratis herramientas como [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/), de la Comisión Europea, que cubre casi todo el mundo, según la orientación y la inclinación.

*Ejemplo ilustrativo:* para cubrir 2.000 kWh al año en un lugar donde cada kWp produce 1.500 kWh, harían falta unos 2.000 ÷ 1.500 ≈ 1,3 kWp.

En autoconsumo con red no se busca cubrir el 100 % del consumo con producción propia, sino **aprovechar al máximo lo que produces**. Lo que no consumes en el momento se vierte a la red, y casi siempre te lo pagan o descuentan a un precio más bajo que el de la electricidad que compras. Por eso cada kWh que consumes en el momento vale más que uno que viertes. Mira qué precio te paga tu compañía por los excedentes: cambia las cuentas más que ningún otro dato.

### ¿Batería física sí o no?

La regla práctica que usan los usuarios con autoconsumo:

**Batería útil (kWh) ≈ el menor de dos valores: tus excedentes diarios o tu consumo nocturno**

Una batería mayor que tus excedentes nunca se llena; una mayor que tu consumo nocturno nunca se vacía. Cuenta además con usar en torno al 90 % de la capacidad nominal de una batería de litio.

Lo que cuentan los consumidores con autoconsumo (experiencias de 2021 a 2023):

- La batería física **rara vez se amortiza** si te pagan bien los excedentes o si tu compañía ofrece «batería virtual».
- Se justifica más con consumos nocturnos altos (coche eléctrico, bomba de calor), tarifas con mucha diferencia entre horas o necesidad de respaldo ante apagones.
- No hagas el cálculo de amortización contando con que el precio de los excedentes se mantendrá: varios usuarios advierten de que es el dato más inestable.

Simula con tu propia curva horaria antes de decidir.

## Caso 2: instalación aislada (sin red)

Aquí la lógica se invierte. No dimensionas para la media, sino para **el peor momento del año**.

### Paneles: para diciembre, no para el año

En invierno hay menos horas de sol y más consumo (luz, calefacción). Un ejemplo que comparte un usuario con datos de PVWatts para Duluth (EE. UU.): 1 kW de paneles daba unos 69 kWh en noviembre frente a 130 kWh en agosto, casi la mitad.

**Paneles (kWp) ≈ consumo diario de invierno ÷ producción diaria por kWp en el peor mes**

Usa en PVGIS la producción **mensual** de diciembre o enero, no la anual. En las instalaciones aisladas se suele dar más inclinación a los paneles para aprovechar el sol bajo de invierno.

### Baterías: días de autonomía

**Batería (kWh) ≈ consumo diario × días de autonomía ÷ profundidad de descarga útil**

- La referencia más repetida entre los usuarios es **unos 3 días de autonomía**.
- Si tienes un generador fiable, muchos se quedan en **1 día**.
- Profundidad de descarga útil: en torno al 80–90 % en litio (LiFePO4) y alrededor del **50 % en plomo-ácido**, si no quieres acortar mucho su vida.

### No olvides la recarga tras días nublados

Un usuario con instalación aislada lo resume: tras dos días nublados, los paneles tienen que cubrir el consumo del día **y además** recargar la batería. Si están justos para el consumo diario, la batería nunca se recupera. Añade margen de paneles.

### El generador no es un fracaso

Casi todas las instalaciones aisladas de vivienda familiar de las que hablan sus propietarios tienen un **generador de respaldo** para las semanas malas de invierno. Dimensionar paneles y baterías para no usarlo nunca suele disparar el coste.

## Los «detalles» que hunden una instalación aislada

- **Consumo en vacío del inversor.** Un inversor encendido consume aunque no haya nada conectado: según el modelo, del orden de 20 a 40 W, o cerca del 1 % de su potencia. Son entre 0,5 y 1 kWh al día, que en invierno pueden ser una parte importante de tu producción. Mídelo con un shunt con todo apagado.
- **Picos de arranque.** Bombas de pozo, compresores y motores piden varias veces su potencia nominal al arrancar. Hay usuarios con inversores de 3.000 W que no consiguen arrancar una bomba de 1 CV.
- **Tensión del sistema.** Con 3.000 W, a 12 V circulan 250 A; a 48 V, unos 62,5 A. Salvo en instalaciones muy pequeñas, 48 V permite cables más finos y menos pérdidas.
- **Frío y baterías de litio.** Las LiFePO4 **no deben cargarse por debajo de 0 °C**: el BMS normalmente corta la carga y la reanuda en torno a 5 °C. Pueden descargarse con más frío. Si la batería va en un cobertizo sin calefacción, elige un modelo con calefactor integrado o aíslala.

## Antes de comprar

- Comprueba las sombras de invierno, no solo las de verano.
- Pide presupuestos detallados con marcas, garantías, producción estimada por meses y consumo en vacío del inversor.

Puedes obtener una estimación completa para tu caso con la [calculadora de autosuficiencia](/es/calculadora) y pedir presupuestos en el [directorio de empresas](/es/empresas).`,
    },
    en: {
      slug: "how-to-size-a-home-solar-system",
      title: "How to size a home solar system: what calculators don't tell you",
      seoTitle: "How to size solar panels and batteries | Selfree",
      meta: "Grid-tied or off-grid: how to size panels and batteries from your hourly usage, the worst month of the year, inverter idle draw and the cold.",
      excerpt: "Grid-tied and off-grid systems are sized in opposite ways. Here's how to do it, using the real experience of owners and installers.",
      content: `"How many panels do I need?" has two very different answers depending on whether you stay on the grid or leave it. This guide gathers what comes up most among owners and installers who share the real numbers from their systems.

## First: your usage hour by hour

The number-one mistake, according to owners themselves, is sizing from the annual total on your bill. What matters is **when** you use power:

- Download your hourly or half-hourly data from your utility or smart-meter app. A few months help; a full year is best.
- See how much of your use falls in daylight and how much in the evening and night.
- Measure big loads separately: water heater, heat pump, oven, well pump.

## Case 1: grid-tied solar

### Panels

**Array size (kW) ≈ annual usage to cover (kWh) ÷ annual output per kW at your location**

Free tools such as the European Commission's [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/), which covers most of the world, give the output per kW for your exact roof, orientation and tilt.

*Illustrative example:* to cover 2,000 kWh a year where each kW produces 1,500 kWh, you'd need about 2,000 ÷ 1,500 ≈ 1.3 kW.

With the grid, the aim isn't to cover 100% of your usage. It's to **use as much of what you produce as possible**. What you don't use is exported, and it's almost always paid or credited at a lower price than the power you buy. That's why every kWh you use as it's produced is worth more than one you export. Find out what your power company pays for exports: it changes the maths more than anything else.

### Battery or not?

A practical rule shared by solar owners:

**Usable battery (kWh) ≈ the smaller of your daily exported surplus or your night-time usage**

A battery bigger than your surplus never fills; one bigger than your night use never empties. Plan on using about 90% of a lithium battery's nominal capacity.

What owners report:

- A battery **rarely pays for itself** if exports are paid well or your power company offers a "virtual battery".
- It makes more sense with high evening use (EV, heat pump), big time-of-use price gaps or a need for backup during outages.
- Don't build your payback on today's export rate staying put. Many owners warn it's the least stable number.

Simulate with your own hourly data before deciding.

## Case 2: off-grid

Here the logic flips. You don't size for the average; you size for **the worst time of year**.

### Panels: size for December, not the year

Winter brings fewer sun hours and more usage (lighting, heating). One example shared by an owner, using PVWatts data for Duluth, Minnesota: 1 kW of panels gave about 69 kWh in November versus 130 kWh in August, roughly half.

**Panels (kW) ≈ winter daily usage ÷ daily output per kW in the worst month**

Use the **monthly** output for December or January, not the annual figure. Off-grid arrays are often tilted steeper to favour the low winter sun.

### Batteries: days of autonomy

**Battery (kWh) ≈ daily usage × days of autonomy ÷ usable depth of discharge**

- The most repeated rule of thumb among owners is **about 3 days of autonomy**.
- With a reliable generator, many settle for **1 day**.
- Usable depth of discharge: around 80–90% for lithium (LiFePO4), and about **50% for lead-acid** if you don't want to shorten its life badly.

### Don't forget recharging after cloudy days

One off-grid owner sums it up: after two cloudy days, the panels must cover that day's usage **and** recharge the battery. If the array only just covers daily usage, the battery never recovers. Add array headroom.

### A generator isn't failure

Almost every off-grid family home whose owners share their experience has a **backup generator** for the bad winter weeks. Sizing panels and batteries never to need it tends to send costs through the roof.

## The "details" that sink an off-grid system

- **Inverter idle draw.** An inverter that's switched on uses power even with nothing plugged in: roughly 20–40 W depending on the model, or about 1% of its rating. That's 0.5–1 kWh a day, which can be a big share of winter production. Measure it with a shunt and everything off.
- **Surge loads.** Well pumps, compressors and motors draw several times their rated power to start. Some owners with 3,000 W inverters can't start a 1 HP pump.
- **System voltage.** At 3,000 W, 12 V means 250 A; 48 V means about 62.5 A. Beyond small systems, 48 V allows thinner cables and lower losses.
- **Cold and lithium batteries.** LiFePO4 **must not be charged below 0 °C (32 °F)**. The BMS usually blocks charging and resumes around 5 °C (41 °F). They can discharge in colder conditions. If the battery lives in an unheated shed, pick a self-heating model or insulate it.

## Before you buy

- Check winter shading, not just summer.
- Get detailed quotes with brands, warranties, month-by-month estimated output and the inverter's idle draw.

You can get a full estimate for your case with the [self-sufficiency calculator](/en/calculator) and request quotes through the [company directory](/en/companies).`,
    },
  },
  {
    key: "rainwater",
    category: "water",
    featured: true,
    related: ["kit-recogida-agua-lluvia", "deposito-de-agua", "sistema-filtracion-agua", "bomba-de-agua"],
    sources: [PERMIES_FIRSTFLUSH, PERMIES_POTABLE, PERMIES_RAINADVICE, PERMIES_BUILDING, GRAFMAN, TWDB, BRANZ, WHO],
    es: {
      slug: "recogida-agua-de-lluvia-cuanta-puedes-captar",
      title: "Recogida de agua de lluvia: cálculo, depósito y los fallos que más se repiten",
      seoTitle: "Recogida de agua de lluvia: cálculo y errores comunes | Selfree",
      meta: "Cuánta lluvia capta tu tejado, cómo dimensionar el depósito según los meses secos, cuánto desviar en primeras lluvias y cómo evitar algas y mosquitos.",
      excerpt: "Un milímetro de lluvia sobre un metro cuadrado es un litro. Pero el tamaño del depósito, el desvío de primeras lluvias y el tipo de tejado deciden si el sistema funciona.",
      content: `Captar agua de lluvia es sencillo sobre el papel. Según los usuarios que llevan años haciéndolo, los problemas reales casi nunca son de cálculo: son algas, mosquitos, sedimentos removidos y depósitos que se quedan cortos justo en verano.

## Cuánta agua capta tu tejado

**1 mm de lluvia sobre 1 m² = 1 litro.**

**Agua captable (litros/año) ≈ superficie del tejado en planta (m²) × lluvia anual (mm) × coeficiente**

- **Superficie en planta**: mide la proyección horizontal del tejado, no la superficie inclinada.
- **Coeficiente**: recoge las pérdidas por evaporación, salpicaduras y el agua que se desvía. En tejados lisos se suele tomar en torno a 0,8.

*Ejemplo ilustrativo:* 100 m² con 600 mm al año dan unos 100 × 600 × 0,8 = 48.000 litros (48 m³).

## El tamaño del depósito lo decide el verano, no el año

El dato anual engaña. En muchos climas llueve poco justo cuando más agua necesita el huerto. Por eso los usuarios con experiencia recomiendan dimensionar el depósito para **el periodo seco más largo de tu zona**:

1. Busca la lluvia **mensual** de tu zona en el servicio meteorológico de tu país.
2. Calcula cuánto necesitas en los meses secos, sobre todo para riego.
3. El depósito debe acumular lo suficiente en los meses de lluvia para llegar al final del verano.

Si el depósito sale enorme, reduce primero la demanda: riego por goteo, acolchado del suelo y plantas adaptadas a tu clima.

## El desvío de primeras lluvias: cuánto

Las primeras lluvias arrastran polvo, polen, hojas y excrementos de pájaros. Si entran en el depósito, acaban como lodo en el fondo y alimento para bacterias y algas. Un desviador de primeras lluvias (*first flush*) aparta esa primera agua.

No hay un valor único; depende de lo sucio que esté el tejado:

- **Tejado limpio** (sin árboles cerca ni pájaros): en torno a **0,5 litros por m²** de tejado.
- **Tejado con árboles, pájaros o polvo**: en torno a **2 litros por m²**.

Los usuarios advierten de que un simple tubo desviador vertical suele quedarse corto en tejados grandes. Un tubo de mayor diámetro o un pequeño depósito de desvío permite ajustar el volumen. Desviar algo, aunque sea menos de lo ideal, es mejor que nada.

## Algas, sedimentos y mosquitos

- **Luz**: es la causa de las algas. El depósito debe ser **opaco** y estar tapado. Los depósitos translúcidos acaban verdes.
- **Entrada tranquila**: que el agua entre por el fondo con un codo hacia arriba, sin remover el sedimento.
- **Salida flotante**: toma el agua unos centímetros bajo la superficie con una boya, o al menos por encima del nivel del lodo. Es la parte más limpia del depósito.
- **Mosquitos**: malla fina en todas las entradas, rebosaderos y ventilaciones. Un depósito sin malla en verano es un criadero.
- **Rebosadero**: llévalo lejos de los cimientos de la casa y, si puedes, a una zona de infiltración.

## Tu tejado decide para qué sirve el agua

- **Metal sin pintar, teja cerámica o pizarra**: buenos para cualquier uso, con tratamiento.
- **Tela asfáltica o tejas asfálticas**: aptos para riego, no para beber. Un estudio del Texas Water Development Board encontró mucho carbono orgánico disuelto en el agua de estos tejados.
- **Madera tratada o pinturas no aptas**: solo para riego.
- **Remates de plomo**: no bebas agua que haya tocado plomo sin recubrir.
- **Tejado nuevo**: deja pasar una buena lluvia antes de conectar la bajante al depósito.
- **Fibrocemento antiguo (uralita)**: puede contener amianto. No lo lijes, perfores ni limpies a presión. Consulta a un profesional.

## Usos y tratamiento

- **Riego y limpieza**: filtro de hojas y desvío de primeras lluvias.
- **Inodoros y lavadora**: además, filtración de sedimentos.
- **Consumo humano**: ningún tejado da agua potable sin tratamiento. Hace falta filtración por etapas, desinfección (por ejemplo, ultravioleta) y **análisis periódicos en laboratorio**. Toma como referencia las guías de calidad del agua de la OMS.

Si usas el agua de lluvia dentro de casa, mantén su circuito **separado** del de agua potable y pon una válvula antirretorno: así nunca puede entrar agua sin tratar en las tuberías de beber.

Calcula cuánta agua podrías aportar en tu caso con la [calculadora de autosuficiencia](/es/calculadora).`,
    },
    en: {
      slug: "rainwater-harvesting-how-much-can-you-collect",
      title: "Rainwater harvesting: sizing, tanks and the mistakes people keep making",
      seoTitle: "Rainwater harvesting: sizing and common mistakes | Selfree",
      meta: "How much rain your roof collects, how to size a tank for your dry months, how much first flush to divert and how to keep algae and mosquitoes out.",
      excerpt: "One millimetre of rain on one square metre is one litre. But tank size, first-flush diversion and roof material decide whether the system works.",
      content: `Collecting rainwater is simple on paper. According to people who've done it for years, the real problems are rarely the maths. They're algae, mosquitoes, stirred-up sediment and tanks that run dry right in summer.

## How much your roof collects

**1 mm of rain on 1 m² = 1 litre** (in US units: 1 inch of rain on 1,000 sq ft ≈ 620 gallons).

**Collectable water (litres/year) ≈ roof footprint (m²) × annual rainfall (mm) × coefficient**

- **Footprint**: measure the horizontal projection of the roof, not the sloped surface.
- **Coefficient**: covers losses to evaporation, splashing and diverted water. For smooth roofs, around 0.8 is commonly used.

*Illustrative example:* 100 m² with 600 mm a year gives about 100 × 600 × 0.8 = 48,000 litres (48 m³).

## Summer sets the tank size, not the year

The annual figure is misleading. In many climates the least rain falls exactly when the garden needs the most water. That's why experienced users size the tank for **the longest dry spell in your area**:

1. Look up your **monthly** rainfall from your country's weather service.
2. Work out what you need through the dry months, especially for irrigation.
3. The tank must store enough during the wet months to last to the end of the dry season.

If the tank comes out huge, cut demand first: drip irrigation, mulch and plants suited to your climate.

## First-flush diversion: how much

The first rain washes dust, pollen, leaves and bird droppings off the roof. If they reach the tank, they end up as sludge on the bottom and food for bacteria and algae. A first-flush diverter sends that first water away.

There's no single figure; it depends on how dirty the roof is:

- **Clean roof** (no trees or birds): about **0.5 litres per m²** of roof.
- **Roof with trees, birds or dust**: about **2 litres per m²**.
- Some US guidance uses **1–2 gallons per 100 sq ft** (about 0.4–0.8 litres per m²).

Users warn that a single vertical diverter pipe often holds too little for a large roof. A wider pipe or a small diversion tank lets you adjust the volume. Diverting some, even if less than ideal, beats none.

## Algae, sediment and mosquitoes

- **Light** causes algae. The tank must be **opaque** and covered. Translucent tanks turn green.
- **Calmed inlet**: bring water in at the bottom through an upturned elbow so it doesn't stir the sediment.
- **Floating outlet**: draw water a few inches below the surface with a float, or at least above the sludge line. It's the cleanest water in the tank.
- **Mosquitoes**: fine mesh on every inlet, overflow and vent. An unscreened tank in summer is a breeding ground.
- **Overflow**: send it well away from the house foundations, ideally to an infiltration area.

## Your roof decides what the water is for

- **Bare metal, clay tile or slate**: fine for any use, with treatment.
- **Asphalt shingles**: fine for irrigation, not for drinking. A Texas Water Development Board study found high dissolved organic carbon in water from these roofs.
- **Treated timber or unsuitable paints**: irrigation only.
- **Lead flashing**: don't drink water that has touched uncoated lead.
- **New roof**: let a good rain wash it before connecting the downpipe to the tank.
- **Old asbestos-cement sheeting**: don't sand, drill or pressure-wash it. Get professional advice.

## Uses and treatment

- **Irrigation and cleaning**: leaf screen plus first-flush diversion.
- **Toilets and laundry**: add sediment filtration.
- **Drinking**: no roof gives drinkable water without treatment. You need staged filtration, disinfection (UV, for example) and **regular laboratory testing**. Use the WHO drinking-water quality guidelines as your reference.

If you use rainwater indoors, keep its pipework **separate** from the drinking-water supply and fit a backflow preventer, so untreated water can never get into the drinking lines.

Work out how much water you could provide with the [self-sufficiency calculator](/en/calculator).`,
    },
  },
];
