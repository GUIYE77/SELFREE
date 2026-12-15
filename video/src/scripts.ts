/**
 * Guiones de los vídeos cortos (Shorts, Reels, TikTok). Cada dato sale de la guía
 * correspondiente de Selfree: no añadas cifras que no estén en ella.
 * focus = [x, y, zoom] sobre la ilustración (400×260; la de inicio, "hero", mide 800×600).
 */
import type { Fx } from "./fx";

export type Scene = { say: string; sign: string; focus: [number, number, number]; fx?: Fx[] };
export type VideoScript = {
  id: string;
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
const es = (id: string, art: string, scenes: Scene[], ambient: Fx[] = []): VideoScript => ({ id, lang: "es", art, voice: VOZ_ES, scenes, ambient, cta: CTA_ES });

export const SCRIPTS: VideoScript[] = [
  es("empezar-es", "hero", [
    { say: "¿Quieres ser más autosuficiente? Empieza por reducir, no por producir.", sign: "Reduce antes de producir", focus: [400, 300, 1], fx: [{ k: "sun", x: 600, y: 150, r: 70 }, { k: "sparkle", x: 465, y: 300 }] },
    { say: "Observa tu terreno un año entero antes de los grandes proyectos.", sign: "Observa un año entero", focus: [260, 460, 1.5], fx: [{ k: "sprout", xs: [140, 220, 300, 380], y: 500 }] },
    { say: "Mide tu consumo real antes de comprar ningún equipo.", sign: "Mide antes de comprar", focus: [465, 370, 1.6], fx: [{ k: "badge", x: 465, y: 280, text: "kWh" }, { k: "sparkle", x: 465, y: 360 }] },
    { say: "Y el orden importa: primero el agua y las vallas; después, el huerto y los animales.", sign: "Primero, el agua", focus: [650, 375, 1.8], fx: [{ k: "drop", x: 650, y0: 200, y1: 350 }, { k: "fill", x: 619, y: 333, w: 62, h: 83 }] },
  ]),
  es("huerto-es", "seeds", [
    { say: "¿Cuánto huerto necesitas el primer año?", sign: "¿Cuánto huerto?", focus: [200, 130, 1], fx: [{ k: "sparkle", x: 262, y: 110 }] },
    { say: "Empieza con diez a veinte metros cuadrados. Ya es suficiente para tener comida en la mesa.", sign: "De 10 a 20 m²", focus: [200, 175, 1.4], fx: [{ k: "sprout", xs: [85, 159, 233, 307], y: 200 }] },
    { say: "Busca de seis a ocho horas de sol directo, cerca de casa y del agua.", sign: "6–8 horas de sol", focus: [330, 70, 1.9], fx: [{ k: "sun", x: 336, y: 54, r: 24 }, { k: "badge", x: 300, y: 110, text: "6–8 h" }] },
    { say: "Siembra lo de verano después de la última helada de tu zona.", sign: "Después de la helada", focus: [200, 110, 1.6], fx: [{ k: "snow" }, { k: "check", x: 340, y: 150 }] },
    { say: "Y riego por goteo con programador, más acolchado: menos trabajo y menos agua.", sign: "Goteo y acolchado", focus: [300, 190, 1.8], fx: [{ k: "drip", xs: [48, 122, 196, 270, 344], y0: 140, y1: 196 }] },
  ]),
  es("invernadero-es", "greenhouse", [
    { say: "En un invernadero, el enemigo no es el frío: es el calor.", sign: "El enemigo es el calor", focus: [200, 130, 1], fx: [{ k: "sun", x: 64, y: 54, r: 22 }, { k: "heat" }] },
    { say: "Hacia los cuarenta grados, el tomate empieza a tirar la flor.", sign: "40 °C: adiós a la flor", focus: [150, 170, 1.7], fx: [{ k: "thermo", x: 205, y: 120 }, { k: "heat" }] },
    { say: "Por eso, primero ventilación: ventanas en el techo y aperturas automáticas.", sign: "Ventila por el techo", focus: [200, 90, 1.7], fx: [{ k: "wind" }] },
    { say: "Cómpralo más grande de lo que crees. Casi nadie lo quiere más pequeño.", sign: "Más grande de lo que crees", focus: [200, 130, 1.15], fx: [{ k: "sparkle", x: 200, y: 100 }, { k: "badge", x: 200, y: 50, text: "+ grande" }] },
    { say: "Y antes de una tormenta, cierra todas las puertas y ventanas.", sign: "Ciérralo ante la tormenta", focus: [200, 150, 2], fx: [{ k: "rain" }, { k: "wind" }, { k: "lock", x: 200, y: 170 }] },
  ]),
  es("gallinas-es", "chicken_coop", [
    { say: "¿Cuántas gallinas necesitas para tener huevos en casa?", sign: "¿Cuántas gallinas necesitas?", focus: [200, 130, 1], fx: [{ k: "sparkle", x: 300, y: 150 }] },
    { say: "Una regla muy usada: dos gallinas por cada persona que come huevos.", sign: "2 por cada persona", focus: [300, 165, 2.1], fx: [{ k: "badge", x: 300, y: 110, text: "×2" }] },
    { say: "Empieza con tres a seis pollitas a punto de poner. Nunca una sola.", sign: "De 3 a 6. Nunca una sola", focus: [250, 150, 1.5], fx: [{ k: "badge", x: 300, y: 110, text: "3–6" }] },
    { say: "Y no hace falta gallo para tener huevos.", sign: "Sin gallo", focus: [315, 185, 1.9], fx: [{ k: "egg", x: 300, y: 205 }, { k: "check", x: 330, y: 130 }] },
    { say: "Lo importante es protegerlas: malla fuerte enterrada y el gallinero cerrado cada noche.", sign: "Cerrado cada noche", focus: [160, 140, 1.6], fx: [{ k: "night", x: 330, y: 45 }, { k: "lock", x: 160, y: 158 }] },
  ]),

  es("patos-es", "duck", [
    { say: "¿Patos o gallinas? Esto cuentan quienes tienen los dos.", sign: "¿Patos o gallinas?", focus: [200, 130, 1], fx: [{ k: "sun", x: 68, y: 56, r: 24 }] },
    { say: "Los patos llevan mejor el frío y la lluvia. Y se comen las babosas.", sign: "Aguantan frío y lluvia", focus: [140, 150, 1.9], fx: [{ k: "rain" }] },
    { say: "Pero necesitan agua: cada pato bebe alrededor de un litro al día.", sign: "1 litro al día", focus: [260, 170, 1.8], fx: [{ k: "drop", x: 250, y0: 80, y1: 212 }, { k: "badge", x: 250, y: 70, text: "1 L" }] },
    { say: "Y nunca tengas uno solo: empieza con al menos tres.", sign: "Al menos 3", focus: [190, 150, 1.4], fx: [{ k: "badge", x: 180, y: 100, text: "3+" }] },
  ], [{ k: "ripples", x: 250, y: 214 }]),
  es("apicultura-es", "beehive", [
    { say: "¿Quieres empezar con abejas? Empieza con dos colmenas, no con una.", sign: "Dos colmenas, no una", focus: [200, 130, 1], fx: [{ k: "sun", x: 330, y: 58, r: 26 }, { k: "badge", x: 187, y: 52, text: "×2" }] },
    { say: "Así puedes compararlas y ver a tiempo si una va mal.", sign: "Para compararlas", focus: [140, 120, 1.7], fx: [{ k: "check", x: 290, y: 100 }] },
    { say: "Compra un núcleo a un apicultor de confianza de tu zona.", sign: "Un núcleo de tu zona", focus: [140, 130, 2.1], fx: [{ k: "sparkle", x: 187, y: 130 }] },
    { say: "Cuenta la varroa: mirar no basta.", sign: "Cuenta la varroa", focus: [240, 105, 2.2], fx: [{ k: "scan", x: 187, y: 135, dx: 50 }] },
    { say: "Y el primer año, no esperes miel.", sign: "Año uno: sin miel", focus: [150, 120, 1.4], fx: [{ k: "cross", x: 187, y: 116 }] },
  ], [{ k: "bees", x: 190, y: 125, r: 110 }]),
  es("lluvia-es", "rain_kit", [
    { say: "¿Cuánta agua de lluvia puede recoger tu tejado?", sign: "¿Cuánta agua recoges?", focus: [200, 130, 1], fx: [] },
    { say: "La cuenta es sencilla: un milímetro de lluvia sobre un metro cuadrado es un litro.", sign: "1 mm en 1 m² = 1 litro", focus: [190, 110, 1.6], fx: [{ k: "badge", x: 200, y: 96, text: "1 mm = 1 L" }] },
    { say: "Dimensiona el depósito para tu sequía más larga, no para el año.", sign: "Piensa en la sequía", focus: [325, 175, 2], fx: [{ k: "fill", x: 306, y: 168, w: 46, h: 52 }] },
    { say: "Que sea opaco y tapado: la luz trae algas.", sign: "Opaco y tapado", focus: [330, 180, 2.5], fx: [{ k: "lock", x: 329, y: 140 }] },
    { say: "Y recuerda: ningún tejado da agua potable sin tratamiento.", sign: "No es potable sin tratar", focus: [200, 130, 1.1], fx: [{ k: "cross", x: 150, y: 175 }] },
  ], [{ k: "rain" }]),
  es("pozo-es", "water_filter", [
    { say: "Si bebes agua de pozo, analízala al menos una vez al año.", sign: "Analízala cada año", focus: [200, 130, 1], fx: [{ k: "bubbles", x: 152, y: 152, w: 96, h: 44 }, { k: "check", x: 72, y: 100 }] },
    { say: "Analiza coliformes, E. coli y nitratos.", sign: "Coliformes, E. coli y nitratos", focus: [140, 110, 1.8], fx: [{ k: "scan", x: 200, y: 80, dx: 40 }] },
    { say: "Mantén el pozo lejos de fosas sépticas, estiércol y gallineros.", sign: "Lejos de fosas y estiércol", focus: [70, 140, 1.8], fx: [{ k: "badge", x: 120, y: 90, text: "↔ lejos" }] },
    { say: "Y si hay que tratarla, en este orden: sedimentos, carbón y luz ultravioleta.", sign: "Sedimentos, carbón, UV", focus: [150, 140, 1.5], fx: [{ k: "drip", xs: [286], y0: 192, y1: 204 }, { k: "sparkle", x: 200, y: 80 }] },
  ]),
  es("solar-es", "solar_panel", [
    { say: "¿Vas a vivir sin red eléctrica? Dimensiona tus placas para diciembre, no para el año.", sign: "Para diciembre", focus: [200, 130, 1], fx: [{ k: "snow" }, { k: "sun", x: 335, y: 58, r: 28 }] },
    { say: "Parte de tu consumo hora a hora, no del total de la factura.", sign: "Consumo hora a hora", focus: [175, 110, 1.7], fx: [{ k: "meter", x: 175, y: 60, to: 24, unit: "h" }] },
    { say: "Ojo: un inversor encendido sin carga puede gastar entre medio y un kilovatio hora al día.", sign: "0,5–1 kWh al día", focus: [175, 130, 1.4], fx: [{ k: "badge", x: 175, y: 60, text: "0,5–1 kWh" }] },
    { say: "Y comprueba las sombras de invierno, no solo las de verano.", sign: "Sombras de invierno", focus: [320, 70, 1.9], fx: [{ k: "snow" }, { k: "sun", x: 335, y: 58, r: 28 }] },
  ]),
  es("conservas-es", "preservation", [
    { say: "¿Quieres conservar lo que cultivas? Empieza por congelar y secar.", sign: "Congela y seca primero", focus: [200, 130, 1], fx: [{ k: "sparkle", x: 200, y: 60 }, { k: "snow" }] },
    { say: "Escalda casi todas las verduras antes de congelarlas.", sign: "Escalda antes", focus: [130, 100, 1.9], fx: [{ k: "steam", x: 110, y: 66 }] },
    { say: "Para fermentar verdura rallada, usa alrededor de un tres por ciento de sal.", sign: "3 % de sal", focus: [215, 95, 1.9], fx: [{ k: "bubbles", x: 168, y: 90, w: 64, h: 94 }, { k: "badge", x: 200, y: 40, text: "3 %" }] },
    { say: "Y para embotar verduras y legumbres: olla a presión y recetas probadas.", sign: "Olla a presión", focus: [290, 100, 1.9], fx: [{ k: "steam", x: 290, y: 74 }, { k: "lock", x: 290, y: 60 }] },
  ]),
  es("biomasa-es", "biomass", [
    { say: "Leña, pellet o astilla: ¿cuál te conviene?", sign: "¿Leña, pellet o astilla?", focus: [200, 130, 1], fx: [{ k: "sun", x: 320, y: 52, r: 22 }] },
    { say: "Antes de nada, aísla tu casa. Después, elige combustible.", sign: "Primero, aísla", focus: [200, 130, 1.2], fx: [{ k: "wind" }] },
    { say: "La leña es lo más independiente. El pellet, lo más cómodo.", sign: "Independencia o comodidad", focus: [190, 120, 1.5], fx: [{ k: "sparkle", x: 120, y: 150 }, { k: "sparkle", x: 330, y: 170 }] },
    { say: "Quema la leña con menos de un veinte por ciento de humedad.", sign: "Menos del 20 % de humedad", focus: [110, 110, 1.9], fx: [{ k: "badge", x: 120, y: 60, text: "< 20 %" }] },
    { say: "Y pon un detector de monóxido de carbono junto a cada estufa.", sign: "Detector de CO", focus: [280, 140, 1.9], fx: [{ k: "alarm", x: 330, y: 90 }] },
  ]),
];

