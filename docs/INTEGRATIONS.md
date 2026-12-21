# Integraciones: qué está listo y qué credenciales hacen falta

El estado de cada integración se ve en **Admin → Ajustes e integraciones**. Todas las variables están en `.env.example`.

| Servicio | Estado en el código | Qué necesitas | Variables |
|---|---|---|---|
| Sesiones del panel | ✅ Listo | Un secreto aleatorio de ≥ 32 caracteres | `AUTH_SECRET` |
| URL pública / SEO | ✅ Listo | Dominio definitivo | `SITE_URL` |
| Email (solicitudes a empresas y resumen de cada formulario) | ✅ Listo (nodemailer, plantilla HTML con la marca en `src/lib/email-template.ts`). Cada presupuesto y cada solicitud de empresa envía un resumen a `NOTIFY_EMAIL` (por defecto selfreelife@gmail.com). Sin SMTP los envíos quedan *pending* y se reenvían desde el panel | Recomendado en Railway: API HTTPS de Brevo (cuenta gratuita, remitente selfreelife@gmail.com verificado). Alternativas: Resend o SMTP (Gmail con contraseña de aplicación; Railway solo permite SMTP en el plan Pro). Los correos se envían después de responder al usuario (`after()`), así el formulario nunca espera al servidor de correo | `BREVO_API_KEY` o `RESEND_API_KEY` o `SMTP_HOST`/`SMTP_PORT`/`SMTP_USER`/`SMTP_PASS`; además `EMAIL_FROM`, `NOTIFY_EMAIL` |
| Boletín (suscripción del pie de página) | ✅ Listo. Cada alta nueva: aviso a `NOTIFY_EMAIL`, correo de bienvenida en el idioma del suscriptor con enlace de baja (`/api/unsubscribe?t=…`, borra el registro) y, si hay lista configurada, alta en Brevo para enviar el boletín desde allí | Lista en Brevo (Contactos → Listas) | `BREVO_LIST_ID` o `BREVO_LIST_ID_ES` / `_EN` / `_DE` / `_FR` (opcional) |
| Boletín mensual (una guía al mes) | ✅ Listo. Plan de temporada en `src/lib/newsletter-plan.ts`; envío en `POST /api/cron/newsletter` (vista previa con GET, prueba con `?test=email&lang=es`). Lo lanza GitHub Actions (`.github/workflows/newsletter.yml`) los días 1–3 de cada mes; no repite a quien ya lo recibió | GitHub Actions | `CRON_SECRET` en Railway y en GitHub |
| Amazon Associates (enlaces) | ✅ Listo: `/go/[id]` añade la etiqueta del mercado a los enlaces de Amazon y registra el clic | Cuenta de Associates por mercado | `AMAZON_ASSOCIATE_TAG_ES`, `_US`, `_UK` (añadir más en `src/lib/affiliates.ts`) |
| Amazon España, Alemania, Francia, EE. UU., Canadá, Reino Unido, Irlanda y Australia (búsquedas y modelos por ficha) | ✅ Listo: cada ficha enlaza a búsquedas de amazon.es, amazon.de, amazon.fr, amazon.com, amazon.ca, amazon.co.uk, amazon.ie o amazon.com.au definidas en `src/lib/amazon.ts`, vía `/go/amazon` (elige la tienda según el país del visitante, registra el clic y añade la etiqueta) | Cuentas de Amazon Afiliados España (`…-21`), EE. UU. (`…-20`) Reino Unido (`…-21`) Australia (`…-22`) e Irlanda | `AMAZON_ASSOCIATE_TAG_ES`, `_US`, `_CA`, `_UK`, `_AU`, `_IE` |
| Estrellas y número de reseñas de Amazon | ⏳ No se muestran: el acuerdo de Amazon Associates solo permite mostrar valoraciones obtenidas por su API (Creators API, que sustituye a PA-API 5 en 2026), y Amazon solo da acceso a la API tras ventas cualificadas. Pendiente: credenciales de Creators API por país y el ASIN de cada modelo recomendado; con eso se muestran las estrellas leídas de la API y actualizadas a diario. | Credenciales Creators API (por país) |
| Amazon PA-API (precios y disponibilidad) | 🔌 Punto de conexión preparado (campos `externalId`=ASIN, `price`, `priceSource`, `priceUpdatedAt`); **falta el job de sincronización** | Acceso a PA-API 5 (requiere ventas cualificadas en Associates) | `AMAZON_PAAPI_ACCESS_KEY`, `AMAZON_PAAPI_SECRET_KEY` |
| Otras redes (Awin, CJ, Impact, tiendas) | ✅ Enlaces con `subid=sf{clickId}` + webhook de conversiones `/api/affiliate/postback` | Alta como afiliado; configurar el postback S2S de la red con el token | `AFFILIATE_POSTBACK_TOKEN` |
| Analítica | ✅ GA4 o Plausible, solo tras consentimiento. Además, analítica propia sin cookies en el panel | ID de medición | `NEXT_PUBLIC_GA4_ID` o `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` |
| Publicidad | ✅ Carga de AdSense tras consentimiento; espacios `SponsorSlot` discretos y etiquetados que priorizan patrocinadores propios | Cuenta AdSense aprobada | `NEXT_PUBLIC_ADSENSE_CLIENT` |
| Antispam | ✅ Campo trampa + tiempo mínimo + límite por IP; Turnstile opcional ya integrado | Claves de Cloudflare Turnstile | `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY` |
| Pagos (guías, planes, informes premium) | 🔌 Preparado: página Premium con lista de espera; **falta checkout y webhook** | Cuenta Stripe | `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET` |
| Datos de país | 🔌 Editor completo en el panel con fuente/estado/fecha; **sin importadores automáticos** | Elegir fuentes oficiales por país (ver abajo) | — |

