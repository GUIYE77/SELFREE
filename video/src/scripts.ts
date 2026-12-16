/**
 * Guiones de los vídeos cortos (Shorts, Reels, TikTok). Cada dato sale de la guía
 * correspondiente de Selfree: no añadas cifras que no estén en ella.
 * focus = [x, y, zoom] sobre la ilustración (400×260; la de inicio, "hero", mide 800×600).
 */
import type { Fx } from "./fx";

export type Scene = { say: string; sign: string; focus: [number, number, number]; fx?: Fx[]; /** Solo en el vídeo de presentación: qué función de la web muestra. */ panel?: string };
export type VideoScript = {
  id: string;
  /** Personajes animados (src/cast.tsx) que se dibujan sobre la ilustración. */
  cast?: string;
  /** Palabras de la versión inglesa que sustituyen a las españolas en las marcas de tiempo. */
  cues?: Record<string, string>;
  /** Ajuste del volumen de la voz para igualar todos los vídeos (por defecto: 1, o 1,58 en inglés). */
  gain?: number;
  lang: "es" | "en";
  art: string;
  voice: string;
  /** Animaciones que acompañan todo el vídeo. */
  ambient?: Fx[];
  scenes: Scene[];
  cta: { say: string; sign: string; sub: string };
};

/** Voz elegida para los vídeos en español (ElevenLabs). */
const VOZ_ES = "zwSWYVxFlUKxjj6xOUAx";

const CTA_ES = { say: "Tienes la guía completa, gratis, en Selfree. Enlace en el perfil.", sign: "Guía gratis en Selfree", sub: "Enlace en el perfil" };
const es = (id: string, art: string, scenes: Scene[], ambient: Fx[] = [], cast?: string): VideoScript => ({ id, lang: "es", art, voice: VOZ_ES, scenes, ambient, cast, cta: CTA_ES });

