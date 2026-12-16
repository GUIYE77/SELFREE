import { NextResponse, type NextRequest } from "next/server";
import { fetchFrost, type Frost } from "@/lib/tools/frost-fetch";
import { clientIp, rateLimit } from "@/lib/security";

export const dynamic = "force-dynamic";

/** Heladas y temperaturas de un punto (NASA POWER, 20 años diarios), redondeado a 0,1° y guardado en memoria. */
const cache = new Map<string, Frost>();

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lon = Number(req.nextUrl.searchParams.get("lon"));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 65 || Math.abs(lon) > 180) {
    return NextResponse.json({ error: "bad_location" }, { status: 400 });
  }
  const key = `${lat.toFixed(1)},${lon.toFixed(1)}`;
  const hit = cache.get(key);
  if (hit) return NextResponse.json(hit);
  if (!rateLimit(`frost:${await clientIp()}`, 6, 60_000)) return NextResponse.json({ error: "rate" }, { status: 429 });
  try {
    const f = await fetchFrost(Number(lat.toFixed(1)), Number(lon.toFixed(1)));
    if (cache.size > 2000) cache.clear();
    cache.set(key, f);
    return NextResponse.json(f);
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
