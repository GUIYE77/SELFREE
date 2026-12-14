import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { hashIp } from "@/lib/security";
import { isLocale } from "@/lib/i18n/config";
import { AMAZON_PICKS, AMAZON_SEARCHES, amazonUrl, marketFor, type Market } from "@/lib/amazon";

/**
 * Redirect to Amazon (Spain or US, depending on the visitor) and record the click.
 * Only accepts searches defined in src/lib/amazon.ts (?p=slug&i=index, &m=1 for recommended
 * models): it is not an open redirect.
 */
export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  const slug = sp.get("p") ?? "";
  const i = Number(sp.get("i") ?? 0);
  const langParam = sp.get("lang");
  const lang = isLocale(langParam) ? langParam : "en";
  const entry = (sp.get("m") === "1" ? AMAZON_PICKS : AMAZON_SEARCHES)[slug]?.[i];
  if (!entry) return NextResponse.redirect(new URL("/", req.url));

  // Store for this visitor; if that store doesn't carry the item, the one that does.
  const preferred = marketFor(req.headers, lang);
  const market = (entry.q[preferred] ? preferred : (Object.keys(entry.q)[0] as Market));
  const url = amazonUrl(market, entry.q[market]!);

  const product = db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, slug)).get();
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  db.insert(schema.clicks)
    .values({
      productId: product?.id ?? null,
      target: url.replace(/([?&]tag=)[^&]+/, "$1…"),
      lang,
      country: market,
      page: req.headers.get("referer")?.slice(0, 300),
      visitorHash: hashIp(ip + new Date().toDateString()),
    })
    .run();
  return NextResponse.redirect(url, { status: 302, headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