const ES_SCRIPTS: VideoScript[] = [
  es("empezar-es", "hero", [
    { say: "¿Quieres ser más autosuficiente? Empieza por reducir, no por producir.", sign: "Reduce antes de producir", focus: [400, 300, 1], fx: [{ k: "sun", x: 600, y: 150, r: 70 }, { k: "sparkle", x: 465, y: 300 }] },
    { say: "Observa tu terreno un año entero antes de los grandes proyectos.", sign: "Observa un año entero", focus: [260, 460, 1.5], fx: [{ k: "sprout", xs: [140, 220, 300, 380], y: 500 }] },
    { say: "Mide tu consumo real antes de comprar ningún equipo.", sign: "Mide antes de comprar", focus: [465, 370, 1.6], fx: [{ k: "badge", x: 465, y: 280, text: "kWh", at: "consumo" }, { k: "sparkle", x: 465, y: 360 }] },
    { say: "Y el orden importa: primero el agua y las vallas; después, el huerto y los animales.", sign: "Primero, el agua", focus: [650, 375, 1.8], fx: [{ k: "drop", x: 650, y0: 200, y1: 350, at: "agua" }, { k: "fill", x: 619, y: 333, w: 62, h: 83, at: "agua" }] },
  ]),
  es("huerto-es", "seeds", [
    { say: "¿Cuánto huerto necesitas el primer año?", sign: "¿Cuánto huerto?", focus: [200, 130, 1], fx: [{ k: "sparkle", x: 262, y: 110 }] },
    { say: "Empieza con diez a veinte metros cuadrados. Ya es suficiente para tener comida en la mesa.", sign: "De 10 a 20 m²", focus: [200, 175, 1.4], fx: [{ k: "sparkle", x: 200, y: 120, at: "suficiente" }] },
    { say: "Busca de seis a ocho horas de sol directo, cerca de casa y del agua.", sign: "6–8 horas de sol", focus: [330, 70, 1.9], fx: [{ k: "sun", x: 336, y: 54, r: 24 }] },
    { say: "Siembra lo de verano después de la última helada de tu zona.", sign: "Después de la helada", focus: [200, 110, 1.6], fx: [{ k: "snow" }, { k: "check", x: 340, y: 150, at: "helada" }] },
    { say: "Y riego por goteo con programador, más acolchado: menos trabajo y menos agua.", sign: "Goteo y acolchado", focus: [300, 190, 1.8], fx: [] },
  ], [], "huerto"),
  es("invernadero-es", "greenhouse", [
    { say: "En un invernadero, el enemigo no es el frío: es el calor.", sign: "El enemigo es el calor", focus: [200, 130, 1], fx: [{ k: "sun", x: 64, y: 54, r: 22 }, { k: "heat" }] },
    { say: "Hacia los cuarenta grados, el tomate empieza a tirar la flor.", sign: "40 °C: adiós a la flor", focus: [150, 170, 1.7], fx: [{ k: "thermo", x: 205, y: 120, at: "hacia" }, { k: "heat" }] },
    { say: "Por eso, primero ventilación: ventanas en el techo y aperturas automáticas.", sign: "Ventila por el techo", focus: [200, 90, 1.7], fx: [{ k: "wind" }] },
    { say: "Cómpralo más grande de lo que crees. Casi nadie lo quiere más pequeño.", sign: "Más grande de lo que crees", focus: [200, 130, 1.15], fx: [{ k: "sparkle", x: 200, y: 100 }, { k: "badge", x: 200, y: 50, text: "+ grande", at: "grande" }] },
    { say: "Y antes de una tormenta, cierra todas las puertas y ventanas.", sign: "Ciérralo ante la tormenta", focus: [200, 150, 2], fx: [{ k: "rain" }, { k: "wind" }, { k: "lock", x: 200, y: 170, at: "cierra" }] },
  ]),
  es("gallinas-es", "chicken_coop_bare", [
    { say: "¿Cuántas gallinas necesitas para tener huevos en casa?", sign: "¿Cuántas gallinas necesitas?", focus: [270, 175, 1.1] },
    { say: "Una regla muy usada: dos gallinas por cada persona que come huevos.", sign: "2 por cada persona", focus: [312, 200, 1.35] },
    { say: "Empieza con tres a seis pollitas a punto de poner. Nunca una sola.", sign: "De 3 a 6. Nunca una sola", focus: [290, 205, 1.2] },
    { say: "Y no hace falta gallo para tener huevos.", sign: "Sin gallo", focus: [295, 212, 1.3] },
    { say: "Lo importante es protegerlas: malla fuerte enterrada y el gallinero cerrado cada noche.", sign: "Cerrado cada noche", focus: [235, 175, 1.05] },
  ], [], "gallinas"),
  es("patos-es", "duck_bare", [
    { say: "¿Patos o gallinas? Esto cuentan quienes tienen los dos.", sign: "¿Patos o gallinas?", focus: [180, 190, 1], fx: [{ k: "sun", x: 68, y: 56, r: 24 }] },
    { say: "Los patos llevan mejor el frío y la lluvia. Y se comen las babosas.", sign: "Aguantan frío y lluvia", focus: [175, 200, 1.12] },
    { say: "Pero necesitan agua: cada pato bebe alrededor de un litro al día.", sign: "1 litro al día", focus: [175, 205, 1.2] },
    { say: "Y nunca tengas uno solo: empieza con al menos tres.", sign: "Al menos 3", focus: [272, 195, 1.3] },
  ], [{ k: "ripples", x: 250, y: 214 }], "patos"),
  es("apicultura-es", "beehive_bare", [
    { say: "¿Quieres empezar con abejas? Empieza con dos colmenas, no con una.", sign: "Dos colmenas, no una", focus: [255, 135, 1], fx: [{ k: "sun", x: 330, y: 58, r: 26 }] },
    { say: "Así puedes compararlas y ver a tiempo si una va mal.", sign: "Para compararlas", focus: [262, 130, 1.05] },
    { say: "Compra un núcleo a un apicultor de confianza de tu zona.", sign: "Un núcleo de tu zona", focus: [130, 175, 1.35] },
    { say: "Cuenta la varroa: mirar no basta.", sign: "Cuenta la varroa", focus: [180, 160, 2] },
    { say: "Y el primer año, no esperes miel.", sign: "Año uno: sin miel", focus: [192, 150, 1] },
  ], [], "abejas"),
  es("lluvia-es", "rain_kit", [
    { say: "¿Cuánta agua de lluvia puede recoger tu tejado?", sign: "¿Cuánta agua recoges?", focus: [200, 130, 1], fx: [] },
    { say: "La cuenta es sencilla: un milímetro de lluvia sobre un metro cuadrado es un litro.", sign: "1 mm en 1 m² = 1 litro", focus: [190, 110, 1.6], fx: [] },
    { say: "Dimensiona el depósito para tu sequía más larga, no para el año.", sign: "Piensa en la sequía", focus: [325, 175, 2], fx: [] },
    { say: "Que sea opaco y tapado: la luz trae algas.", sign: "Opaco y tapado", focus: [330, 180, 2.5], fx: [{ k: "lock", x: 300, y: 140, at: "tapado" }] },
    { say: "Y recuerda: ningún tejado da agua potable sin tratamiento.", sign: "No es potable sin tratar", focus: [200, 130, 1.1], fx: [{ k: "cross", x: 150, y: 175, at: "potable" }] },
  ], [{ k: "rain" }], "lluvia"),
  es("pozo-es", "water_filter", [
    { say: "Si bebes agua de pozo, analízala al menos una vez al año.", sign: "Analízala cada año", focus: [200, 130, 1], fx: [{ k: "bubbles", x: 152, y: 152, w: 96, h: 44 }, { k: "check", x: 72, y: 100, at: "ano" }] },
    { say: "Analiza coliformes, E. coli y nitratos.", sign: "Coliformes, E. coli y nitratos", focus: [140, 110, 1.8], fx: [{ k: "scan", x: 200, y: 80, dx: 40 }] },
    { say: "Mantén el pozo lejos de fosas sépticas, estiércol y gallineros.", sign: "Lejos de fosas y estiércol", focus: [70, 140, 1.8], fx: [{ k: "badge", x: 120, y: 90, text: "↔ lejos", at: "lejos" }] },
    { say: "Y si hay que tratarla, en este orden: sedimentos, carbón y luz ultravioleta.", sign: "Sedimentos, carbón, UV", focus: [150, 140, 1.5], fx: [{ k: "drip", xs: [286], y0: 192, y1: 204 }, { k: "sparkle", x: 200, y: 80, at: "ultravioleta" }] },
  ]),
  es("solar-es", "solar_panel", [
    { say: "¿Vas a vivir sin red eléctrica? Dimensiona tus placas para diciembre, no para el año.", sign: "Para diciembre", focus: [200, 130, 1], fx: [{ k: "snow" }, { k: "sun", x: 335, y: 58, r: 28 }] },
    { say: "Parte de tu consumo hora a hora, no del total de la factura.", sign: "Consumo hora a hora", focus: [175, 110, 1.7], fx: [{ k: "meter", x: 175, y: 60, to: 24, unit: "h" }] },
    { say: "Ojo: un inversor encendido sin carga puede gastar entre medio y un kilovatio hora al día.", sign: "0,5–1 kWh al día", focus: [175, 130, 1.4], fx: [{ k: "badge", x: 175, y: 60, text: "0,5–1 kWh", at: "entre" }] },
    { say: "Y comprueba las sombras de invierno, no solo las de verano.", sign: "Sombras de invierno", focus: [320, 70, 1.9], fx: [{ k: "snow" }, { k: "sun", x: 335, y: 58, r: 28 }] },
  ]),
  es("conservas-es", "preservation", [
    { say: "¿Quieres conservar lo que cultivas? Empieza por congelar y secar.", sign: "Congela y seca primero", focus: [200, 130, 1], fx: [{ k: "sparkle", x: 200, y: 60 }, { k: "snow" }] },
    { say: "Escalda casi todas las verduras antes de congelarlas.", sign: "Escalda antes", focus: [130, 100, 1.9], fx: [{ k: "steam", x: 110, y: 66, at: "escalda" }] },
    { say: "Para fermentar verdura rallada, usa alrededor de un tres por ciento de sal.", sign: "3 % de sal", focus: [215, 95, 1.9], fx: [{ k: "bubbles", x: 168, y: 90, w: 64, h: 94 }, { k: "badge", x: 200, y: 40, text: "3 %", at: "tres" }] },
    { say: "Y para embotar verduras y legumbres: olla a presión y recetas probadas.", sign: "Olla a presión", focus: [290, 100, 1.9], fx: [{ k: "steam", x: 290, y: 74, at: "olla" }, { k: "lock", x: 290, y: 60, at: "presion" }] },
  ]),
  es("biomasa-es", "biomass", [
    { say: "Leña, pellet o astilla: ¿cuál te conviene?", sign: "¿Leña, pellet o astilla?", focus: [200, 130, 1], fx: [{ k: "sun", x: 320, y: 52, r: 22 }] },
    { say: "Antes de nada, aísla tu casa. Después, elige combustible.", sign: "Primero, aísla", focus: [200, 130, 1.2], fx: [{ k: "wind" }] },
    { say: "La leña es lo más independiente. El pellet, lo más cómodo.", sign: "Independencia o comodidad", focus: [190, 120, 1.5], fx: [{ k: "sparkle", x: 120, y: 150 }, { k: "sparkle", x: 330, y: 170 }] },
    { say: "Quema la leña con menos de un veinte por ciento de humedad.", sign: "Menos del 20 % de humedad", focus: [110, 110, 1.9], fx: [{ k: "badge", x: 120, y: 60, text: "< 20 %", at: "veinte" }] },
    { say: "Y pon un detector de monóxido de carbono junto a cada estufa.", sign: "Detector de CO", focus: [280, 140, 1.9], fx: [{ k: "alarm", x: 330, y: 90, at: "detector" }] },
  ]),
];

