import Link from "next/link";
import Image from "next/image";
import { requirePermission } from "@/lib/auth/session";
import { can, type Permission } from "@/lib/auth/permissions";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

const NAV: { href: string; label: string; perm: Permission }[] = [
  { href: "/admin", label: "Panel", perm: "dashboard.view" },
  { href: "/admin/applications", label: "Solicitudes de empresas", perm: "companies.manage" },
  { href: "/admin/newsletter", label: "Boletín", perm: "companies.manage" },
  { href: "/admin/companies", label: "Empresas y patrocinios", perm: "companies.manage" },
  { href: "/admin/products", label: "Productos y afiliación", perm: "products.manage" },
  { href: "/admin/articles", label: "Artículos", perm: "articles.manage" },
  { href: "/admin/countries", label: "Datos por país", perm: "countries.manage" },
  { href: "/admin/params", label: "Parámetros de cálculo", perm: "params.manage" },
  { href: "/admin/stats", label: "Estadísticas", perm: "stats.view" },
  { href: "/admin/users", label: "Usuarios y roles", perm: "users.manage" },
  { href: "/admin/settings", label: "Ajustes e integraciones", perm: "settings.view" },
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const s = await requirePermission("dashboard.view");
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-forest-900 p-5 text-white md:flex">
        <Link href="/admin" className="flex items-center gap-2">
          <span className="rounded-lg bg-white p-1"><Image src="/brand/selfora-emblem.webp" alt="" width={48} height={24} className="h-6 w-auto" /></span>
          <span className="font-display text-lg font-extrabold">SELFREE</span>
        </Link>
        <nav className="mt-8 flex-1 space-y-1">
          {NAV.filter((n) => can(s.role, n.perm)).map((n) => (
            <Link key={n.href} href={n.href} className="block rounded-lg px-3 py-2 text-sm text-white/75 hover:bg-white/10 hover:text-white">{n.label}</Link>
          ))}
        </nav>
        <div className="border-t border-white/10 pt-4 text-xs text-white/60">
          <p className="font-semibold text-white">{s.name}</p>
          <p>{s.email} · {s.role}</p>
          <div className="mt-3 flex gap-3">
            <Link href="/es" className="underline" target="_blank">Ver web</Link>
            <form action={logout}><button className="underline">Salir</button></form>
          </div>
        </div>
      </aside>
      <div className="flex-1">
        <div className="flex items-center justify-between border-b border-sand-300 bg-white px-5 py-3 md:hidden">
          <span className="font-display font-extrabold text-forest">SELFREE Admin</span>
          <details className="relative"><summary className="cursor-pointer text-sm">Menú</summary>
            <div className="absolute right-0 z-10 mt-2 w-56 rounded-xl bg-white p-2 shadow-lift">
              {NAV.filter((n) => can(s.role, n.perm)).map((n) => <Link key={n.href} href={n.href} className="block rounded px-3 py-2 text-sm hover:bg-sand">{n.label}</Link>)}
            </div>
          </details>
        </div>
        <main className="p-5 sm:p-8">{children}</main>
      </div>
    </div>
  );
}
