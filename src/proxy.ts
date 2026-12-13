import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LOCALE, internalFor, isLocale, type Locale } from "@/lib/i18n/config";
import { verifySessionToken, SESSION_COOKIE } from "@/lib/auth/token";

function preferredLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get("selfora_lang")?.value;
  if (isLocale(cookie)) return cookie;
  const header = req.headers.get("accept-language") ?? "";
  for (const part of header.split(",")) {
    const code = part.split(";")[0].trim().slice(0, 2).toLowerCase();
    if (isLocale(code)) return code;
  }
  return DEFAULT_LOCALE;
}

export async function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl;

  // Panel de administración: exige sesión válida (los permisos finos se comprueban en servidor).
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login") return NextResponse.next();
    const token = req.cookies.get(SESSION_COOKIE)?.value;
    const session = token ? await verifySessionToken(token) : null;
    if (!session) {
      const url = req.nextUrl.clone();
      url.pathname = "/admin/login";
      url.search = `?next=${encodeURIComponent(pathname)}`;
      return NextResponse.redirect(url);
    }
    return NextResponse.next();
  }

  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0];

  if (!isLocale(first)) {
    const url = req.nextUrl.clone();
    url.pathname = `/${preferredLocale(req)}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }

  if (parts.length >= 2) {
    const match = internalFor(first, parts[1]);
    if (match) {
      if (match.canonicalSeg !== parts[1]) {
        const url = req.nextUrl.clone();
        url.pathname = `/${first}/${match.canonicalSeg}${parts.length > 2 ? "/" + parts.slice(2).join("/") : ""}`;
        return NextResponse.redirect(url, 308);
      }
      if (match.internal !== parts[1]) {
        const url = req.nextUrl.clone();
        url.pathname = `/${first}/${match.internal}${parts.length > 2 ? "/" + parts.slice(2).join("/") : ""}`;
        url.search = search;
        return NextResponse.rewrite(url);
      }
    }
  }
  const res = NextResponse.next();
  res.cookies.set("selfora_lang", first, { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" });
  return res;
}

export const config = {
  matcher: ["/((?!api|go|_next|brand|images|illustrations|favicon|icon|apple-icon|robots.txt|sitemap.xml|.*\\..*).*)"],
};
