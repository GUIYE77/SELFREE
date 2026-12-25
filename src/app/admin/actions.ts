"use server";

import { removeFromNewsletterList } from "@/lib/newsletter";
import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { eq, inArray } from "drizzle-orm";
import { z } from "zod";
import { db, schema } from "@/lib/db";
import { audit, requirePermission } from "@/lib/auth/session";
import { createSessionToken, SESSION_COOKIE, SESSION_TTL_SECONDS } from "@/lib/auth/token";
import { clientIp, rateLimit } from "@/lib/security";
import { setSetting } from "@/lib/data";
import { COUNTRY_DATA_KEYS, DEFAULT_METHOD_PARAMS, type MethodParams } from "@/lib/calc/params";
import { sendQuoteToCompany } from "@/lib/notifications";
import type { CountryData, DataPoint } from "@/lib/db/schema";

const str = (f: FormData, k: string) => {
  const v = f.get(k);
  return typeof v === "string" ? v.trim() : "";
};
const optStr = (f: FormData, k: string) => str(f, k) || null;
const optNum = (f: FormData, k: string) => {
  const v = str(f, k);
  if (v === "") return null;
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) ? n : null;
};
const bool = (f: FormData, k: string) => f.get(k) === "on";
const lines = (f: FormData, k: string) => str(f, k).split("\n").map((x) => x.trim()).filter(Boolean);
const list = (f: FormData, k: string) => str(f, k).split(/[,\n]/).map((x) => x.trim()).filter(Boolean);
const slugify = (s: string) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "").slice(0, 90);
/** Devuelve un slug libre añadiendo -2, -3… si ya existe en otra fila. */
function uniqueSlug(table: "products" | "companies" | "articles", base: string, id: number | null, lang?: string) {
  const exists = (slug: string) => {
    if (table === "articles")
      return db.select().from(schema.articles).where(eq(schema.articles.slug, slug)).all().some((a) => a.lang === lang && a.id !== id);
    const t = table === "products" ? schema.products : schema.companies;
    const row = db.select({ id: t.id }).from(t).where(eq(t.slug, slug)).get();
    return !!row && row.id !== id;
  };
  let slug = base || "item";
  for (let i = 2; exists(slug); i++) slug = `${base}-${i}`;
  return slug;
}
const url = (s: string | null) => (s && /^https?:\/\//i.test(s) ? s : null);

// ── Autenticación ────────────────────────────────────────────────────
let dummyHash: string | undefined;
export async function login(_: { error: string; email: string } | null, form: FormData): Promise<{ error: string; email: string } | null> {
  const ip = await clientIp();
  const email = str(form, "email").toLowerCase();
  if (!rateLimit(`login:${ip}`, 8, 15 * 60_000)) return { error: "Demasiados intentos. Espera 15 minutos.", email };
  const password = str(form, "password");
  const user = db.select().from(schema.users).where(eq(schema.users.email, email)).get();
  // Comparación siempre ejecutada para no revelar si el email existe.
  dummyHash ??= bcrypt.hashSync("selfora-dummy", 12);
  const ok = bcrypt.compareSync(password, user?.passwordHash ?? dummyHash);
  if (!user || !ok || !user.active) return { error: "Credenciales incorrectas.", email };
  const token = await createSessionToken({ uid: user.id, email: user.email, name: user.name, role: user.role });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  });
  db.update(schema.users).set({ lastLoginAt: new Date() }).where(eq(schema.users.id, user.id)).run();
  const next = str(form, "next");
  redirect(next.startsWith("/admin") ? next : "/admin");
}

export async function logout() {
  (await cookies()).delete(SESSION_COOKIE);
  redirect("/admin/login");
}

// ── Artículos ────────────────────────────────────────────────────────
export async function saveArticle(form: FormData) {
  const s = await requirePermission("articles.manage");
  const id = optNum(form, "id");
  const rawLang = str(form, "lang");
  const lang = (["es", "en", "de", "fr"] as const).find((l) => l === rawLang) ?? "es";
  const title = str(form, "title");
  const publish = str(form, "status") === "published";
  const data = {
    lang,
    slug: uniqueSlug("articles", slugify(str(form, "slug") || title), id, lang),
    translationKey: str(form, "translationKey") || slugify(title),
    title,
    seoTitle: str(form, "seoTitle") || title,
    metaDescription: str(form, "metaDescription").slice(0, 170),
    excerpt: str(form, "excerpt"),
    category: str(form, "category"),
    coverImage: url(optStr(form, "coverImage")),
    content: str(form, "content"),
    sources: lines(form, "sources").map((l) => {
      const [title, u] = l.split("|").map((x) => x.trim());
      return { title, url: url(u ?? null) ?? undefined };
    }),
    relatedProductSlugs: list(form, "relatedProductSlugs"),
    status: (publish ? "published" : "draft") as "published" | "draft",
    featured: bool(form, "featured"),
    updatedAt: new Date(),
  };
  if (!data.title || !data.content || !data.category) throw new Error("Título, categoría y contenido son obligatorios");
  let savedId = id;
  if (id) {
    const prev = db.select().from(schema.articles).where(eq(schema.articles.id, id)).get();
    db.update(schema.articles)
      .set({ ...data, publishedAt: publish ? (prev?.publishedAt ?? new Date()) : prev?.publishedAt })
      .where(eq(schema.articles.id, id))
      .run();
  } else {
    savedId = db.insert(schema.articles).values({ ...data, authorId: s.uid, publishedAt: publish ? new Date() : null }).returning({ id: schema.articles.id }).get().id;
  }
  audit(s, id ? "update" : "create", "article", savedId!);
  revalidatePath("/", "layout");
  redirect("/admin/articles?saved=1");
}

