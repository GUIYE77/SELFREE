import { NextResponse } from "next/server";
import { sqlite } from "@/lib/db";
export const dynamic = "force-dynamic";
export function GET() {
  sqlite.prepare("select 1").get();
  return NextResponse.json({ ok: true, time: new Date().toISOString() });
}
