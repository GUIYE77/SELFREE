# SELFREE — Plataforma internacional de autosuficiencia

> *Live freely. Be self-sufficient.* · Energía · Agua · Alimentación · Independencia

Plataforma web bilingüe (ES/EN) que ayuda a calcular, planificar y equipar una vida más autosuficiente: calculadora de 7 pasos con tres escenarios, catálogo de productos con afiliación, directorio de empresas con patrocinios, solicitudes de presupuesto con consentimiento explícito, blog SEO y panel de administración con roles.

## Puesta en marcha

Requisitos: Node.js ≥ 20.

```bash
npm install
```

```bash
cp .env.example .env.local
```

```bash
npm run db:seed
```

```bash
ADMIN_PASSWORD='una-contraseña-larga-segura' npm run admin:create -- tu@email.com "Tu nombre" admin
```

```bash
npm run dev
```

- Web: http://localhost:3000 (redirige a `/es` o `/en` según el navegador)
- Panel: http://localhost:3000/admin

Las migraciones se aplican solas al arrancar. Producción: `npm run build` y `npm start`.

## Primeros pasos tras instalar (importante)

1. **Cargar datos por país** (Admin → Datos por país). El proyecto **no incluye precios, salarios ni datos climáticos**: cada dato se introduce con su fuente, URL y fecha, marcado como *verificado* o *estimación*. Mientras falten, la calculadora pide al usuario sus propios valores y lo indica en el informe.
2. **Dar de alta empresas reales** (Admin → Empresas) o aprobar las solicitudes que lleguen desde «Para empresas». El directorio empieza vacío a propósito.
3. **Añadir enlaces de afiliación y precios** en los productos (solo de fuentes autorizadas; un precio sin fuente no se guarda).
4. **Completar los textos legales** (`src/lib/content/legal.ts`): los datos del titular están entre [corchetes].
5. **Configurar integraciones** (Admin → Ajustes muestra el estado): ver [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md).
6. **Subir fotografías con licencia** (Admin → Ajustes → Imágenes). Sin ellas se muestran ilustraciones vectoriales de marca.

## Scripts

| Script | Descripción |
|---|---|
| `npm run dev` / `build` / `start` | Desarrollo / compilación / producción |
| `npm test` | Tests del motor de cálculo y validación |
| `npm run typecheck` | Comprobación de tipos |
| `npm run db:seed` | Carga inicial idempotente (países, fichas genéricas, artículos) |
| `npm run db:generate` | Genera migración tras cambiar `src/lib/db/schema.ts` |
| `npm run db:backup` | Copia de seguridad en caliente de SQLite (programar con cron) |
| `npm run admin:create` | Crea o actualiza un usuario del panel |

## Documentación

- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) — arquitectura, módulos, modelo de datos, política de datos, seguridad y RGPD.
- [docs/INTEGRATIONS.md](docs/INTEGRATIONS.md) — credenciales y servicios externos necesarios, y qué está listo y qué falta.
