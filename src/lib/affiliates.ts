import type { Product } from "./data";

/**
 * Construye la URL final de afiliado.
 * - Amazon: añade la etiqueta de Associates según el mercado (env AMAZON_ASSOCIATE_TAG_XX).
 * - Otras redes: añade el identificador de clic (subid) para conciliar conversiones vía /api/affiliate/postback.
 */
const AMAZON_TAGS: Record<string, string | undefined> = {
  "amazon.es": process.env.AMAZON_ASSOCIATE_TAG_ES,
  "amazon.com": process.env.AMAZON_ASSOCIATE_TAG_US,
  "amazon.ca": process.env.AMAZON_ASSOCIATE_TAG_CA,
  "amazon.co.uk": process.env.AMAZON_ASSOCIATE_TAG_UK,
  "amazon.com.au": process.env.AMAZON_ASSOCIATE_TAG_AU,
  "amazon.ie": process.env.AMAZON_ASSOCIATE_TAG_IE,
  "amazon.de": process.env.AMAZON_ASSOCIATE_TAG_DE,
  "amazon.fr": process.env.AMAZON_ASSOCIATE_TAG_FR,
};

export function buildAffiliateUrl(p: Pick<Product, "affiliateUrl" | "affiliateNetwork">, ctx: { clickId: number; country?: string | null }) {
  const url = new URL(p.affiliateUrl!);
  const host = url.hostname.replace(/^www\./, "");
  if (p.affiliateNetwork === "amazon" || host.startsWith("amazon.")) {
    const tag = AMAZON_TAGS[host];
    if (tag && !url.searchParams.has("tag")) url.searchParams.set("tag", tag);
  } else if (!url.searchParams.has("subid")) {
    url.searchParams.set("subid", `sf${ctx.clickId}`);
  }
  return url.toString();
}
