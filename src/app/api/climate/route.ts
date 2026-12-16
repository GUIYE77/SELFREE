import { NextResponse, type NextRequest } from "next/server";
import { fetchClimate, type Climate } from "@/lib/tools/climate-fetch";
import { clientIp, rateLimit } from "@/lib/security";

export const dynamic = "force-dynamic";

/** Clima de un punto (PVGIS + NASA POWER), redondeado a 0,1° (~10 km) y guardado en memoria. */
const cache = new Map<string, Climate>();

export async function GET(req: NextRequest) {
  const lat = Number(req.nextUrl.searchParams.get("lat"));
  const lon = Number(req.nextUrl.searchParams.get("lon"));
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 65 || Math.abs(lon) > 180) {
    return NextResponse.json({ error: "bad_location" }, { status: 400 });
  }
  const key = `${lat.toFixed(1)},${lon.toFixed(1)}`;
  const hit = cache.get(key);
  if (hit) return NextResponse.json(hit);
  if (!rateLimit(`climate:${await clientIp()}`, 10, 60_000)) return NextResponse.json({ error: "rate" }, { status: 429 });
  try {
    const c = await fetchClimate(Number(lat.toFixed(1)), Number(lon.toFixed(1)));
    if (cache.size > 2000) cache.clear();
    cache.set(key, c);
    return NextResponse.json(c);
  } catch {
    return NextResponse.json({ error: "upstream" }, { status: 502 });
  }
}
