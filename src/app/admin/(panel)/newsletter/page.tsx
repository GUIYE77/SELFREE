import { desc, sql } from "drizzle-orm";
import { db, schema } from "@/lib/db";
import { requirePermission } from "@/lib/auth/session";
import { buildMonthly, currentPeriod } from "@/lib/newsletter-send";
import { guideForPeriod } from "@/lib/newsletter-plan";
import { AdminPage, Badge, Box, Stat, Table } from "@/components/admin";
import { deleteSubscriber } from "../../actions";

const LANG: Record<string, string> = { es: "Español", en: "Inglés", de: "Alemán", fr: "Francés" };
const nextPeriod = (p: string) => { const [y, m] = p.split("-").map(Number); return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`; };
const monthName = (p: string) => new Date(`${p}-15`).toLocaleDateString("es-ES", { month: "long", year: "numeric" });

export default async function Newsletter({ searchParams }: { searchParams: Promise<{ deleted?: string; lang?: string }> }) {
  await requirePermission("companies.manage");
  const { deleted, lang } = await searchParams;
  const subs = db.select().from(schema.subscribers).orderBy(desc(schema.subscribers.createdAt)).all();
  const byLang = Object.keys(LANG).map((l) => [l, subs.filter((s) => s.lang === l).length] as const);
  const sent = db.select({ period: schema.newsletterDeliveries.period, n: sql<number>`count(*)`, last: sql<number>`max(${schema.newsletterDeliveries.sentAt})` })
    .from(schema.newsletterDeliveries).groupBy(schema.newsletterDeliveries.period).orderBy(desc(schema.newsletterDeliveries.period)).limit(24).all();
  const cur = currentPeriod();
  const doneThisMonth = sent.find((s) => s.period === cur)?.n ?? 0;
  const next = doneThisMonth > 0 ? nextPeriod(cur) : cur;
  const pl = lang && LANG[lang] ? lang : "es";
  const preview = buildMonthly(next, pl);
  const cron = !!process.env.CRON_SECRET;
  return (
    <AdminPage title="Boletín" notice={deleted ? "Suscriptor eliminado." : null}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <Stat label="Suscriptores" value={subs.length} />
        {byLang.map(([l, n]) => <Stat key={l} label={LANG[l]} value={n} />)}
      </div>

      <Box title="Boletín mensual" className="mt-6">
        <ul className="space-y-1.5 text-sm">
          <li>Se envía solo el <b>día 1 de cada mes a las 10:00</b> (hora de España), con reintentos los días 2 y 3. Cada suscriptor recibe una guía de temporada en su idioma.</li>
          <li>Envío automático: {cron ? <Badge tone="green">activado</Badge> : <Badge tone="rose">falta CRON_SECRET</Badge>}</li>
          <li>Este mes ({monthName(cur)}): {doneThisMonth > 0 ? <>enviado a <b>{doneThisMonth}</b> {doneThisMonth === 1 ? "suscriptor" : "suscriptores"}</> : "aún no enviado"}.</li>
          <li>Próximo envío ({monthName(next)}): <b>{preview?.subject ?? guideForPeriod(next)}</b></li>
        </ul>
      </Box>

      {preview && (
        <Box title="Vista previa del próximo boletín" className="mt-6">
          <div className="mb-3 flex flex-wrap gap-2 text-sm">
            {Object.entries(LANG).map(([l, name]) => (
              <a key={l} href={`/admin/newsletter?lang=${l}`} className={`chip !px-3 !py-1 ${pl === l ? "bg-forest text-white" : "bg-white"}`}>{name}</a>
            ))}
          </div>
          <iframe title="Vista previa del boletín" srcDoc={preview.html} sandbox="" className="h-[640px] w-full rounded-xl border border-sand-200 bg-sand" />
        </Box>
      )}

      <Box title="Envíos anteriores" className="mt-6">
        <Table head={["Mes", "Guía", "Correos enviados", "Último envío"]} empty="Todavía no se ha enviado ningún boletín."
          rows={sent.map((s) => [monthName(s.period), guideForPeriod(s.period), s.n, new Date(Number(s.last) * (Number(s.last) < 1e12 ? 1000 : 1)).toLocaleString("es-ES")])} />
      </Box>

      <Box title="Suscriptores" className="mt-6">
        <Table head={["Email", "Idioma", "Fecha de alta", ""]} empty="Aún no hay suscriptores."
          rows={subs.map((s) => [
            s.email,
            LANG[s.lang] ?? s.lang,
            s.createdAt.toLocaleString("es-ES"),
            <form key="d" action={deleteSubscriber}>
              <input type="hidden" name="id" value={s.id} />
              <button className="text-xs font-semibold text-rose-700 hover:underline">Dar de baja</button>
            </form>,
          ])} />
        <p className="mt-3 text-xs text-ink-muted">«Dar de baja» lo borra de la web y de la lista de Brevo. Cada suscriptor también puede darse de baja con el enlace de los correos.</p>
      </Box>
    </AdminPage>
  );
}
