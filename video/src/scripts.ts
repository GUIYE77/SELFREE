/**
 * Guiones de los vídeos cortos (Shorts, Reels, TikTok). Cada dato sale de la guía
 * correspondiente de Selfree: no añadas cifras que no estén en ella.
 * focus = [x, y, zoom] sobre la ilustración (400×260; la de inicio, "hero", mide 800×600).
 */
export type Scene = { say: string; sign: string; focus: [number, number, number] };
export type VideoScript = {
  id: string;
  lang: "es" | "en";
  art: string;
  voice: string;
  scenes: Scene[];
  cta: { say: string; sign: string; sub: string };
};

/** Voz elegida para los vídeos en español (ElevenLabs). */
const VOZ_ES = "zwSWYVxFlUKxjj6xOUAx";

const CTA_ES = { say: "Tienes la guía completa, gratis, en Selfree. Enlace en el perfil.", sign: "Guía gratis en Selfree", sub: "Enlace en el perfil" };
const es = (id: string, art: string, scenes: Scene[]): VideoScript => ({ id, lang: "es", art, voice: VOZ_ES, scenes, cta: CTA_ES });

export const SCRIPTS: VideoScript[] = [
  es("empezar-es", "hero", [
    { say: "¿Quieres ser más autosuficiente? Empieza por reducir, no por producir.", sign: "Reduce antes de producir", focus: [400, 300, 1] },
    { say: "Observa tu terreno un año entero antes de los grandes proyectos.", sign: "Observa un año entero", focus: [260, 450, 1.5] },
    { say: "Mide tu consumo real antes de comprar ningún equipo.", sign: "Mide antes de comprar", focus: [420, 330, 1.7] },
    { say: "Y el orden importa: primero el agua y las vallas; después, el huerto y los animales.", sign: "Primero, el agua", focus: [610, 340, 1.8] },
  ]),
  es("huerto-es", "seeds", [
    { say: "¿Cuánto huerto necesitas el primer año?", sign: "¿Cuánto huerto?", focus: [200, 130, 1] },
    { say: "Empieza con diez a veinte metros cuadrados. Ya es suficiente para tener comida en la mesa.", sign: "De 10 a 20 m²", focus: [120, 180, 1.7] },
    { say: "Busca de seis a ocho horas de sol directo, cerca de casa y del agua.", sign: "6–8 horas de sol", focus: [330, 70, 1.9] },
    { say: "Siembra lo de verano después de la última helada de tu zona.", sign: "Después de la helada", focus: [200, 110, 1.6] },
    { say: "Y riego por goteo con programador, más acolchado: menos trabajo y menos agua.", sign: "Goteo y acolchado", focus: [300, 190, 1.8] },
  ]),
  es("invernadero-es", "greenhouse", [
    { say: "En un invernadero, el enemigo no es el frío: es el calor.", sign: "El enemigo es el calor", focus: [200, 130, 1] },
    { say: "Hacia los cuarenta grados, el tomate empieza a tirar la flor.", sign: "40 °C: adiós a la flor", focus: [110, 160, 2] },
    { say: "Por eso, primero ventilación: ventanas en el techo y aperturas automáticas.", sign: "Ventila por el techo", focus: [200, 90, 1.7] },
    { say: "Cómpralo más grande de lo que crees. Casi nadie lo quiere más pequeño.", sign: "Más grande de lo que crees", focus: [200, 130, 1.15] },
    { say: "Y antes de una tormenta, cierra todas las puertas y ventanas.", sign: "Ciérralo ante la tormenta", focus: [200, 150, 2] },
  ]),
  {
    id: "gallinas-es",
    lang: "es",
    art: "chicken_coop",
    voice: VOZ_ES,
    scenes: [
      { say: "¿Cuántas gallinas necesitas para tener huevos en casa?", sign: "¿Cuántas gallinas necesitas?", focus: [200, 130, 1] },
      { say: "Una regla muy usada: dos gallinas por cada persona que come huevos.", sign: "2 por cada persona", focus: [300, 165, 2.1] },
      { say: "Empieza con tres a seis pollitas a punto de poner. Nunca una sola.", sign: "De 3 a 6. Nunca una sola", focus: [250, 150, 1.5] },
      { say: "Y no hace falta gallo para tener huevos.", sign: "Sin gallo", focus: [315, 185, 1.9] },
      { say: "Lo importante es protegerlas: malla fuerte enterrada y el gallinero cerrado cada noche.", sign: "Cerrado cada noche", focus: [160, 140, 1.6] },
    ],
    cta: { say: "Tienes la guía completa, gratis, en Selfree. Enlace en el perfil.", sign: "Guía gratis en Selfree", sub: "Enlace en el perfil" },
  },
  es("patos-es", "duck", [
    { say: "¿Patos o gallinas? Esto cuentan quienes tienen los dos.", sign: "¿Patos o gallinas?", focus: [200, 130, 1] },
    { say: "Los patos llevan mejor el frío y la lluvia. Y se comen las babosas.", sign: "Aguantan frío y lluvia", focus: [140, 150, 1.9] },
    { say: "Pero necesitan agua: cada pato bebe alrededor de un litro al día.", sign: "1 litro al día", focus: [260, 170, 1.8] },
    { say: "Y nunca tengas uno solo: empieza con al menos tres.", sign: "Al menos 3", focus: [190, 150, 1.4] },
  ]),
  es("apicultura-es", "beehive", [
    { say: "¿Quieres empezar con abejas? Empieza con dos colmenas, no con una.", sign: "Dos colmenas, no una", focus: [200, 130, 1] },
    { say: "Así puedes compararlas y ver a tiempo si una va mal.", sign: "Para compararlas", focus: [140, 120, 1.7] },
    { say: "Compra un núcleo a un apicultor de confianza de tu zona.", sign: "Un núcleo de tu zona", focus: [140, 130, 2.1] },
    { say: "Cuenta la varroa: mirar no basta.", sign: "Cuenta la varroa", focus: [240, 105, 2.2] },
    { say: "Y el primer año, no esperes miel.", sign: "Año uno: sin miel", focus: [150, 120, 1.4] },
  ]),
  es("lluvia-es", "rain_kit", [
    { say: "¿Cuánta agua de lluvia puede recoger tu tejado?", sign: "¿Cuánta agua recoges?", focus: [200, 130, 1] },
    { say: "La cuenta es sencilla: un milímetro de lluvia sobre un metro cuadrado es un litro.", sign: "1 mm en 1 m² = 1 litro", focus: [190, 110, 1.6] },
    { say: "Dimensiona el depósito para tu sequía más larga, no para el año.", sign: "Piensa en la sequía", focus: [325, 175, 2] },
    { say: "Que sea opaco y tapado: la luz trae algas.", sign: "Opaco y tapado", focus: [330, 180, 2.5] },
    { say: "Y recuerda: ningún tejado da agua potable sin tratamiento.", sign: "No es potable sin tratar", focus: [200, 130, 1.1] },
  ]),
  es("pozo-es", "water_filter", [
    { say: "Si bebes agua de pozo, analízala al menos una vez al año.", sign: "Analízala cada año", focus: [200, 130, 1] },
    { say: "Analiza coliformes, E. coli y nitratos.", sign: "Coliformes, E. coli y nitratos", focus: [140, 110, 1.8] },
    { say: "Mantén el pozo lejos de fosas sépticas, estiércol y gallineros.", sign: "Lejos de fosas y estiércol", focus: [70, 140, 1.8] },
    { say: "Y si hay que tratarla, en este orden: sedimentos, carbón y luz ultravioleta.", sign: "Sedimentos, carbón, UV", focus: [150, 140, 1.5] },
  ]),
  es("solar-es", "solar_panel", [
    { say: "¿Vas a vivir sin red eléctrica? Dimensiona tus placas para diciembre, no para el año.", sign: "Para diciembre", focus: [200, 130, 1] },
    { say: "Parte de tu consumo hora a hora, no del total de la factura.", sign: "Consumo hora a hora", focus: [175, 110, 1.7] },
    { say: "Ojo: un inversor encendido sin carga puede gastar entre medio y un kilovatio hora al día.", sign: "0,5–1 kWh al día", focus: [175, 130, 1.4] },
    { say: "Y comprueba las sombras de invierno, no solo las de verano.", sign: "Sombras de invierno", focus: [320, 70, 1.9] },
  ]),
  es("conservas-es", "preservation", [
    { say: "¿Quieres conservar lo que cultivas? Empieza por congelar y secar.", sign: "Congela y seca primero", focus: [200, 130, 1] },
    { say: "Escalda casi todas las verduras antes de congelarlas.", sign: "Escalda antes", focus: [130, 100, 1.9] },
    { say: "Para fermentar verdura rallada, usa alrededor de un tres por ciento de sal.", sign: "3 % de sal", focus: [215, 95, 1.9] },
    { say: "Y para embotar verduras y legumbres: olla a presión y recetas probadas.", sign: "Olla a presión", focus: [290, 100, 1.9] },
  ]),
  es("biomasa-es", "biomass", [
    { say: "Leña, pellet o astilla: ¿cuál te conviene?", sign: "¿Leña, pellet o astilla?", focus: [200, 130, 1] },
    { say: "Antes de nada, aísla tu casa. Después, elige combustible.", sign: "Primero, aísla", focus: [200, 130, 1.2] },
    { say: "La leña es lo más independiente. El pellet, lo más cómodo.", sign: "Independencia o comodidad", focus: [190, 120, 1.5] },
    { say: "Quema la leña con menos de un veinte por ciento de humedad.", sign: "Menos del 20 % de humedad", focus: [110, 110, 1.9] },
    { say: "Y pon un detector de monóxido de carbono junto a cada estufa.", sign: "Detector de CO", focus: [280, 140, 1.9] },
  ]),
];