export async function deleteArticle(form: FormData) {
  const s = await requirePermission("articles.manage");
  const id = Number(form.get("id"));
  db.delete(schema.articles).where(eq(schema.articles.id, id)).run();
  audit(s, "delete", "article", id);
  redirect("/admin/articles");
}

// ── Productos ────────────────────────────────────────────────────────
export async function saveProduct(form: FormData) {
  const s = await requirePermission("products.manage");
  const id = optNum(form, "id");
  const price = optNum(form, "price");
  const priceSource = optStr(form, "priceSource");
  if (price !== null && !priceSource) throw new Error("Un precio necesita su fuente (tienda, API o documento).");
  const data = {
    slug: uniqueSlug("products", slugify(str(form, "slug") || str(form, "nameEs")), id),
    area: str(form, "area") as "energy",
    kind: str(form, "kind"),
    nameEs: str(form, "nameEs"),
    nameEn: str(form, "nameEn"),
    descEs: str(form, "descEs"),
    descEn: str(form, "descEn"),
    featuresEs: lines(form, "featuresEs"),
    featuresEn: lines(form, "featuresEn"),
    prosEs: lines(form, "prosEs"),
    prosEn: lines(form, "prosEn"),
    consEs: lines(form, "consEs"),
    consEn: lines(form, "consEn"),
    imageUrl: url(optStr(form, "imageUrl")),
    brand: optStr(form, "brand"),
    isGeneric: bool(form, "isGeneric"),
    price,
    currency: price !== null ? optStr(form, "currency")?.toUpperCase().slice(0, 3) ?? null : null,
    priceSource: price !== null ? priceSource : null,
    priceUpdatedAt: price !== null ? (optStr(form, "priceUpdatedAt") ? new Date(str(form, "priceUpdatedAt")) : new Date()) : null,
    affiliateUrl: url(optStr(form, "affiliateUrl")),
    affiliateNetwork: optStr(form, "affiliateNetwork"),
    externalId: optStr(form, "externalId"),
    markets: list(form, "markets").map((m) => m.toUpperCase().slice(0, 2)),
    featured: bool(form, "featured"),
    active: bool(form, "active"),
    updatedAt: new Date(),
  };
  if (!data.nameEs || !data.nameEn || !data.kind) throw new Error("Nombre (ES/EN) y tipo son obligatorios");
  let savedId = id;
  if (id) db.update(schema.products).set(data).where(eq(schema.products.id, id)).run();
  else savedId = db.insert(schema.products).values(data).returning({ id: schema.products.id }).get().id;
  audit(s, id ? "update" : "create", "product", savedId!);
  revalidatePath("/", "layout");
  redirect("/admin/products?saved=1");
}

// ── Empresas y patrocinios ───────────────────────────────────────────
export async function saveCompany(form: FormData) {
  const s = await requirePermission("companies.manage");
  const id = optNum(form, "id");
  const tier = str(form, "sponsorTier") as "none" | "featured" | "category" | "main";
  const data = {
    slug: uniqueSlug("companies", slugify(str(form, "slug") || str(form, "name")), id),
    name: str(form, "name"),
    logoUrl: url(optStr(form, "logoUrl")),
    descEs: str(form, "descEs"),
    descEn: str(form, "descEn"),
    countries: list(form, "countries").map((c) => c.toUpperCase().slice(0, 2)),
    regions: list(form, "regions"),
    categories: form.getAll("categories").map(String) as never[],
    servicesEs: lines(form, "servicesEs"),
    servicesEn: lines(form, "servicesEn"),
    website: url(optStr(form, "website")),
    email: z.string().email().safeParse(str(form, "email")).success ? str(form, "email") : null,
    phone: optStr(form, "phone"),
    address: optStr(form, "address"),
    sponsorTier: ["none", "featured", "category", "main"].includes(tier) ? tier : "none",
    sponsorCategory: optStr(form, "sponsorCategory"),
    sponsorUntil: optStr(form, "sponsorUntil") ? new Date(str(form, "sponsorUntil")) : null,
    acceptsQuotes: bool(form, "acceptsQuotes"),
    verified: bool(form, "verified"),
    active: bool(form, "active"),
    dealModel: optStr(form, "dealModel"),
    updatedAt: new Date(),
  };
  if (!data.name) throw new Error("El nombre es obligatorio");
  let savedId = id;
  if (id) db.update(schema.companies).set(data).where(eq(schema.companies.id, id)).run();
  else savedId = db.insert(schema.companies).values(data).returning({ id: schema.companies.id }).get().id;
  audit(s, id ? "update" : "create", "company", savedId!);
  revalidatePath("/", "layout");
  redirect("/admin/companies?saved=1");
}

