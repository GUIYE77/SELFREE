/**
 * Textos de los pines de Pinterest y posts de Instagram, uno por guía.
 * Cada cifra sale de la guía correspondiente (scripts/seed-data/*): no añadas datos que no estén en ella.
 */
export type Lang = "es" | "en";
export type Piece = {
  /** Frase gancho, la que va en el cartel. */
  hook: string;
  /** Línea de apoyo bajo el gancho. */
  sub: string;
  /** Tres claves para la segunda imagen del carrusel de Instagram. */
  tips: [string, string, string];
  /** Título del pin en Pinterest (máx. 100 caracteres). */
  pinTitle: string;
  /** Descripción del pin y base del texto de Instagram. */
  caption: string;
};
export type GuideCopy = { key: string; slug: Record<Lang, string>; art: string; copy: Record<Lang, Piece> };

export const GUIDES: GuideCopy[] = [
  {
    key: "start-self-sufficiency",
    slug: { es: "como-empezar-a-ser-autosuficiente", en: "how-to-start-being-self-sufficient" },
    art: "hero",
    copy: {
      es: {
        hook: "Reduce antes de producir",
        sub: "8 lecciones de quienes ya viven de forma autosuficiente",
        tips: [
          "Observa tu terreno un año entero antes de los grandes proyectos.",
          "Mide tu consumo real antes de comprar ningún equipo.",
          "Primero el agua y las vallas; después el huerto y los animales.",
        ],
        pinTitle: "Cómo empezar a ser autosuficiente: 8 lecciones de quienes ya lo han hecho",
        caption:
          "El kWh más barato es el que no consumes. Antes de comprar placas, baterías o animales: observa tu terreno un año, mide tu consumo real y empieza cerca de casa. Hemos reunido lo que repiten quienes ya viven de forma autosuficiente.",
      },
      en: {
        hook: "Reduce before you produce",
        sub: "8 lessons from people who already live self-sufficiently",
        tips: [
          "Watch your land for a full year before big projects.",
          "Measure your real usage before you buy any equipment.",
          "Water and fences first; garden and animals after.",
        ],
        pinTitle: "How to start becoming self-sufficient: 8 lessons from people who've done it",
        caption:
          "The cheapest kWh is the one you don't use. Before buying panels, batteries or animals: watch your land for a year, measure your real usage and start close to the house. Here's what people who already live self-sufficiently keep repeating.",
      },
    },
  },
  {
    key: "home-garden",
    slug: { es: "huerto-de-autoconsumo-cuanto-plantar", en: "home-vegetable-garden-how-much-to-plant" },
    art: "seeds",
    copy: {
      es: {
        hook: "Tu primer huerto: 10–20 m²",
        sub: "Cuánto plantar y cómo empezar sin frustrarte",
        tips: [
          "Busca 6–8 horas de sol directo, cerca de casa y del agua.",
          "Siembra lo de verano después de la última helada de tu zona.",
          "Goteo con programador y acolchado: menos trabajo y menos agua.",
        ],
        pinTitle: "Huerto de autoconsumo: cuánto plantar el primer año y cómo empezar",
        caption:
          "El error más repetido: empezar con un huerto enorme que en julio se come la maleza. Con 10–20 m² el primer año ya hay comida para la mesa, y amplías cuando funcione. Dónde ponerlo, qué cultivar y cómo regar.",
      },
      en: {
        hook: "Your first garden: 100–200 sq ft",
        sub: "How much to plant and how to start without burning out",
        tips: [
          "Find 6–8 hours of direct sun, close to the house and water.",
          "Plant summer crops after your area's last frost date.",
          "Drip irrigation on a timer plus mulch: less work, less water.",
        ],
        pinTitle: "Home vegetable garden: how much to plant in year one and how to start",
        caption:
          "The most common mistake: starting with a huge plot the weeds swallow by July. 100–200 sq ft in year one already puts food on the table, and you expand once it works. Where to put it, what to grow and how to water.",
      },
    },
  },
  {
    key: "greenhouse",
    slug: { es: "invernadero-en-casa-como-elegirlo-y-cultivar", en: "home-greenhouse-how-to-choose-and-grow" },
    art: "greenhouse",
    copy: {
      es: {
        hook: "En un invernadero, el enemigo es el calor",
        sub: "Hacia los 40 °C el tomate empieza a tirar la flor",
        tips: [
          "Cómpralo más grande de lo que crees: casi nadie lo quiere más pequeño.",
          "Ventanas en el techo y aperturas automáticas antes que calefacción.",
          "Antes de una tormenta, cierra todas las puertas y ventanas.",
        ],
        pinTitle: "Invernadero en casa: cómo elegirlo, dónde ponerlo y cómo evitar que se cueza todo",
        caption:
          "Un invernadero cerrado se calienta mucho más rápido de lo que esperas. Tamaño, ubicación, material, ventilación y qué cultivar en cada estación, según especialistas y propietarios con años de uso.",
      },
      en: {
        hook: "In a greenhouse, heat is the enemy",
        sub: "Tomatoes start dropping flowers around 40 °C (104 °F)",
        tips: [
          "Buy bigger than you think: almost nobody wishes it were smaller.",
          "Roof vents and automatic openers before any heater.",
          "Before a storm, close every door and vent.",
        ],
        pinTitle: "Home greenhouse: how to choose it, where to put it and how to stop it overheating",
        caption:
          "A closed greenhouse heats up far faster than beginners expect. Size, siting, glazing, ventilation and what to grow each season, from extension specialists and long-time owners.",
      },
    },
  },
  {
    key: "backyard-chickens",
    slug: { es: "gallinas-en-casa-guia-para-empezar", en: "backyard-chickens-beginners-guide" },
    art: "chicken_coop",
    copy: {
      es: {
        hook: "2 gallinas por cada persona que come huevos",
        sub: "Cuántas tener, mejores razas y cómo empezar",
        tips: [
          "Empieza con 3 a 6 pollitas a punto de poner. Nunca una sola.",
          "No hace falta gallo para tener huevos.",
          "Malla fuerte enterrada y gallinero cerrado cada noche.",
        ],
        pinTitle: "Gallinas en casa: cuántas tener, mejores razas y cómo empezar",
        caption:
          "Una regla muy usada: 2 gallinas por cada persona que come huevos. Empieza con pollitas a punto de poner, protege el gallinero de depredadores y cuenta con que en invierno pondrán menos.",
      },
      en: {
        hook: "2 hens for every person who eats eggs",
        sub: "How many to keep, the best breeds and how to start",
        tips: [
          "Start with 3 to 6 point-of-lay pullets. Never just one.",
          "You don't need a rooster to get eggs.",
          "Buried hardware cloth, and lock the coop every night.",
        ],
        pinTitle: "Backyard chickens: how many to keep, the best breeds and how to start",
        caption:
          "A widely used rule: 2 hens for every person who eats eggs. Start with point-of-lay pullets, predator-proof the coop and expect fewer eggs in winter.",
      },
    },
  },
  {
    key: "backyard-ducks",
    slug: { es: "patos-en-casa-guia-para-empezar", en: "backyard-ducks-beginners-guide" },
    art: "duck",
    copy: {
      es: {
        hook: "¿Patos o gallinas?",
        sub: "Lo que cuentan quienes tienen las dos",
        tips: [
          "Los patos llevan mejor el frío y la lluvia, y se comen las babosas.",
          "Cada pato bebe alrededor de 1 litro de agua al día.",
          "Nunca uno solo: empieza con al menos 3.",
        ],
        pinTitle: "Patos en casa: ventajas frente a las gallinas, mejores razas y cómo empezar",
        caption:
          "Ventajas y desventajas de los patos frente a las gallinas, las mejores razas para huevos y lo que más trabajo da: el agua. Según criadores y propietarios que tienen las dos especies.",
      },
      en: {
        hook: "Ducks or chickens?",
        sub: "What people who keep both report",
        tips: [
          "Ducks handle cold and rain better, and they eat slugs.",
          "Each duck drinks about 1 quart (1 L) of water a day.",
          "Never just one: start with at least 3.",
        ],
        pinTitle: "Backyard ducks vs chickens: pros, cons, best breeds and how to start",
        caption:
          "How ducks compare to chickens, the best breeds for eggs and the part that takes the most work: water. From breeders and owners who keep both.",
      },
    },
  },
  {
    key: "beekeeping",
    slug: { es: "apicultura-para-empezar-colmenas-en-casa", en: "beekeeping-for-beginners-backyard-hives" },
    art: "beehive",
    copy: {
      es: {
        hook: "Empieza con dos colmenas, no con una",
        sub: "Apicultura para empezar: el primer año sin errores",
        tips: [
          "Compra un núcleo a un apicultor de confianza de tu zona.",
          "Cuenta la varroa: mirar no basta.",
          "El primer año no esperes miel.",
        ],
        pinTitle: "Apicultura para principiantes: colmenas, abejas y el primer año sin errores",
        caption:
          "Con dos colmenas comparas y detectas antes si una va mal. Qué colmena y qué abeja elegir, dónde ponerlas y cómo controlar la varroa, la primera causa de pérdida de colonias en principiantes.",
      },
      en: {
        hook: "Start with two hives, not one",
        sub: "Beekeeping for beginners: a first year without mistakes",
        tips: [
          "Buy a nuc from a reputable local beekeeper.",
          "Count varroa mites: looking isn't enough.",
          "Don't expect honey in year one.",
        ],
        pinTitle: "Beekeeping for beginners: hives, bees and a first year without mistakes",
        caption:
          "With two hives you can compare them and spot early when one is struggling. Which hive and bee to choose, where to put them and how to keep varroa, the leading cause of colony loss for beginners, under control.",
      },
    },
  },
  {
    key: "rainwater",
    slug: { es: "recogida-agua-de-lluvia-cuanta-puedes-captar", en: "rainwater-harvesting-how-much-can-you-collect" },
    art: "rain_kit",
    copy: {
      es: {
        hook: "1 mm de lluvia en 1 m² = 1 litro",
        sub: "Calcula cuánta agua recoge tu tejado",
        tips: [
          "Dimensiona el depósito para tu sequía más larga, no para el año.",
          "Depósito opaco y tapado: la luz trae algas.",
          "Ningún tejado da agua potable sin tratamiento.",
        ],
        pinTitle: "Recogida de agua de lluvia: cuánta capta tu tejado y qué depósito necesitas",
        caption:
          "La cifra anual engaña: en muchos climas llueve menos justo cuando el huerto más agua necesita. Cómo calcular lo que recoge tu tejado, el tamaño del depósito y los fallos que más se repiten.",
      },
      en: {
        hook: "1 inch of rain on 1,000 sq ft ≈ 620 gallons",
        sub: "Work out how much water your roof can collect",
        tips: [
          "Size the tank for your longest dry spell, not the year.",
          "Opaque, covered tank: light grows algae.",
          "No roof gives drinkable water without treatment.",
        ],
        pinTitle: "Rainwater harvesting: how much your roof collects and what tank you need",
        caption:
          "The yearly total is misleading: in many climates the least rain falls exactly when the garden needs the most. How to work out what your roof collects, size the tank and avoid the mistakes people keep making.",
      },
    },
  },
  {
    key: "well-water",
    slug: { es: "agua-de-pozo-potable-analisis-y-tratamiento", en: "private-well-water-testing-and-treatment" },
    art: "water_filter",
    copy: {
      es: {
        hook: "Analiza el agua de tu pozo al menos una vez al año",
        sub: "Análisis, protección y tratamiento del agua de pozo",
        tips: [
          "Analiza coliformes, E. coli y nitratos.",
          "Lejos de fosas sépticas, estiércol y gallineros.",
          "Tratamiento en este orden: sedimentos, carbón y luz UV.",
        ],
        pinTitle: "Agua de pozo potable: qué analizar, cómo protegerlo y cómo tratarla",
        caption:
          "«Siempre la hemos bebido» no es un análisis. Qué analizar y cuándo, cómo proteger el pozo y en qué orden instalar el tratamiento, según las guías de salud pública.",
      },
      en: {
        hook: "Test your well water at least once a year",
        sub: "Testing, protection and treatment for private wells",
        tips: [
          "Test for coliform bacteria, E. coli and nitrate.",
          "Keep it well away from septic systems, manure and coops.",
          "Treat in this order: sediment, carbon, then UV.",
        ],
        pinTitle: "Private well water: what to test, how to protect it and how to treat it",
        caption:
          "\"We've always drunk it\" isn't a water test. What to test and when, how to protect the well and the order to install treatment, from public health guidance.",
      },
    },
  },
  {
    key: "size-solar",
    slug: { es: "como-dimensionar-instalacion-solar", en: "how-to-size-a-home-solar-system" },
    art: "solar_panel",
    copy: {
      es: {
        hook: "Si vives sin red, dimensiona para diciembre",
        sub: "Lo que no te cuentan las calculadoras solares",
        tips: [
          "Parte de tu consumo hora a hora, no del total de la factura.",
          "Un inversor encendido sin carga gasta 0,5–1 kWh al día.",
          "Comprueba las sombras de invierno, no solo las de verano.",
        ],
        pinTitle: "Cómo dimensionar una instalación solar: lo que no te cuentan las calculadoras",
        caption:
          "En una instalación aislada no se dimensiona para la media, sino para el peor momento del año. Paneles, baterías y los detalles que más fallan, según propietarios que ya lo han vivido.",
      },
      en: {
        hook: "Off-grid? Size your solar for December",
        sub: "What solar calculators don't tell you",
        tips: [
          "Start from your hour-by-hour usage, not your yearly bill.",
          "An idle inverter can use 0.5–1 kWh a day.",
          "Check winter shading, not just summer.",
        ],
        pinTitle: "How to size a home solar system: what the calculators don't tell you",
        caption:
          "Off-grid, you don't size for the average; you size for the worst time of year. Panels, batteries and the details that sink systems, from owners who've been through it.",
      },
    },
  },
  {
    key: "food-preservation",
    slug: { es: "conservar-alimentos-en-casa-de-forma-segura", en: "home-food-preservation-safely" },
    art: "preservation",
    copy: {
      es: {
        hook: "Congela y seca primero. Embota después",
        sub: "Conservar alimentos en casa de forma segura",
        tips: [
          "Escalda casi todas las verduras antes de congelarlas.",
          "Para fermentar verdura rallada, alrededor de un 3 % de sal.",
          "Verduras y legumbres en conserva: olla a presión y recetas probadas.",
        ],
        pinTitle: "Conservar alimentos en casa: congelar, secar, fermentar y embotar con seguridad",
        caption:
          "Congelar y secar son lo más fácil para empezar. El embotado es lo que más independencia da y el único método con un riesgo serio si se hace mal. Cómo hacerlo bien, paso a paso.",
      },
      en: {
        hook: "Freeze and dry first. Can later",
        sub: "Preserving food at home, safely",
        tips: [
          "Blanch most vegetables before freezing them.",
          "Fermenting shredded vegetables: about 3% salt.",
          "Canning vegetables and beans: pressure canner and tested recipes.",
        ],
        pinTitle: "Home food preservation: freezing, drying, fermenting and canning safely",
        caption:
          "Freezing and drying are the easiest places to start. Canning gives the most independence, and it's the only method with a serious risk if done wrong. How to do it right, step by step.",
      },
    },
  },
  {
    key: "biomass-heating",
    slug: { es: "calefaccion-con-biomasa-lena-pellet-astilla", en: "biomass-heating-firewood-pellets-wood-chips" },
    art: "biomass",
    copy: {
      es: {
        hook: "Leña, pellet o astilla: ¿cuál te conviene?",
        sub: "Calefacción con biomasa y cómo producir tu propio combustible",
        tips: [
          "La leña es lo más independiente; el pellet, lo más cómodo.",
          "Quema la leña con menos de un 20 % de humedad.",
          "Un detector de monóxido de carbono junto a cada estufa.",
        ],
        pinTitle: "Calefacción con biomasa: leña, pellet o astilla y cómo producir tu combustible",
        caption:
          "Aísla primero y elige después. Qué combustible encaja contigo, estufa o caldera, cuánto monte necesitas para tu propia leña y la seguridad que no puede faltar.",
      },
      en: {
        hook: "Firewood, pellets or wood chips?",
        sub: "Biomass heating and how to grow your own fuel",
        tips: [
          "Firewood is the most independent; pellets the most convenient.",
          "Burn firewood below 20% moisture.",
          "A carbon monoxide detector next to every stove.",
        ],
        pinTitle: "Biomass heating: firewood, pellets or wood chips, and how to grow your own fuel",
        caption:
          "Insulate first, then choose. Which fuel suits you, stove or boiler, how much woodland you need for your own firewood, and the safety basics you can't skip.",
      },
    },
  },
];

export const UI: Record<Lang, { readGuide: string; linkInBio: string; tipsTitle: string; calcCta: string; calcSub: string; free: string }> = {
  es: {
    readGuide: "Lee la guía completa en Selfree",
    linkInBio: "Guía completa: enlace en la bio",
    tipsTitle: "Lo que conviene saber",
    calcCta: "Calcula tu autosuficiencia",
    calcSub: "Gratis, en 3 pasos, con datos de tu país",
    free: "Guía gratuita",
  },
  en: {
    readGuide: "Read the full guide on Selfree",
    linkInBio: "Full guide: link in bio",
    tipsTitle: "Worth knowing",
    calcCta: "Calculate your self-sufficiency",
    calcSub: "Free, in 3 steps, with data for your country",
    free: "Free guide",
  },
};

export const HASHTAGS: Record<Lang, string> = {
  es: "#autosuficiencia #vidarural #huerto #autoconsumo #energiasolar #sostenibilidad #vidasencilla #selfree",
  en: "#homesteading #selfsufficiency #offgridliving #homestead #gardening #solarpower #sustainableliving #selfree",
};
