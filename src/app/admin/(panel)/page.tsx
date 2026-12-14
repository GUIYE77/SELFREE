import Link from "next/link";
import { desc, eq, sql, and, gte, lt, isNotNull } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { AdminPage, Badge, Box, Table } from "@/components/admin";
import { DailyBars } from "@/components/admin-charts";
import { MARKET_LIST, MARKETS, type Market } from "@/lib/amazon";
import { emailConfigured } from "@/lib/email";
import { LEGAL } from "@/lib/content/legal";

export const dynamic = "force-dynamic";

const DAY = 86400_000;
const MARKET_NAMES: Record<string, string> = { ES: "España", US: "EE. UU.", CA: "Canadá", UK: "Reino Unido", IE: "Irlanda", AU: "Australia", DE: "Alemania", FR: "Francia" };
const GOALS: Record<string, string> = { reduce: "Reducir gastos", "25": "25 % de autosuficiencia", "50": "50 % de autosuficiencia", "75": "75 % de autosuficiencia", "100": "100 % de autosuficiencia" };

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ denied?: string; days?: string }> }) {
  await requirePermission("dashboard.view");
  const sp = await searchParams;
  const days = [7, 30, 90].includes(Number(sp.days)) ? Number(sp.days) : 30;
  const now = Date.now();
  const since = new Date(now - days * DAY);
  const prevSince = new Date(now - 2 * days * DAY);
  const { pageviews: pv, clicks, events, quoteRequests: qr, subscribers: subs, conversions: conv } = schema;

  // ── Totales del periodo y del periodo anterior ──
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  type Col = any;
  const range = (col: Col, from: Date, to?: Date) => (to ? and(gte(col, from), lt(col, to)) : gte(col, from));
  const count = (table: Col, col: Col, from: Date, to?: Date) =>
    db.select({ n: sql<number>`count(*)` }).from(table).where(range(col, from, to)).get()?.n ?? 0;
  const visitors = (from: Date, to?: Date) =>
    db.select({ n: sql<number>`count(distinct ${pv.visitorHash} || date(${pv.createdAt}/1000,'unixepoch'))` }).from(pv).where(range(pv.createdAt, from, to)).get()?.n ?? 0;
  const ev = (type: string, from: Date, to?: Date) =>
    db.select({ n: sql<number>`count(*)` }).from(events).where(and(eq(events.type, type), range(events.createdAt, from, to))).get()?.n ?? 0;
  const commission = (from: Date, to?: Date) =>
    db.select({ c: sql<number>`coalesce(sum(${conv.commission}),0)`, n: sql<number>`count(*)` }).from(conv).where(range(conv.createdAt, from, to)).get() ?? { c: 0, n: 0 };

  const k = {
    views: [count(pv, pv.createdAt, since), count(pv, pv.createdAt, prevSince, since)],
    visitors: [visitors(since), visitors(prevSince, since)],
    calcs: [ev("calc_complete", since), ev("calc_complete", prevSince, since)],
    clicks: [count(clicks, clicks.createdAt, since), count(clicks, clicks.createdAt, prevSince, since)],
    quotes: [count(qr, qr.createdAt, since), count(qr, qr.createdAt, prevSince, since)],
    subs: [count(subs, subs.createdAt, since), count(subs, subs.createdAt, prevSince, since)],
  };
  const com = [commission(since), commission(prevSince, since)];

  // ── Series diarias ──
  const dayKeys = Array.from({ length: days }, (_, i) => new Date(now - (days - 1 - i) * DAY).toISOString().slice(0, 10));
  const dailyViews = db
    .select({ d: sql<string>`date(${pv.createdAt}/1000,'unixepoch')`, n: sql<number>`count(*)`, u: sql<number>`count(distinct ${pv.visitorHash})` })
    .from(pv).where(gte(pv.createdAt, since)).groupBy(sql`1`).all();
  const dailyClicks = db.select({ d: sql<string>`date(${clicks.createdAt}/1000,'unixepoch')`, n: sql<number>`count(*)` }).from(clicks).where(gte(clicks.createdAt, since)).groupBy(sql`1`).all();
  const viewsMap = new Map(dailyViews.map((r) => [r.d, r]));
  const clicksMap = new Map(dailyClicks.map((r) => [r.d, r.n]));
  const viewsSeries = dayKeys.map((d) => ({ d, n: viewsMap.get(d)?.n ?? 0, extra: viewsMap.get(d)?.u ?? 0 }));
  const clicksSeries = dayKeys.map((d) => ({ d, n: clicksMap.get(d) ?? 0 }));

  // ── Desgloses ──
  const top = <T extends { k: string | null; n: number }>(rows: T[]) => rows.map((r) => ({ label: r.k ?? "", n: r.n }));
  const group = (col: Col, table: Col, created: Col, limit = 8, extraWhere?: Col) =>
    db.select({ k: col, n: sql<number>`count(*)` }).from(table).where(extraWhere ? and(gte(created, since), extraWhere) : gte(created, since)).groupBy(col).orderBy(desc(sql`count(*)`)).limit(limit).all() as { k: string | null; n: number }[];

  const pages = top(group(pv.path, pv, pv.createdAt, 10));
  const sources = top(group(pv.referrer, pv, pv.createdAt)).map((r) => ({ ...r, label: r.label || "Directo / sin procedencia" }));
  const langs = top(group(pv.lang, pv, pv.createdAt)).map((r) => ({ ...r, label: ({ es: "Español", en: "Inglés", de: "Alemán", fr: "Francés" } as Record<string, string>)[r.label] ?? r.label }));
  const visitMarkets = top(group(pv.market, pv, pv.createdAt)).map((r) => ({ ...r, label: MARKET_NAMES[r.label] ?? (r.label || "—") }));
  const devices = top(group(pv.device, pv, pv.createdAt)).map((r) => ({ ...r, label: { mobile: "Móvil", desktop: "Ordenador", tablet: "Tableta" }[r.label] ?? r.label }));
  const clickStores = top(group(clicks.country, clicks, clicks.createdAt)).map((r) => ({ ...r, label: MARKET_NAMES[r.label] ?? (r.label || "Sin país") }));
  const topProducts = db
    .select({ k: schema.products.nameEs, n: sql<number>`count(${clicks.id})` })
    .from(clicks).innerJoin(schema.products, eq(schema.products.id, clicks.productId))
    .where(gte(clicks.createdAt, since)).groupBy(schema.products.id).orderBy(desc(sql`count(${clicks.id})`)).limit(8).all()
    .map((r) => ({ label: r.k, n: r.n }));
  const countryNames = new Map(db.select({ c: schema.countries.code, n: schema.countries.nameEs }).from(schema.countries).all().map((r) => [r.c, r.n]));
  const calcCountries = top(group(events.country, events, events.createdAt, 8, eq(events.type, "calc_complete"))).map((r) => ({ ...r, label: countryNames.get(r.label) ?? (r.label || "Sin país") }));
  const calcGoals = top(
    db.select({ k: sql<string>`json_extract(${events.meta}, '$.goal')`, n: sql<number>`count(*)` }).from(events)
      .where(and(eq(events.type, "calc_complete"), gte(events.createdAt, since))).groupBy(sql`1`).orderBy(desc(sql`count(*)`)).all(),
  ).map((r) => ({ ...r, label: GOALS[String(r.label)] ?? (r.label || "—") }));

  // ── Embudo ──
  const calcViews = db.select({ n: sql<number>`count(*)` }).from(pv)
    .where(and(gte(pv.createdAt, since), sql`(${pv.path} like '%/calculadora%' or ${pv.path} like '%/calculator%')`)).get()?.n ?? 0;
  const funnel = [
    { label: "Visitas", n: k.views[0] },
    { label: "Visitas a la calculadora", n: calcViews },
    { label: "Cálculos completados", n: k.calcs[0] },
    { label: "Clics a tiendas", n: k.clicks[0] },
    { label: "Solicitudes de presupuesto", n: k.quotes[0] },
  ];

  // ── Pendiente de atender ──
  const n1 = (q: { n: number } | undefined) => q?.n ?? 0;
  const newQuotes = n1(db.select({ n: sql<number>`count(*)` }).from(qr).where(eq(qr.status, "new")).get());
  const pendingRecipients = n1(db.select({ n: sql<number>`count(*)` }).from(schema.quoteRecipients).where(eq(schema.quoteRecipients.status, "pending")).get());
  const newApps = n1(db.select({ n: sql<number>`count(*)` }).from(schema.companyApplications).where(eq(schema.companyApplications.status, "new")).get());
  const totalSubs = n1(db.select({ n: sql<number>`count(*)` }).from(subs).get());

  // ── Estado de la web ──
  const allCountries = db.select().from(schema.countries).all();
  const countriesWithData = allCountries.filter((c) => Object.keys(c.data).length > 0).length;
  const products = db.select({ img: schema.products.imageUrl, active: schema.products.active }).from(schema.products).all().filter((p) => p.active);
  const productsWithImage = products.filter((p) => !!p.img).length;
  const companiesActive = n1(db.select({ n: sql<number>`count(*)` }).from(schema.companies).where(eq(schema.companies.active, true)).get());
  const articlesByLang = db.select({ l: schema.articles.lang, n: sql<number>`count(*)` }).from(schema.articles).where(eq(schema.articles.status, "published")).groupBy(schema.articles.lang).all();
  const legalPending = Object.values(LEGAL).flatMap((p) => Object.values(p)).reduce((a, p) => a + (p.body.match(/\[[A-ZÁÉÍÓÚÑ][^\]\n]{2,60}\]/g)?.length ?? 0), 0);
  const siteUrl = process.env.SITE_URL ?? "";
  const tags = MARKET_LIST.map((m) => ({ m, ok: !!process.env[MARKETS[m].tagEnv] }));
  const lastPageview = db.select({ t: pv.createdAt }).from(pv).orderBy(desc(pv.createdAt)).limit(1).get()?.t;

  const checks: { label: string; ok: boolean; detail: string; href?: string }[] = [
    { label: "Dirección pública (SITE_URL)", ok: !!siteUrl && !siteUrl.includes("localhost"), detail: siteUrl || "Sin configurar: Google y los enlaces canónicos la necesitan", href: "/admin/settings" },
    { label: "Afiliación de Amazon", ok: tags.every((t) => t.ok), detail: tags.map((t) => `${MARKET_NAMES[t.m]} ${t.ok ? "✓" : "✗"}`).join(" · "), href: "/admin/settings" },
    { label: "Correo saliente", ok: emailConfigured(), detail: emailConfigured() ? "Configurado: las solicitudes se envían a las empresas" : "Sin configurar: las solicitudes quedan pendientes de envío", href: "/admin/settings" },
    { label: "Textos legales completos", ok: legalPending === 0, detail: legalPending ? `${legalPending} datos del titular entre [corchetes] sin rellenar` : "Sin datos pendientes" },
    { label: "Datos de referencia por país", ok: countriesWithData > 0, detail: `${countriesWithData} de ${allCountries.length} países con datos; el resto pide los valores al usuario`, href: "/admin/countries" },
    { label: "Fotografías de producto", ok: productsWithImage === products.length, detail: `${productsWithImage} de ${products.length} productos con foto propia`, href: "/admin/products" },
    { label: "Directorio de empresas", ok: companiesActive > 0, detail: `${companiesActive} empresas publicadas`, href: "/admin/companies" },
    { label: "Artículos publicados", ok: articlesByLang.length > 0, detail: articlesByLang.map((a) => `${({ es: "Español", en: "Inglés", de: "Alemán", fr: "Francés" } as Record<string, string>)[a.l] ?? a.l}: ${a.n}`).join(" · ") || "Ninguno", href: "/admin/articles" },
    { label: "Recuento de visitas", ok: !!lastPageview, detail: lastPageview ? `Última visita registrada: ${lastPageview.toLocaleString("es-ES")}` : "Aún no hay visitas registradas" },
  ];
  const checksOk = checks.filter((c) => c.ok).length;

  const recent = db.select().from(qr).orderBy(desc(qr.createdAt)).limit(6).all();
  const rate = (a: number, b: number) => (b ? `${((a / b) * 100).toLocaleString("es-ES", { maximumFractionDigits: 1 })} %` : "—");

  return (
    <AdminPage
      title="Panel"
      notice={sp.denied ? "No tienes permiso para esa sección." : null}
      action={
        <nav className="flex rounded-lg ring-1 ring-sand-300" aria-label="Periodo">
          {[7, 30, 90].map((d) => (
            <Link key={d} href={`/admin?days=${d}`} aria-current={d === days ? "page" : undefined} className={`px-3.5 py-1.5 text-sm font-semibold first:rounded-l-lg last:rounded-r-lg ${d === days ? "bg-forest text-white" : "text-forest hover:bg-sand"}`}>
              {d} días
            </Link>
          ))}
        </nav>
      }
    >
      <p className="-mt-3 mb-6 text-sm text-ink-muted">Últimos {days} días comparados con los {days} anteriores.</p>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Kpi label="Visitas" value={k.views[0]} prev={k.views[1]} hint="Páginas vistas (sin robots)" href="#trafico" />
        <Kpi label="Visitantes" value={k.visitors[0]} prev={k.visitors[1]} hint="Únicos por día, sumados" href="#trafico" />
        <Kpi label="Cálculos completados" value={k.calcs[0]} prev={k.calcs[1]} hint={`${rate(k.calcs[0], k.views[0])} de las visitas`} href="/admin/stats" />
        <Kpi label="Clics a tiendas" value={k.clicks[0]} prev={k.clicks[1]} hint={`${rate(k.clicks[0], k.views[0])} de las visitas`} href="#afiliacion" />
        <Kpi label="Solicitudes de presupuesto" value={k.quotes[0]} prev={k.quotes[1]} href="/admin/quotes" />
        <Kpi label="Suscriptores nuevos" value={k.subs[0]} prev={k.subs[1]} hint={`${totalSubs} en total`} />
        <Kpi label="Conversiones" value={com[0].n} prev={com[1].n} hint="Ventas notificadas por redes con postback" />
        <Kpi label="Comisión registrada" value={Number(com[0].c.toFixed(2))} prev={Number(com[1].c.toFixed(2))} hint="Amazon no notifica ventas: consulta su panel" />
      </div>

      {(newQuotes > 0 || pendingRecipients > 0 || newApps > 0) && (
        <div className="mt-6 flex flex-wrap gap-3">
          {newQuotes > 0 && <Link href="/admin/quotes" className="rounded-lg bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 hover:underline">{newQuotes} solicitudes nuevas por revisar</Link>}
          {pendingRecipients > 0 && <Link href="/admin/quotes" className="rounded-lg bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 hover:underline">{pendingRecipients} envíos a empresas pendientes</Link>}
          {newApps > 0 && <Link href="/admin/companies" className="rounded-lg bg-amber-50 px-4 py-2.5 text-sm font-semibold text-amber-900 hover:underline">{newApps} empresas quieren aparecer</Link>}
        </div>
      )}

      <div id="trafico" className="mt-8 grid scroll-mt-6 gap-6 lg:grid-cols-[2fr_1fr]">
        <Box title="Visitas por día">
          <DailyBars data={viewsSeries} label="Visitas" extra="Visitantes" />
        </Box>
        <Box title="Embudo del periodo">
          <ol className="space-y-3">
            {funnel.map((f, i) => (
              <li key={f.label}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{f.label}</span>
                  <span className="tabular-nums"><b>{f.n.toLocaleString("es-ES")}</b>{i > 0 && <span className="ml-1.5 text-xs text-ink-muted">{rate(f.n, funnel[0].n)}</span>}</span>
                </div>
                <div className="mt-1 h-2 rounded-full bg-sand-200">
                  <div className="h-2 rounded-full bg-leaf" style={{ width: `${funnel[0].n ? Math.max(f.n ? 2 : 0, (f.n / funnel[0].n) * 100) : 0}%` }} />
                </div>
              </li>
            ))}
          </ol>
        </Box>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Box title="Páginas más vistas"><BarList rows={pages} mono /></Box>
        <Box title="De dónde llegan"><BarList rows={sources} /></Box>
        <Box title="País de compra de los visitantes"><BarList rows={visitMarkets} /></Box>
        <Box title="Idioma"><BarList rows={langs} /></Box>
        <Box title="Dispositivo"><BarList rows={devices} /></Box>
        <Box title="Cálculos por país"><BarList rows={calcCountries} /></Box>
      </div>

      <div id="afiliacion" className="mt-6 grid scroll-mt-6 gap-6 lg:grid-cols-[2fr_1fr]">
        <Box title="Clics a tiendas por día">
          <DailyBars data={clicksSeries} label="Clics" color="var(--color-leaf)" />
        </Box>
        <Box title="Clics por tienda"><BarList rows={clickStores} /></Box>
        <Box title="Productos con más clics"><BarList rows={topProducts} /></Box>
        <Box title="Objetivo de los cálculos"><BarList rows={calcGoals} /></Box>
      </div>

      <Box title={`Estado de la web · ${checksOk} de ${checks.length} listos`} className="mt-6">
        <ul className="divide-y divide-sand-200">
          {checks.map((c) => (
            <li key={c.label} className="flex items-start gap-3 py-3">
              <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${c.ok ? "bg-leaf-100 text-forest" : "bg-amber-50 text-amber-800"}`} aria-label={c.ok ? "Listo" : "Pendiente"}>
                {c.ok ? "✓" : "!"}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold">{c.label}</p>
                <p className="text-sm text-ink-muted">{c.detail}</p>
              </div>
              {c.href && !c.ok && <Link href={c.href} className="shrink-0 text-sm font-semibold text-forest underline">Revisar</Link>}
            </li>
          ))}
        </ul>
      </Box>

      <Box title="Últimas solicitudes de presupuesto" className="mt-6">
        <Table
          head={["Ref.", "Fecha", "Área", "País", "Contacto", "Estado"]}
          rows={recent.map((q) => [
            <Link key="r" href={`/admin/quotes/${q.id}`} className="font-semibold text-forest underline">{q.publicId}</Link>,
            q.createdAt.toLocaleString("es-ES"),
            q.area,
            `${q.country}${q.region ? " · " + q.region : ""}`,
            q.name,
            <Badge key="s" tone={q.status === "new" ? "amber" : q.status === "forwarded" ? "green" : "sand"}>{q.status}</Badge>,
          ])}
        />
      </Box>
      <p className="mt-6 text-xs text-ink-muted">
        Visitas contadas en tu propio servidor, sin cookies ni IP: cada visitante se cuenta una vez al día. Las ventas de Amazon no se notifican a la web; para ingresos de Amazon consulta el panel de Amazon Afiliados de cada país.
      </p>
    </AdminPage>
  );
}

function Kpi({ label, value, prev, hint, href }: { label: string; value: number; prev: number; hint?: string; href?: string }) {
  const diff = prev ? ((value - prev) / prev) * 100 : null;
  const delta =
    diff === null ? (value > 0 ? { t: "nuevo", c: "text-forest" } : { t: "sin cambios", c: "text-ink-muted" })
    : { t: `${diff > 0 ? "+" : diff < 0 ? "−" : ""}${Math.abs(diff).toLocaleString("es-ES", { maximumFractionDigits: 0 })} %`, c: diff > 0 ? "text-forest" : diff < 0 ? "text-rose-700" : "text-ink-muted" };
  const inner = (
    <>
      <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{label}</p>
      <p className="mt-2 text-3xl text-forest tabular-nums [font-family:var(--font-headline)]">{value.toLocaleString("es-ES")}</p>
      <p className="mt-1 text-xs"><span className={`font-semibold ${delta.c}`}>{delta.t}</span> <span className="text-ink-muted">vs. periodo anterior ({prev.toLocaleString("es-ES")})</span></p>
      {hint && <p className="mt-1 text-xs text-ink-muted">{hint}</p>}
    </>
  );
  return href ? <Link href={href} className="card lift block p-5">{inner}</Link> : <div className="card p-5">{inner}</div>;
}

function BarList({ rows, mono }: { rows: { label: string; n: number }[]; mono?: boolean }) {
  if (rows.length === 0) return <p className="py-4 text-sm text-ink-muted">Todavía no hay datos en este periodo.</p>;
  const total = rows.reduce((a, b) => a + b.n, 0);
  const max = Math.max(...rows.map((r) => r.n));
  return (
    <ul className="space-y-2.5">
      {rows.map((r) => (
        <li key={r.label}>
          <div className="flex items-baseline justify-between gap-3 text-sm">
            <span className={`min-w-0 truncate ${mono ? "font-mono text-[12.5px]" : ""}`} title={r.label}>{r.label}</span>
            <span className="shrink-0 tabular-nums"><b>{r.n.toLocaleString("es-ES")}</b> <span className="text-xs text-ink-muted">{Math.round((r.n / total) * 100)} %</span></span>
          </div>
          <div className="mt-1 h-1.5 rounded-full bg-sand-200"><div className="h-1.5 rounded-full bg-forest" style={{ width: `${(r.n / max) * 100}%` }} /></div>
        </li>
      ))}
    </ul>
  );
}
