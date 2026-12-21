import { sqliteTable, text, integer, real, index, uniqueIndex } from "drizzle-orm/sqlite-core";
import { sql } from "drizzle-orm";

/**
 * Esquema de datos de SELFREE.
 * SQLite en desarrollo / despliegues pequeños; el esquema es portable a PostgreSQL
 * (drizzle-orm/pg-core) sin cambios de modelo: ver docs/ARCHITECTURE.md.
 */

const now = sql`(unixepoch() * 1000)`;
const ts = (name: string) => integer(name, { mode: "timestamp_ms" });

// ── Usuarios y permisos ────────────────────────────────────────────────
export const users = sqliteTable("users", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  name: text("name").notNull(),
  passwordHash: text("password_hash").notNull(),
  role: text("role", { enum: ["admin", "editor", "sales"] }).notNull().default("editor"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  createdAt: ts("created_at").notNull().default(now),
  lastLoginAt: ts("last_login_at"),
});

export const auditLog = sqliteTable("audit_log", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  userId: integer("user_id").references(() => users.id),
  action: text("action").notNull(),
  entity: text("entity").notNull(),
  entityId: text("entity_id"),
  createdAt: ts("created_at").notNull().default(now),
});

// ── Datos por país ─────────────────────────────────────────────────────
/** Un dato con trazabilidad: nunca se muestra un valor sin su estado y fuente. */
export type DataPoint = {
  value: number | null;
  status: "verified" | "estimate" | "missing";
  source?: string;
  sourceUrl?: string;
  updatedAt?: string; // ISO date
};
export type CountryData = Partial<Record<string, DataPoint>>;
export type Region = { code: string; name: string; data?: CountryData };

export const countries = sqliteTable("countries", {
  code: text("code").primaryKey(), // ISO 3166-1 alpha-2
  nameEs: text("name_es").notNull(),
  nameEn: text("name_en").notNull(),
  currency: text("currency").notNull(), // ISO 4217
  units: text("units", { enum: ["metric", "imperial"] }).notNull().default("metric"),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  data: text("data", { mode: "json" }).$type<CountryData>().notNull().default(sql`'{}'`),
  regions: text("regions", { mode: "json" }).$type<Region[]>().notNull().default(sql`'[]'`),
  updatedAt: ts("updated_at").notNull().default(now),
});

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value", { mode: "json" }).notNull(),
  updatedAt: ts("updated_at").notNull().default(now),
});

