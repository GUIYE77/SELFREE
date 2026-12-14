"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Sends one page view per route (own analytics without cookies, see /api/track). */
export default function PageviewTracker() {
  const pathname = usePathname();
  const last = useRef<string | null>(null);
  useEffect(() => {
    if (!pathname || last.current === pathname) return;
    const referrer = last.current === null ? document.referrer : "";
    last.current = pathname;
    const body = JSON.stringify({ path: pathname, referrer });
    if (navigator.sendBeacon) navigator.sendBeacon("/api/track", new Blob([body], { type: "application/json" }));
    else fetch("/api/track", { method: "POST", body, keepalive: true }).catch(() => {});
  }, [pathname]);
  return null;
}
