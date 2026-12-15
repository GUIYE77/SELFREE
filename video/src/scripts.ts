/**
 * Guiones de los vídeos cortos (Shorts, Reels, TikTok). Cada dato sale de la guía
 * correspondiente de Selfree: no añadas cifras que no estén en ella.
 * focus = [x, y, zoom] sobre la ilustración de 400×260.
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

const GEORGE = "JBFqnCBsd6RMkjVDRZzb";
export const VOZ_1 = "KLv9Wqs8HolAO49FpRg4";
export const VOZ_2 = "zwSWYVxFlUKxjj6xOUAx";

export const SCRIPTS: VideoScript[] = [
  {
    id: "gallinas-es",
    lang: "es",
    art: "chicken_coop",
    voice: GEORGE,
    scenes: [
      { say: "¿Cuántas gallinas necesitas para tener huevos en casa?", sign: "¿Cuántas gallinas necesitas?", focus: [200, 130, 1] },
      { say: "Una regla muy usada: dos gallinas por cada persona que come huevos.", sign: "2 por cada persona", focus: [300, 165, 2.1] },
      { say: "Empieza con tres a seis pollitas a punto de poner. Nunca una sola.", sign: "De 3 a 6. Nunca una sola", focus: [250, 150, 1.5] },
      { say: "Y no hace falta gallo para tener huevos.", sign: "Sin gallo", focus: [315, 185, 1.9] },
      { say: "Lo importante es protegerlas: malla fuerte enterrada y el gallinero cerrado cada noche.", sign: "Cerrado cada noche", focus: [160, 140, 1.6] },
    ],
    cta: { say: "Tienes la guía completa, gratis, en Selfree. Enlace en el perfil.", sign: "Guía gratis en Selfree", sub: "Enlace en el perfil" },
  },
];

// Pruebas de voz: el mismo guion de gallinas con cada voz candidata.
const base = SCRIPTS[0];
SCRIPTS.push({ ...base, id: "gallinas-es-voz1", voice: VOZ_1 }, { ...base, id: "gallinas-es-voz2", voice: VOZ_2 });
