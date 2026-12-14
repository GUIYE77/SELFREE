import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { hashIp } from "@/lib/security";
import { amazonEsPicksFor, amazonEsSearchesFor, amazonEsUrl } from "@/lib/amazon-es";

/**
 * Redirección a una búsqueda de Amazon España con registro del clic.
 * Solo acepta búsquedas definidas en src/lib/amazon-es.ts (?p=slug&i=índice, y &m=1 para modelos recomendados): no es una redirección abierta.
 */
export async function GET(req: NextRequest) {
  const slug = req.nextUrl.searchParams.get("p") ?? "";
  const i = Number(req.nextUrl.searchParams.get("i") ?? 0);
  const search = (req.nextUrl.searchParams.get("m") === "1" ? amazonEsPicksFor(slug) : amazonEsSearchesFor(slug))[i];
  if (!search) return NextResponse.redirect(new URL("/", req.url));
  const product = db.select({ id: schema.products.id }).from(schema.products).where(eq(schema.products.slug, slug)).get();
  const url = amazonEsUrl(search.q);
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  db.insert(schema.clicks)
    .values({
      productId: product?.id ?? null,
      target: url.replace(/([?&]tag=)[^&]+/, "$1…"),
      lang: req.nextUrl.searchParams.get("lang"),
      country: req.headers.get("cf-ipcountry") ?? null,
      page: req.headers.get("referer")?.slice(0, 300),
      visitorHash: hashIp(ip + new Date().toDateString()),
    })
    .run();
  return NextResponse.redirect(url, { status: 302, headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
