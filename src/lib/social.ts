import type { Locale } from "./i18n/config";

export type SocialNetwork = "instagram" | "tiktok" | "youtube";

/** Perfiles de Selfree en redes. Las páginas en español llevan a las cuentas en español; el resto, a las de inglés. */
const SOCIAL: Record<"es" | "en", Partial<Record<SocialNetwork, string>>> = {
  es: {
    instagram: "https://www.instagram.com/selfree.es/",
    tiktok: "https://www.tiktok.com/@selfree.esp",
    youtube: "https://www.youtube.com/@selfree_espa%C3%B1ol",
  },
  en: {
    instagram: "https://www.instagram.com/selfreelife/",
    tiktok: "https://www.tiktok.com/@selfreelife",
    youtube: "https://www.youtube.com/@Selfreelife",
  },
};

export const SOCIAL_NAMES: Record<SocialNetwork, string> = { instagram: "Instagram", tiktok: "TikTok", youtube: "YouTube" };

export function socialLinks(lang: Locale): { network: SocialNetwork; href: string }[] {
  const set = SOCIAL[lang === "es" ? "es" : "en"];
  return (["instagram", "tiktok", "youtube"] as const).flatMap((network) => (set[network] ? [{ network, href: set[network]! }] : []));
}
