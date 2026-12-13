import "server-only";
import { getSetting } from "./data";

/** Fotografías configurables desde el panel (Ajustes → Imágenes). Vacío = ilustración de marca. */
export type MediaConfig = Partial<Record<"hero" | "energy" | "water" | "food" | "housing", { url: string; alt?: string; credit?: string }>>;
export const getMedia = () => getSetting<MediaConfig>("media") ?? {};