export async function setApplicationStatus(form: FormData) {
  const s = await requirePermission("companies.manage");
  const id = Number(form.get("id"));
  const status = str(form, "status") as "new" | "contacted" | "approved" | "rejected";
  const app = db.select().from(schema.companyApplications).where(eq(schema.companyApplications.id, id)).get();
  if (!app) return;
  db.update(schema.companyApplications).set({ status }).where(eq(schema.companyApplications.id, id)).run();
  audit(s, `application:${status}`, "company_application", id);
  if (status === "approved") {
    // Crea la ficha inactiva para completarla antes de publicar.
    const c = db
      .insert(schema.companies)
      .values({
        slug: slugify(app.companyName) + "-" + id,
        name: app.companyName,
        email: app.email,
        phone: app.phone,
        website: app.website,
        countries: [app.country],
        categories: app.categories as never[],
        active: false,
      })
      .returning({ id: schema.companies.id })
      .get();
    redirect(`/admin/companies/${c.id}`);
  }
  revalidatePath("/admin/companies");
  revalidatePath("/admin/applications");
}

export async function deleteApplication(form: FormData) {
  const s = await requirePermission("companies.manage");
  const id = Number(form.get("id"));
  db.delete(schema.companyApplications).where(eq(schema.companyApplications.id, id)).run();
  audit(s, "application:delete", "company_application", id);
  redirect("/admin/applications?deleted=1");
}

export async function deleteSubscriber(form: FormData) {
  const s = await requirePermission("companies.manage");
  const id = Number(form.get("id"));
  const sub = db.select().from(schema.subscribers).where(eq(schema.subscribers.id, id)).get();
  if (sub) {
    db.delete(schema.newsletterDeliveries).where(eq(schema.newsletterDeliveries.subscriberId, id)).run();
    db.delete(schema.subscribers).where(eq(schema.subscribers.id, id)).run();
    await removeFromNewsletterList(sub.email, sub.lang).catch(() => {});
    audit(s, "subscriber:delete", "subscriber", id);
  }
  redirect("/admin/newsletter?deleted=1");
}

// ── Solicitudes de presupuesto ───────────────────────────────────────
export async function updateQuote(form: FormData) {
  const s = await requirePermission("quotes.manage");
  const id = Number(form.get("id"));
  const status = str(form, "status") as "new" | "forwarded" | "closed" | "spam";
  db.update(schema.quoteRequests).set({ status }).where(eq(schema.quoteRequests.id, id)).run();
  for (const [k, v] of form.entries()) {
    const m = /^recipient_(\d+)$/.exec(k);
    if (m) {
      db.update(schema.quoteRecipients)
        .set({ status: String(v) as "pending", notes: str(form, `notes_${m[1]}`) || null, updatedAt: new Date() })
        .where(eq(schema.quoteRecipients.id, Number(m[1])))
        .run();
    }
  }
  audit(s, "update", "quote", id);
  revalidatePath(`/admin/quotes/${id}`);
}

export async function resendPending(form: FormData) {
  const s = await requirePermission("quotes.manage");
  const id = Number(form.get("id"));
  const q = db.select().from(schema.quoteRequests).where(eq(schema.quoteRequests.id, id)).get();
  if (!q) return;
  const recips = db.select().from(schema.quoteRecipients).where(eq(schema.quoteRecipients.quoteId, id)).all().filter((r) => r.status === "pending" || r.status === "failed");
  const comps = recips.length ? db.select().from(schema.companies).where(inArray(schema.companies.id, recips.map((r) => r.companyId))).all() : [];
  for (const r of recips) {
    const c = comps.find((x) => x.id === r.companyId);
    if (!c?.email) continue;
    const ok = await sendQuoteToCompany(c.email, c.name, {
      publicId: q.publicId,
      lang: q.lang,
      country: q.country,
      region: q.region,
      area: q.area,
      housingType: q.housingType,
      energyKwhMonth: q.energyKwhMonth,
      installation: q.installation,
      budget: q.budget,
      currency: q.currency,
      name: q.name,
      email: q.email,
      phone: q.phone,
      message: q.message,
      companies: [c.name],
    });
    db.update(schema.quoteRecipients).set({ status: ok ? "sent" : "failed", sentAt: ok ? new Date() : null, updatedAt: new Date() }).where(eq(schema.quoteRecipients.id, r.id)).run();
  }
  audit(s, "resend", "quote", id);
  revalidatePath(`/admin/quotes/${id}`);
}