/** Voz elegida para los vídeos en inglés (ElevenLabs). */
const VOZ_EN = "WNPU2f2Gr5PpDLI9wPbq";
const CTA_EN = { say: "The full guide is free on Selfree. Link in bio.", sign: "Free guide on Selfree", sub: "Link in bio" };

/**
 * Versión inglesa: mismas escenas, encuadres y animaciones que la española.
 * lines = [lo que dice la voz, el cartel] por escena; cues = palabra española → palabra inglesa.
 */
const EN: Record<string, { lines: [string, string][]; cues: Record<string, string> }> = {
  empezar: {
    lines: [
      ["Want to be more self-sufficient? Start by cutting back, not by producing more.", "Cut back before you produce"],
      ["Watch your land for a full year before any big project.", "Watch for a full year"],
      ["Measure your real energy use before you buy any equipment.", "Measure before you buy"],
      ["And order matters: water and fences first; then the garden and the animals.", "Water first"],
    ],
    cues: { consumo: "energy", agua: "water" },
  },
  huerto: {
    lines: [
      ["How big should your garden be in the first year?", "How big a garden?"],
      ["Start with ten to twenty square meters. That's enough to put food on the table.", "10 to 20 m²"],
      ["Look for six to eight hours of direct sun, close to the house and to water.", "6–8 hours of sun"],
      ["Plant summer crops after the last frost in your area.", "After the last frost"],
      ["And drip irrigation on a timer, plus mulch: less work and less water.", "Drip and mulch"],
    ],
    cues: { diez: "ten", veinte: "twenty", suficiente: "enough", horas: "hours", helada: "frost", goteo: "drip", programador: "timer", acolchado: "mulch" },
  },
  invernadero: {
    lines: [
      ["In a greenhouse, the enemy isn't the cold: it's the heat.", "The enemy is heat"],
      ["At around forty degrees Celsius, tomatoes start dropping their flowers.", "40 °C: flowers drop"],
      ["So ventilation comes first: roof vents and automatic openers.", "Vent through the roof"],
      ["Buy it bigger than you think. Almost nobody wishes it were smaller.", "Bigger than you think"],
      ["And before a storm, close every door and window.", "Shut it before a storm"],
    ],
    cues: { hacia: "around", grande: "bigger", cierra: "close" },
  },
  gallinas: {
    lines: [
      ["How many hens do you need for eggs at home?", "How many hens?"],
      ["A common rule: two hens for every person who eats eggs.", "2 per person"],
      ["Start with three to six pullets that are about to lay. Never just one.", "3 to 6. Never just one"],
      ["And you don't need a rooster to get eggs.", "No rooster needed"],
      ["What matters is keeping them safe: strong mesh buried in the ground, and the coop shut every night.", "Shut every night"],
    ],
    cues: { necesitas: "need", dos: "two", persona: "person", tres: "three", seis: "six", nunca: "never", sola: "one", gallo: "rooster", huevos: "eggs", malla: "mesh", enterrada: "buried", cerrado: "shut", noche: "night" },
  },
  patos: {
    lines: [
      ["Ducks or chickens? Here's what people who keep both say.", "Ducks or chickens?"],
      ["Ducks handle cold and rain better. And they eat slugs.", "They handle cold and rain"],
      ["But they need water: each duck drinks about one liter a day.", "1 liter a day"],
      ["And never keep just one: start with at least three.", "At least 3"],
    ],
    cues: { gallinas: "chickens", tienen: "keep", frio: "cold", lluvia: "rain", comen: "eat", babosas: "slugs", agua: "water", bebe: "drinks", litro: "liter", solo: "one", con: "with", tres: "three" },
  },
  apicultura: {
    lines: [
      ["Want to start with bees? Start with two hives, not one.", "Two hives, not one"],
      ["That way you can compare them and spot early if one is struggling.", "So you can compare"],
      ["Buy a nucleus colony from a trusted local beekeeper.", "A local nucleus"],
      ["Count the varroa mites: looking isn't enough.", "Count the varroa"],
      ["And in the first year, don't expect honey.", "Year one: no honey"],
    ],
    cues: { dos: "two", compararlas: "compare", mal: "struggling", nucleo: "nucleus", zona: "local", cuenta: "count", mirar: "looking", basta: "enough", primer: "first", esperes: "expect", miel: "honey" },
  },
  lluvia: {
    lines: [
      ["How much rainwater can your roof collect?", "How much water?"],
      ["The math is simple: one millimeter of rain on one square meter is one liter.", "1 mm on 1 m² = 1 liter"],
      ["Size your tank for your longest drought, not for the whole year.", "Plan for the drought"],
      ["Keep it opaque and covered: light brings algae.", "Opaque and covered"],
      ["And remember: no roof gives drinkable water without treatment.", "Not drinkable untreated"],
    ],
    cues: { milimetro: "millimeter", metro: "meter", litro: "liter", sequia: "drought", opaco: "opaque", tapado: "covered", algas: "algae", potable: "drinkable" },
  },
  pozo: {
    lines: [
      ["If you drink well water, test it at least once a year.", "Test it every year"],
      ["Test for coliforms, E. coli and nitrates.", "Coliforms, E. coli, nitrates"],
      ["Keep the well away from septic tanks, manure and chicken coops.", "Away from septic and manure"],
      ["And if it needs treating, in this order: sediment, carbon and UV light.", "Sediment, carbon, UV"],
    ],
    cues: { ano: "year", lejos: "away", ultravioleta: "uv" },
  },
  solar: {
    lines: [
      ["Going off-grid? Size your panels for December, not for the year.", "Size for December"],
      ["Start from your hour-by-hour use, not your total bill.", "Hour-by-hour use"],
      ["Careful: an inverter left on with no load can burn half to one kilowatt-hour a day.", "0.5–1 kWh a day"],
      ["And check your winter shadows, not just the summer ones.", "Winter shadows"],
    ],
    cues: { entre: "half" },
  },
  conservas: {
    lines: [
      ["Want to preserve what you grow? Start with freezing and drying.", "Freeze and dry first"],
      ["Blanch most vegetables before freezing them.", "Blanch first"],
      ["To ferment shredded vegetables, use about three percent salt.", "3% salt"],
      ["And for canning vegetables and beans: a pressure canner and tested recipes.", "Pressure canner"],
    ],
    cues: { escalda: "blanch", tres: "three", olla: "pressure", presion: "canner" },
  },
  biomasa: {
    lines: [
      ["Firewood, pellets or wood chips: which one suits you?", "Wood, pellets or chips?"],
      ["First of all, insulate your home. Then choose your fuel.", "Insulate first"],
      ["Firewood is the most independent. Pellets, the most convenient.", "Independence or comfort"],
      ["Burn firewood at under twenty percent moisture.", "Under 20% moisture"],
      ["And put a carbon monoxide detector next to every stove.", "CO detector"],
    ],
    cues: { veinte: "twenty", detector: "detector" },
  },
};

