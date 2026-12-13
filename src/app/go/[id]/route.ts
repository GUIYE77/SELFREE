import { NextResponse, type NextRequest } from "next/server";
import { eq } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { hashIp } from "@/lib/security";
import { buildAffiliateUrl } from "@/lib/affiliates";

/** Redirección de afiliado con registro de clic (sin cookies, IP anonimizada). */
export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = db.select().from(schema.products).where(eq(schema.products.id, Number(id))).get();
  if (!product?.affiliateUrl || !product.active) return NextResponse.redirect(new URL("/", req.url));
  const lang = req.nextUrl.searchParams.get("lang");
  const country = req.headers.get("x-vercel-ip-country") ?? req.headers.get("cf-ipcountry") ?? null;
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  const click = db
    .insert(schema.clicks)
    .values({ productId: product.id, target: product.affiliateUrl, lang, country, page: req.headers.get("referer")?.slice(0, 300), visitorHash: hashIp(ip + new Date().toDateString()) })
    .returning({ id: schema.clicks.id })
    .get();
  const url = buildAffiliateUrl(product, { clickId: click.id, country });
  return NextResponse.redirect(url, { status: 302, headers: { "X-Robots-Tag": "noindex", "Cache-Control": "no-store" } });
}