// ── Datos por país ───────────────────────────────────────────────────
export async function saveCountry(form: FormData) {
  const s = await requirePermission("countries.manage");
  const code = str(form, "code").toUpperCase();
  const data: CountryData = {};
  for (const { key } of COUNTRY_DATA_KEYS) {
    const value = optNum(form, `${key}.value`);
    const status = str(form, `${key}.status`) as DataPoint["status"];
    const source = optStr(form, `${key}.source`);
    if (value === null) continue;
    if (!source) throw new Error(`El dato «${key}» necesita una fuente.`);
    data[key] = {
      value,
      status: ["verified", "estimate"].includes(status) ? status : "estimate",
      source,
      sourceUrl: url(optStr(form, `${key}.sourceUrl`)) ?? undefined,
      updatedAt: optStr(form, `${key}.updatedAt`) ?? new Date().toISOString().slice(0, 10),
    };
  }
  const regions = lines(form, "regions").map((name) => ({ code: slugify(name), name }));
  const prev = db.select().from(schema.countries).where(eq(schema.countries.code, code)).get();
  const merged = regions.map((r) => ({ ...r, data: prev?.regions.find((p) => p.code === r.code)?.data }));
  const values = {
    nameEs: str(form, "nameEs"),
    nameEn: str(form, "nameEn"),
    currency: str(form, "currency").toUpperCase().slice(0, 3),
    units: (str(form, "units") === "imperial" ? "imperial" : "metric") as "metric" | "imperial",
    active: bool(form, "active"),
    data,
    regions: merged,
    updatedAt: new Date(),
  };
  if (prev) db.update(schema.countries).set(values).where(eq(schema.countries.code, code)).run();
  else db.insert(schema.countries).values({ code, ...values }).run();
  audit(s, prev ? "update" : "create", "country", code);
  revalidatePath("/", "layout");
  redirect(`/admin/countries?saved=${code}`);
}

export async function saveMethodParams(form: FormData) {
  const s = await requirePermission("params.manage");
  const out: Partial<MethodParams> = {};
  for (const k of Object.keys(DEFAULT_METHOD_PARAMS) as (keyof MethodParams)[]) {
    const v = optNum(form, k);
    if (v !== null && v >= 0) out[k] = v;
  }
  setSetting("methodParams", { ...DEFAULT_METHOD_PARAMS, ...out });
  audit(s, "update", "settings", "methodParams");
  redirect("/admin/params?saved=1");
}

export async function saveMedia(form: FormData) {
  const s = await requirePermission("settings.view");
  const media: Record<string, { url: string; alt?: string; credit?: string }> = {};
  for (const k of ["hero", "energy", "water", "food", "housing"]) {
    const u = url(optStr(form, `${k}.url`));
    if (u) media[k] = { url: u, alt: str(form, `${k}.alt`) || undefined, credit: str(form, `${k}.credit`) || undefined };
  }
  setSetting("media", media);
  audit(s, "update", "settings", "media");
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}

// ── Usuarios ─────────────────────────────────────────────────────────
export async function saveUser(form: FormData) {
  const s = await requirePermission("users.manage");
  const id = optNum(form, "id");
  const role = str(form, "role") as "admin" | "editor" | "sales";
  const password = str(form, "password");
  if (password && password.length < 12) throw new Error("La contraseña debe tener al menos 12 caracteres");
  const base = { name: str(form, "name"), role: ["admin", "editor", "sales"].includes(role) ? role : "editor", active: bool(form, "active") };
  if (id) {
    if (id === s.uid && (!base.active || base.role !== "admin")) throw new Error("No puedes desactivarte ni quitarte el rol de administrador.");
    db.update(schema.users).set({ ...base, ...(password ? { passwordHash: bcrypt.hashSync(password, 12) } : {}) }).where(eq(schema.users.id, id)).run();
  } else {
    if (!password) throw new Error("Contraseña obligatoria");
    db.insert(schema.users).values({ ...base, email: str(form, "email").toLowerCase(), passwordHash: bcrypt.hashSync(password, 12) }).run();
  }
  audit(s, id ? "update" : "create", "user", id ?? str(form, "email"));
  redirect("/admin/users?saved=1");
}