const toEn = (es: VideoScript): VideoScript => {
  const key = es.id.replace(/-es$/, "");
  const en = EN[key];
  if (en.lines.length !== es.scenes.length) throw new Error(`${key}: faltan escenas en inglés`);
  return { ...es, id: `${key}-en`, lang: "en", voice: VOZ_EN, cta: CTA_EN, cues: en.cues, scenes: es.scenes.map((sc, i) => ({ ...sc, say: en.lines[i][0], sign: en.lines[i][1] })) };
};

/** Vídeo de presentación (para fijar en el perfil): resume qué ofrece Selfree. */
const F: [number, number, number] = [0, 0, 1];
const INTRO_ES: VideoScript = {
  id: "selfree-es", lang: "es", art: "intro", voice: VOZ_ES,
  scenes: [
    { panel: "logo", say: "¿Sientes que dependes demasiado del sistema?", sign: "¿Dependes del sistema?", focus: F },
    { panel: "mission", say: "Selfree te ayuda a producir tu propia energía, tu agua y tu comida, para vivir con más libertad.", sign: "Vive con más libertad", focus: F },
    { panel: "calc", say: "Calcula en un minuto cuántas placas, gallinas o depósito de agua necesitas, y qué sembrar y cuándo, con el clima y los precios de tu país.", sign: "Calculadoras prácticas", focus: F },
    { panel: "guides", say: "Aprende con guías prácticas para todas las áreas de la autosuficiencia.", sign: "Guías para cada área", focus: F },
    { panel: "products", say: "Encuentra los productos recomendados en la tienda de tu país.", sign: "Productos recomendados", focus: F },
    { panel: "companies", say: "Y contacta con empresas especializadas cerca de ti.", sign: "Empresas especializadas", focus: F },
    { panel: "countries", say: "Úsala desde muchos países, con sus precios y su tienda.", sign: "Desde muchos países", focus: F },
  ],
  cta: { say: "Empieza hoy, gratis, en Selfree. Enlace en el perfil.", sign: "Empieza gratis hoy", sub: "Enlace en el perfil" },
};
const INTRO_EN: VideoScript = {
  id: "selfree-en", lang: "en", art: "intro", voice: VOZ_EN, gain: 1.75,
  scenes: [
    { panel: "logo", say: "Feel like you depend too much on the system?", sign: "Too dependent on the system?", focus: F },
    { panel: "mission", say: "Selfree helps you produce your own energy, water and food, so you can live with more freedom.", sign: "Live with more freedom", focus: F },
    { panel: "calc", say: "Work out in a minute how many solar panels, hens or how big a water tank you need, and what to plant and when, with your climate and your country's prices.", sign: "Practical calculators", focus: F },
    { panel: "guides", say: "Learn with practical guides for every area of self-sufficiency.", sign: "Guides for every area", focus: F },
    { panel: "products", say: "Find recommended products in your country's store.", sign: "Recommended products", focus: F },
    { panel: "companies", say: "And reach specialist companies near you.", sign: "Specialist companies", focus: F },
    { panel: "countries", say: "Use it from many countries, with their own prices and store.", sign: "From many countries", focus: F },
  ],
  cta: { say: "Start free today on Selfree. Link in bio.", sign: "Start free today", sub: "Link in bio" },
  cues: { energia: "energy", agua: "water", comida: "food", libertad: "freedom", placas: "panels", gallinas: "hens", deposito: "tank", sembrar: "plant", precios: "prices", guias: "guides", areas: "area", productos: "products", pais: "country", empresas: "companies", paises: "countries" },
};

export const SCRIPTS: VideoScript[] = [...ES_SCRIPTS, ...ES_SCRIPTS.map(toEn), INTRO_ES, INTRO_EN];
