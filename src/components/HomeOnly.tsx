"use client";
import { usePathname } from "next/navigation";

/** Muestra su contenido solo en la portada (/es o /en). */
export default function HomeOnly({ lang, children }: { lang: string; children: React.ReactNode }) {
  const p = usePathname()?.replace(/\/$/, "");
  return p === `/${lang}` ? <>{children}</> : null;
}
