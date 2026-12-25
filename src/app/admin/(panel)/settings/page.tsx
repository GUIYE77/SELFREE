import { requirePermission } from "@/lib/auth/session";
import { getMedia } from "@/lib/media";
import { AdminPage, Badge, Box, F, Table } from "@/components/admin";
import { saveMedia } from "../../actions";

const INTEGRATIONS: [string, string[], string][] = [
  ["Sesiones de administración", ["AUTH_SECRET"], "Obligatorio en producción (≥ 32 caracteres)."],
  ["Administrador inicial", ["ADMIN_EMAIL", "ADMIN_PASSWORD"], "Crea el primer administrador al arrancar (contraseña ≥ 12 caracteres). Cambiarlas después no modifica un usuario existente."],
  ["URL pública (SEO, canónicas, sitemap)", ["SITE_URL"], "https://www.selfreelife.com"],
  ["Email (Brevo, Resend o SMTP)", ["BREVO_API_KEY", "EMAIL_FROM", "NOTIFY_EMAIL"], "Basta con una forma de envío: BREVO_API_KEY (recomendado en Railway), RESEND_API_KEY o SMTP_HOST/SMTP_USER/SMTP_PASS. Railway bloquea el SMTP en el plan Hobby. Sin envío, las solicitudes quedan «pending» y se reenvían desde el panel."],
  ["Amazon Associates (etiquetas)", ["AMAZON_ASSOCIATE_TAG_ES", "AMAZON_ASSOCIATE_TAG_US", "AMAZON_ASSOCIATE_TAG_CA", "AMAZON_ASSOCIATE_TAG_DE", "AMAZON_ASSOCIATE_TAG_FR", "AMAZON_ASSOCIATE_TAG_UK", "AMAZON_ASSOCIATE_TAG_AU", "AMAZON_ASSOCIATE_TAG_IE"], "Se añaden automáticamente a enlaces de Amazon."],
  ["Boletín: listas de Brevo", ["BREVO_LIST_ID_ES", "BREVO_LIST_ID_EN"], "Opcional. Añade cada suscriptor a la lista de su idioma (o BREVO_LIST_ID para todos)."],
  ["Boletín mensual automático", ["CRON_SECRET"], "La misma clave en Railway y en los secretos de GitHub (Actions). Sin ella no se envía el boletín."],
  ["Datos legales del titular", ["LEGAL_OWNER_NAME", "LEGAL_OWNER_ID", "LEGAL_OWNER_ADDRESS"], "Aparecen en el aviso legal y la política de privacidad."],
  ["Amazon PA-API (precios)", ["AMAZON_PAAPI_ACCESS_KEY", "AMAZON_PAAPI_SECRET_KEY"], "Para sincronizar precios y disponibilidad (ver docs/INTEGRATIONS.md)."],
  ["Postback de conversiones", ["AFFILIATE_POSTBACK_TOKEN"], "Token para /api/affiliate/postback."],
  ["Google Analytics 4", ["NEXT_PUBLIC_GA4_ID"], "Solo se carga tras consentimiento."],
  ["Plausible", ["NEXT_PUBLIC_PLAUSIBLE_DOMAIN"], "Alternativa a GA4."],
  ["Google AdSense", ["NEXT_PUBLIC_ADSENSE_CLIENT"], "Solo se carga tras consentimiento."],
  ["Stripe (productos propios)", ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET"], "Preparado para vender productos propios (no activo)."],
  ["Cloudflare Turnstile (antispam)", ["NEXT_PUBLIC_TURNSTILE_SITE_KEY", "TURNSTILE_SECRET_KEY"], "Opcional; ya hay campo trampa, tiempo mínimo y límite por IP."],
];

export default async function Settings({ searchParams }: { searchParams: Promise<{ saved?: string }> }) {
  await requirePermission("settings.view");
  const { saved } = await searchParams;
  const media = getMedia();
  return (
    <AdminPage title="Ajustes e integraciones" notice={saved ? "Guardado." : null}>
      <Box title="Estado de integraciones (variables de entorno)">
        <Table head={["Servicio", "Variables", "Estado", "Notas"]} rows={INTEGRATIONS.map(([name, vars, note]) => {
          const set = vars.filter((v) => !!process.env[v]);
          return [name, <code key="v" className="text-xs">{vars.join(", ")}</code>,
            set.length === vars.length ? <Badge key="s" tone="green">configurado</Badge> : set.length ? <Badge key="s" tone="amber">parcial</Badge> : <Badge key="s">sin configurar</Badge>, <span key="n" className="text-xs">{note}</span>];
        })} />
      </Box>
      <form action={saveMedia} className="mt-8">
        <Box title="Imágenes del sitio (fotografías con licencia)">
          <p className="mb-4 text-sm text-ink-muted">Si se deja vacío se muestra la ilustración de marca. Usa imágenes propias o con licencia comercial y añade el crédito si la licencia lo exige.</p>
          <div className="space-y-4">
            {(["hero", "energy", "water", "food", "housing"] as const).map((k) => (
              <div key={k} className="grid gap-3 sm:grid-cols-[120px_2fr_1fr_1fr] sm:items-end">
                <span className="label">{k}</span>
                <F label="URL" name={`${k}.url`} defaultValue={media[k]?.url} />
                <F label="Texto alternativo" name={`${k}.alt`} defaultValue={media[k]?.alt} />
                <F label="Crédito" name={`${k}.credit`} defaultValue={media[k]?.credit} />
              </div>
            ))}
          </div>
          <button className="btn-primary mt-6">Guardar imágenes</button>
        </Box>
      </form>
    </AdminPage>
  );
}
