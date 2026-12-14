"use client";
import { usePathname } from "next/navigation";

/** Muestra su contenido solo en la ruta indicada (p. ej. /es/calculadora). */
export default function OnlyOnPath({ href, children }: { href: string; children: React.ReactNode }) {
  const p = usePathname()?.replace(/\/$/, "");
  return p === href.replace(/\/$/, "") ? <>{children}</> : null;
}