// ── Catálogo ───────────────────────────────────────────────────────────
export const products = sqliteTable(
  "products",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull().unique(),
    area: text("area", { enum: ["energy", "water", "food", "housing"] }).notNull(),
    /** Etiqueta funcional usada por el motor de recomendaciones (p. ej. solar_panel, battery). */
    kind: text("kind").notNull(),
    nameEs: text("name_es").notNull(),
    nameEn: text("name_en").notNull(),
    descEs: text("desc_es").notNull().default(""),
    descEn: text("desc_en").notNull().default(""),
    featuresEs: text("features_es", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    featuresEn: text("features_en", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    prosEs: text("pros_es", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    prosEn: text("pros_en", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    consEs: text("cons_es", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    consEn: text("cons_en", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    imageUrl: text("image_url"),
    brand: text("brand"),
    /** Ficha genérica (tipo de producto) o artículo comercial concreto de un comercio. */
    isGeneric: integer("is_generic", { mode: "boolean" }).notNull().default(true),
    // Datos comerciales: solo desde integraciones o fuentes autorizadas.
    price: real("price"),
    currency: text("currency"),
    priceSource: text("price_source"),
    priceUpdatedAt: ts("price_updated_at"),
    affiliateUrl: text("affiliate_url"),
    affiliateNetwork: text("affiliate_network"), // amazon | awin | direct | ...
    externalId: text("external_id"), // ASIN, SKU…
    /** Mercados (códigos ISO país) donde está disponible; vacío = todos. */
    markets: text("markets", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    active: integer("active", { mode: "boolean" }).notNull().default(true),
    createdAt: ts("created_at").notNull().default(now),
    updatedAt: ts("updated_at").notNull().default(now),
  },
  (t) => [index("products_area_idx").on(t.area), index("products_kind_idx").on(t.kind)],
);

// ── Empresas ───────────────────────────────────────────────────────────
export const COMPANY_CATEGORIES = [
  "solar_installers",
  "battery_manufacturers",
  "generators",
  "wind_hydro",
  "solar_thermal",
  "water_filtration",
  "water_harvesting",
  "storage_systems",
  "sanitation",
  "agriculture_tools",
  "greenhouses",
  "livestock",
  "beekeeping",
  "food_preservation",
  "sustainable_building",
  "heating_cooking",
  "workshop_tools",
  "safety_emergency",
  "crafts_repair",
] as const;
export type CompanyCategory = (typeof COMPANY_CATEGORIES)[number];

export const companies = sqliteTable("companies", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  slug: text("slug").notNull().unique(),
  name: text("name").notNull(),
  logoUrl: text("logo_url"),
  descEs: text("desc_es").notNull().default(""),
  descEn: text("desc_en").notNull().default(""),
  countries: text("countries", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
  regions: text("regions", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
  categories: text("categories", { mode: "json" }).$type<CompanyCategory[]>().notNull().default(sql`'[]'`),
  servicesEs: text("services_es", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
  servicesEn: text("services_en", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
  website: text("website"),
  email: text("email"),
  phone: text("phone"),
  address: text("address"),
  /** none: listado gratuito · featured: destacada · category: patrocinador de categoría · main: patrocinador principal */
  sponsorTier: text("sponsor_tier", { enum: ["none", "featured", "category", "main"] }).notNull().default("none"),
  sponsorCategory: text("sponsor_category"),
  sponsorUntil: ts("sponsor_until"),
  acceptsQuotes: integer("accepts_quotes", { mode: "boolean" }).notNull().default(true),
  verified: integer("verified", { mode: "boolean" }).notNull().default(false),
  active: integer("active", { mode: "boolean" }).notNull().default(true),
  /** Modelo comercial acordado: por contacto, por venta, cuota fija… (uso interno). */
  dealModel: text("deal_model"),
  createdAt: ts("created_at").notNull().default(now),
  updatedAt: ts("updated_at").notNull().default(now),
});

export const companyApplications = sqliteTable("company_applications", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  companyName: text("company_name").notNull(),
  contactName: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  website: text("website"),
  country: text("country").notNull(),
  categories: text("categories", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
  interest: text("interest"), // listing | featured | category | main
  message: text("message"),
  consentAt: ts("consent_at").notNull(),
  status: text("status", { enum: ["new", "contacted", "approved", "rejected"] }).notNull().default("new"),
  createdAt: ts("created_at").notNull().default(now),
});

// ── Solicitudes de presupuesto ─────────────────────────────────────────
export const quoteRequests = sqliteTable("quote_requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  publicId: text("public_id").notNull().unique(),
  lang: text("lang").notNull(),
  country: text("country").notNull(),
  region: text("region"),
  area: text("area").notNull(), // energy | water | food | housing
  housingType: text("housing_type"),
  energyKwhMonth: real("energy_kwh_month"),
  installation: text("installation"),
  budget: real("budget"),
  currency: text("currency"),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone"),
  message: text("message"),
  consentShare: integer("consent_share", { mode: "boolean" }).notNull(),
  consentText: text("consent_text").notNull(),
  consentAt: ts("consent_at").notNull(),
  ipHash: text("ip_hash"),
  calcResultId: text("calc_result_id"),
  status: text("status", { enum: ["new", "forwarded", "closed", "spam"] }).notNull().default("new"),
  createdAt: ts("created_at").notNull().default(now),
});

export const quoteRecipients = sqliteTable(
  "quote_recipients",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    quoteId: integer("quote_id").notNull().references(() => quoteRequests.id, { onDelete: "cascade" }),
    companyId: integer("company_id").notNull().references(() => companies.id),
    status: text("status", { enum: ["pending", "sent", "failed", "contacted", "won", "lost"] }).notNull().default("pending"),
    sentAt: ts("sent_at"),
    notes: text("notes"),
    updatedAt: ts("updated_at").notNull().default(now),
  },
  (t) => [uniqueIndex("quote_recipient_unique").on(t.quoteId, t.companyId)],
);

// ── Contenido ──────────────────────────────────────────────────────────
export const ARTICLE_CATEGORIES = [
  "self_sufficiency",
  "solar",
  "water",
  "gardening",
  "rural_life",
  "preparedness",
  "tools",
  "homes",
  "comparisons",
] as const;

export type Source = { title: string; url?: string };

export const articles = sqliteTable(
  "articles",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    slug: text("slug").notNull(),
    lang: text("lang", { enum: ["es", "en", "de", "fr"] }).notNull(),
    translationKey: text("translation_key").notNull(),
    title: text("title").notNull(),
    seoTitle: text("seo_title").notNull(),
    metaDescription: text("meta_description").notNull(),
    excerpt: text("excerpt").notNull().default(""),
    category: text("category").notNull(),
    coverImage: text("cover_image"),
    content: text("content").notNull(), // Markdown
    sources: text("sources", { mode: "json" }).$type<Source[]>().notNull().default(sql`'[]'`),
    relatedProductSlugs: text("related_product_slugs", { mode: "json" }).$type<string[]>().notNull().default(sql`'[]'`),
    status: text("status", { enum: ["draft", "published"] }).notNull().default("draft"),
    featured: integer("featured", { mode: "boolean" }).notNull().default(false),
    authorId: integer("author_id").references(() => users.id),
    publishedAt: ts("published_at"),
    updatedAt: ts("updated_at").notNull().default(now),
  },
  (t) => [uniqueIndex("articles_lang_slug").on(t.lang, t.slug), index("articles_tkey").on(t.translationKey)],
);

// ── Medición: clics, conversiones, eventos ─────────────────────────────
export const clicks = sqliteTable(
  "clicks",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    productId: integer("product_id").references(() => products.id),
    companyId: integer("company_id").references(() => companies.id),
    target: text("target").notNull(),
    lang: text("lang"),
    country: text("country"),
    page: text("page"),
    visitorHash: text("visitor_hash"),
    createdAt: ts("created_at").notNull().default(now),
  },
  (t) => [index("clicks_created").on(t.createdAt)],
);

export const conversions = sqliteTable("conversions", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  network: text("network").notNull(),
  externalId: text("external_id"),
  clickId: integer("click_id").references(() => clicks.id),
  productId: integer("product_id").references(() => products.id),
  amount: real("amount"),
  commission: real("commission"),
  currency: text("currency"),
  createdAt: ts("created_at").notNull().default(now),
});

/**
 * Page views (own analytics, no cookies). visitorHash = hash(IP + user agent + day + salt):
 * counts unique visitors per day without being able to identify or follow anyone across days.
 */
export const pageviews = sqliteTable(
  "pageviews",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    path: text("path").notNull(),
    lang: text("lang"),
    market: text("market"),
    referrer: text("referrer"),
    device: text("device"),
    visitorHash: text("visitor_hash"),
    createdAt: ts("created_at").notNull().default(now),
  },
  (t) => [index("pageviews_created").on(t.createdAt)],
);

export const events = sqliteTable(
  "events",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    type: text("type").notNull(),
    lang: text("lang"),
    country: text("country"),
    meta: text("meta", { mode: "json" }).$type<Record<string, unknown>>(),
    createdAt: ts("created_at").notNull().default(now),
  },
  (t) => [index("events_type_created").on(t.type, t.createdAt)],
);

export const calcResults = sqliteTable("calc_results", {
  id: text("id").primaryKey(),
  lang: text("lang").notNull(),
  country: text("country").notNull(),
  input: text("input", { mode: "json" }).notNull(),
  output: text("output", { mode: "json" }).notNull(),
  createdAt: ts("created_at").notNull().default(now),
});

export const subscribers = sqliteTable("subscribers", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  email: text("email").notNull().unique(),
  lang: text("lang").notNull(),
  interest: text("interest"),
  consentAt: ts("consent_at").notNull(),
  confirmed: integer("confirmed", { mode: "boolean" }).notNull().default(false),
  token: text("token").notNull(),
  createdAt: ts("created_at").notNull().default(now),
});

/** Boletín mensual: un registro por suscriptor y mes enviado, para no repetir ni pasarse del límite diario. */
export const newsletterDeliveries = sqliteTable(
  "newsletter_deliveries",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    period: text("period").notNull(), // AAAA-MM
    subscriberId: integer("subscriber_id").notNull(),
    ok: integer("ok", { mode: "boolean" }).notNull(),
    sentAt: ts("sent_at").notNull().default(now),
  },
  (t) => [uniqueIndex("newsletter_deliveries_period_sub_idx").on(t.period, t.subscriberId)],
);
