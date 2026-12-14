# Arquitectura de SELFREE

## Stack

- **Next.js 16 (App Router)** + React 19 + TypeScript. Renderizado en servidor (SEO) y *server actions* para formularios.
- **SQLite + Drizzle ORM** (`better-sqlite3`). Migraciones versionadas en `drizzle/`, aplicadas al arrancar.
- **Tailwind CSS 4** con tokens de marca en `src/app/globals.css`.
- Sin dependencias de terceros en el cliente salvo las que el usuario consienta (analítica/publicidad).

## Estructura

```
src/
  app/
    [lang]/                 Web pública por idioma (/es, /en)
      page.tsx              Inicio
      calculator/           Calculadora (Calculator.tsx pasos, Results.tsx informe)
      products/             Catálogo + ficha
      companies/            Directorio + ficha
      quote/                Solicitud de presupuesto
      blog/                 Guías + artículo (índice, fuentes, productos relacionados)
      hub/[area]/           Páginas de área (energía, agua, alimentación, vivienda)
      for-companies/        Captación de empresas y patrocinadores
      premium/              Productos propios (lista de espera)
      methodology|privacy|cookies|legal-notice/
    admin/                  Panel privado (login + (panel)/…)
    actions.ts              Server actions públicas (cálculo, presupuesto, empresas, boletín)
    admin/actions.ts        Server actions del panel (todas comprueban permisos)
    go/[id]/                Redirección de afiliado con registro de clic
    api/affiliate/postback  Webhook de conversiones
    api/health              Comprobación de salud
    sitemap.ts, robots.ts
  proxy.ts                  i18n (detección de idioma, rutas localizadas) y protección de /admin
  lib/
    calc/engine.ts          Motor de cálculo PURO (testeado en tests/)
    calc/params.ts          Claves de datos por país y supuestos de método
    calc/schema.ts          Validación (zod) de la entrada de la calculadora
    db/schema.ts            Modelo de datos
    i18n/                   Configuración de idiomas, rutas localizadas y diccionarios
    auth/                   Tokens JWT (jose), sesión, matriz de permisos
    data.ts                 Consultas de lectura
    security.ts             Hash de IP, limitador, antispam
    email.ts, affiliates.ts, markdown.ts, seo.ts, media.ts
scripts/                    seed, create-admin, backup
```

## Internacionalización

- Rutas con prefijo de idioma y **segmentos localizados**: `/es/calculadora` ↔ `/en/calculator`, `/es/empresas` ↔ `/en/companies`… (mapa en `src/lib/i18n/config.ts`). El proxy reescribe al segmento interno y redirige (308) las variantes no canónicas.
- Cada página emite `canonical` y `hreflang` (es, en, x-default). Los artículos enlazan sus traducciones mediante `translationKey`.
- Mercados: cada país tiene moneda, sistema de unidades, regiones y datos propios; los productos tienen `markets`; las empresas, países y regiones de servicio.
- Añadir un idioma: añadir el código en `LOCALES`, su diccionario (tipado contra `es.ts`) y sus segmentos en `ROUTES`.

## Política de datos («no inventar»)

| Tipo de valor | Dónde vive | Cómo se muestra |
|---|---|---|
| Datos de país (precios, salarios, clima, costes de equipos) | `countries.data` con `value`, `status` (verified/estimate), `source`, `sourceUrl`, `updatedAt` | Chip «Dato verificado» / «Estimación de referencia» + fuente |
| Datos del usuario | Entrada de la calculadora (`overrides`) | Chip «Tu dato»; prioridad sobre el país |
| Supuestos de método (coeficientes técnicos) | `settings.methodParams` | Lista «Supuestos del cálculo» en el informe |
| Dato inexistente | — | El concepto se excluye de los totales, se marca «Falta dato» y se enlaza al paso donde introducirlo |

- El *seed* no carga ningún dato económico. Las fichas de producto iniciales son **genéricas** (tipo de producto) sin marca, precio ni valoraciones.
- Un precio de producto exige fuente y fecha; un dato de país exige fuente. El panel rechaza lo contrario.
- El directorio de empresas empieza vacío.

## Calculadora

`calculate(input, countryData, regionData, params)` → tres escenarios (económico, equilibrado, completo) con inversión por área, gastos antes/después, ahorro, mantenimiento, amortización, ingreso neto recomendado, comparación con el salario medio, cobertura por recurso y global, dimensionado y avisos. Metodología pública en `/es/metodologia`.

Cada informe se guarda (`calc_results`) con un id compartible (`?r=…`), alimenta las estadísticas y puede adjuntarse a una solicitud de presupuesto. `recommendedKinds()` traduce el dimensionado en tipos de producto para la lista personalizada.

## Modelo de datos (resumen)

`users`, `audit_log` · `countries` (datos y regiones JSON) · `settings` · `products` · `companies` (patrocinio: none/featured/category/main con caducidad) · `company_applications` · `quote_requests` (consentimiento literal y fecha, hash de IP) · `quote_recipients` (estado por empresa: pending/sent/failed/contacted/won/lost) · `articles` (por idioma) · `clicks` · `conversions` · `events` · `calc_results` · `subscribers`.

**PostgreSQL**: el modelo es portable. Para migrar, cambiar `sqliteTable` por `pgTable` (drizzle-orm/pg-core), `src/lib/db/index.ts` al driver `postgres`/`pg` y `drizzle.config.ts` a `dialect: "postgresql"`. Las consultas usan el *query builder* de Drizzle (las pocas expresiones `sql\`…\`` de estadísticas usan funciones de fecha de SQLite y habría que adaptarlas).

## Seguridad

- Panel: contraseñas bcrypt (coste 12), sesión JWT HS256 en cookie `httpOnly`/`secure`/`SameSite=Lax` de 8 h; el proxy bloquea `/admin` sin sesión y **cada página y acción** vuelve a comprobar el permiso (`requirePermission`). Roles: admin, editor, sales. Límite de intentos de login por IP. Registro de auditoría de cambios.
- Formularios públicos: validación zod en servidor, campo trampa, tiempo mínimo, límite por IP, Cloudflare Turnstile opcional. Las *server actions* de Next verifican el origen (CSRF).
- Markdown de artículos: se descarta HTML crudo y se filtran esquemas de enlace.
- Cabeceras: `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`.
- El limitador es en memoria (por instancia): con varias instancias, sustituir por Redis/Upstash.

## RGPD

- Analítica y publicidad de terceros solo tras consentimiento (banner). La analítica propia (`events`, `clicks`) no usa cookies y guarda solo hashes de IP con sal.
- Las solicitudes de presupuesto guardan el **texto literal** del consentimiento con los nombres de las empresas elegidas y la fecha; solo se envían a esas empresas.
- Pendiente para producción: completar textos legales, procedimiento de ejercicio de derechos (exportar/borrar por email) y política de retención (purga programada).

## Copias de seguridad y despliegue

- SQLite necesita **disco persistente** (VPS, Fly.io con volumen, Railway, Render con disco). En plataformas *serverless* sin disco usar PostgreSQL.
- `npm run db:backup` hace una copia en caliente y conserva las últimas `BACKUP_KEEP` (14 por defecto). Programar a diario y copiar `backups/` fuera del servidor (S3/R2).
- `GET /api/health` para monitorización.
