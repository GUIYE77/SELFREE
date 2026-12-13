import type { Role } from "./token";

/** Matriz de permisos por rol. */
export const PERMISSIONS = {
  "dashboard.view": ["admin", "editor", "sales"],
  "articles.manage": ["admin", "editor"],
  "products.manage": ["admin", "editor"],
  "companies.manage": ["admin", "sales"],
  "sponsors.manage": ["admin", "sales"],
  "quotes.manage": ["admin", "sales"],
  "countries.manage": ["admin", "editor"],
  "params.manage": ["admin"],
  "stats.view": ["admin", "sales", "editor"],
  "users.manage": ["admin"],
  "settings.view": ["admin"],
} as const satisfies Record<string, readonly Role[]>;

export type Permission = keyof typeof PERMISSIONS;
export const can = (role: Role | undefined, p: Permission) => !!role && (PERMISSIONS[p] as readonly Role[]).includes(role);