## Postback de conversiones

```
GET|POST /api/affiliate/postback?token=…&network=awin&subid=sf123&amount=99.90&commission=4.50&currency=EUR&txid=ABC
```

`subid` es el que `/go/[id]` añade a la URL del comercio; así cada conversión se asocia al clic y al producto. Se consultan en Admin → Estadísticas.

## Fuentes recomendadas para los datos de país

| Dato | Fuentes |
|---|---|
| Producción solar por kWp | PVGIS (Comisión Europea, JRC) · NREL PVWatts (EE. UU.) |
| Precio de la electricidad | Eurostat (`nrg_pc_204`), reguladores nacionales, EIA (EE. UU.) |
| Precio del agua | Operadores y reguladores locales; asociaciones nacionales del agua |
| Salario neto, gasto en alimentación y coste de vida | Institutos nacionales de estadística, Eurostat (HBS), OCDE, BLS (EE. UU.) |
| Alquiler | Institutos de estadística, índices oficiales de vivienda |
| Precipitación | Servicios meteorológicos nacionales |
| Costes de equipos (€/kWp, €/kWh batería…) | Estudios de mercado publicados, asociaciones del sector, tarifas de distribuidores con acuerdo |

## Próximos pasos sugeridos

1. Cargar datos verificados para los mercados prioritarios (p. ej. España, México, EE. UU.).
2. Job programado de sincronización de precios PA-API / feeds de afiliados.
3. Checkout Stripe para productos propios y entrega del informe avanzado.
4. Confirmación del boletín por email (doble opt-in: el token ya se guarda en `subscribers`).
5. Exportación/borrado de datos personales desde el panel (derechos RGPD) y purga automática por retención.
6. Limitador distribuido (Redis) si se despliegan varias instancias.

## Programas de afiliación identificados para España (diciembre 2026)

Hay que darse de alta en cada uno; una vez aprobado, los enlaces se pegan en el panel
(Productos → Enlace de afiliado) y `/go/[id]` añade el identificador de clic. Comisiones
orientativas según fuentes públicas: confírmalas en la red antes de decidir.

| Programa | Red | Productos útiles | Comisión orientativa |
|---|---|---|---|
| Amazon Afiliados España | Amazon | Casi todo el catálogo | Variable por categoría |
| Leroy Merlin | Awin | Depósitos, bombas, riego, aislamiento, herramientas | 6 % (marca propia) |
| ManoMano | Awin (ID 17963) | Bricolaje, jardín, riego, bombas | Hasta 7 % (dato de Italia) |
| Brico Dépôt | Awin (ID 69488) | Bricolaje y construcción | Sin confirmar |
| EcoFlow | Awin / CJ | Estaciones portátiles, paneles plegables, baterías | ~5 % |
| Bluetti | Awin | Estaciones portátiles y baterías | Sin confirmar |
| Jackery | Impact | Estaciones portátiles y paneles | Desde 5 % |
| Anker SOLIX | Programa propio (UE) | Estaciones portátiles, balcón solar | Sin confirmar |
| ALLPOWERS | Awin | Estaciones portátiles | 6 %+ |
| Renogy | Programa propio | Paneles, reguladores, baterías | Sin confirmar |

Los modelos recomendados de cada ficha están en `src/lib/amazon.ts`, cada uno con su fuente.
