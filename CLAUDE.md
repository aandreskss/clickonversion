@AGENTS.md

# ClicKonversion — Claude Code Instructions

## Mission
Build a growth operating system to help ClicKonversion acquire its first 3 clients and reach $2,000 MRR.

## Current Phase
**Phase 9 — Marca v5 + SEO + CRM WhatsApp pages** 🚧 En progreso

Identidad visual v5 completa (ONV isotipo). SyncLead con suscripciones PayPal reales. CV de Arnaldo en `/about/arnaldo`. CV de Yoli en `/about/yoli` (diseño propio `yo-*`, poses con fondo transparente, SEO + JSON-LD Person). CV de Abisai en `/about/abisai` (diseño propio `ab-*`, hero marino oscuro, casos Meta Ads, SEO + JSON-LD Person). Tarjetas del equipo completas con datos y fotos reales. Audit de seguridad completo (Next.js 16.4.5, CSP, bcrypt, admin role check, JSON-LD sanitizado). SEO técnico completo (OG image dinámica, apple-icon, manifest PWA, sitemap, robots). i18n standards aplicados. Páginas de servicios en español con CTAs WhatsApp y sección de servicios relacionados. 3 páginas dedicadas CRM WhatsApp (Callbell, Kommo, Manychat) con diseño brand v4 y navbar "CRM WhatsApp" dropdown. 7 páginas únicas de servicio (SEO, SEO local, Meta Ads, Google Ads, API de conversiones, Agentes IA, WhatsApp Business) con diseño propio `svc-*`, JSON-LD completo y 43/43 tests Playwright.

**SEO Fase 1 completa (2026-11-26):** Estrategia 3 pilares implementada — SEO orgánico · Meta/Google Ads · Automatización IA WhatsApp. Homepage, servicios, navbar y sitemap reestructurados para que Google entienda el foco. 8 posts de blog publicados con internal linking a servicios. Deployed.

---

## Build Roadmap

| Fase | Nombre | Estado | Descripción |
|------|--------|--------|-------------|
| 0 | Marketing + CRM | ✅ Completa | Site live, CRM lead capture, audit form, pipeline |
| 2 | Homepage | ✅ Completa | 10 secciones, design system, logos, servicios |
| 3 | Catálogo + Pagos | ✅ Completa | Stripe + PayPal, carrito, checkout, webhooks idempotentes |
| 4 | Reservas y Onboarding | ✅ Completa | Cal.com, booking rights, formularios pre-brief, email bilingüe |
| 5 | Portal de Clientes | ✅ Completa | Auth, dashboard, requests, documentos, billing, settings, RLS |
| 6 | Panel Administrativo | ✅ Completa | Dashboard métricas, cola de trabajo, especialistas, comercial, pagos, analítica |
| 7 | Apps, QA y Lanzamiento | ✅ Completa | /apps catálogo, SyncLead landing+waitlist, Playwright E2E, SEO, docs ops |
| 8 | Rediseño Marketing v3 + Checkout + Admin | ✅ Completa | Design system v3, 6 páginas rediseñadas, checkout PayPal Orders, lista facturas admin |
| 9 | Marca v5 + SEO + Seguridad | 🚧 En progreso | Identidad v5 (ONV isotipo), favicon/icons actualizados, SEO técnico completo, audit seguridad, i18n standards |

---

## Fase 9 — Marca v5 + SEO + Seguridad 🚧 En progreso

Reemplaza el design system v3 (cream/cobalt/lime) en la capa de marketing. Admin, portal y CRM no cambian. Brand manual v5 con isotipo ONV en `/public/brand/`. Ver sección "Pendiente Fase 9 ✅ Completado" para el resumen de lo hecho.

### Identidad visual v5

- **Isotipo:** ONV (O = click/inicio, N = conexión, V = crecimiento/check) — forma orgánica continua, NO el símbolo CK anterior. SVGs oficiales en `/public/brand/clickonversion-isotipo-*.svg`.
- **Combinaciones aprobadas:** Naranja/marino (primaria), marino/crema, marino/lavanda, marino/menta, crema/índigo. NUNCA ONV sobre fondo naranja.
- **Paleta:** marino `#010E25`, naranja `#FE5C02`, naranja profundo `#C94400` (texto pequeño/enlaces), crema `#FFF8F0`, índigo `#5142EB`, pasteles de servicio: lavanda IA `#E4DEFF`, celeste SEO `#D6EBFF`, durazno Ads `#FFDCC7`, menta Chat `#D3F2E3`, pizarra `#5A6178`.
- **Tipografía:** Outfit (voz, `--font-outfit`), Caveat (notas a mano, `--font-caveat`), JetBrains Mono (etiquetas).
- **CSS de marca:** `src/app/brand.css` — clases `.ck-*`. Importado en `src/app/layout.tsx`.

### Logos oficiales (SVG)

Los logos y el isotipo son SVG vectoriales en `/public/brand/`. **No editar `logo-wordmark.tsx` para cambiar colores — usar los archivos SVG correctos.**

**`src/components/ui/logo-wordmark.tsx`** — componente wrapper:
- `LogoWordmark` — prop `size`: `sm`(22px) | `md`(28px) | `lg`(36px) | `xl`(48px); prop `tone`: `"light"` → `logo-color.svg` (sobre crema), `"dark"` → `logo-blanco.svg` (sobre marino).
- `LogoSymbol` — prop `size` (ancho en px); prop `inverted`: `false` → `isotipo-naranja.svg`, `true` → `isotipo-blanco.svg`.

**Archivos disponibles en `/public/brand/`:**

| Archivo | Uso |
|---------|-----|
| `clickonversion-logo-color.svg` | Logo principal sobre fondos claros (navbar, checkout) |
| `clickonversion-logo-blanco.svg` | Logo sobre fondos oscuros (footer marino) |
| `clickonversion-logo-crema.svg` | Logo sobre fondos muy oscuros cuando se quiere calidez |
| `clickonversion-logo-monocromo-marino.svg` | Logo monocromo marino (impresión, etc.) |
| `clickonversion-isotipo-naranja.svg` | Isotipo naranja (hero, fondos claros) |
| `clickonversion-isotipo-blanco.svg` | Isotipo blanco (widget WA, círculos naranja) |
| `clickonversion-isotipo-marino.svg` | Isotipo marino |
| `clickonversion-isotipo-crema.svg` | Isotipo crema |
| `clickonversion-logo-largo-color.svg` | Versión extendida con lema |
| `clickonversion-logo-largo-blanco.svg` | Versión extendida sobre oscuro |

### Componentes de marca

**`src/components/brand/`:**
- `hero-scene.tsx` — Escena 3D del hero con video + flotantes. Mobile: `zoom: 0.72` en `.ck-scene-wrap` (preserva 3D). Clases `ck-float-years` y `ck-float-chat` para los elementos reducidos en mobile.
- `value-cube.tsx` — Cubo 3D con valores (animación continua, sin pausa en hover).
- `marquee-bands.tsx` — Bandas de texto en loop.
- `team-grid.tsx` — Grid del equipo (datos en `src/data/team.ts`).
- `pricing-packages.tsx` — 3 planes hardcodeados + `PackageBuilder` (arma tu paquete con descuento por volumen sobre `SERVICES`).
- `projects-grid.tsx`, `blog-list.tsx`, `articles/*` — Portfolio y blog.
- `service-rows.tsx` — Visualizaciones de servicios en `/servicios`.
- `service-detail-layout.tsx` — Layout genérico v4 (ya no lo usan las páginas CRM; quedó sin importadores). No borrar.

**`src/components/brand/svc/`** — Páginas únicas de servicio (SEO, Local SEO, Meta Ads, Google Ads, CAPI, IA, WhatsApp):
- `svc.css` — Estilos propios (`sv-*` compartido + prefijos por página: `seo-`, `ls-`, `ma-`, `ga-`, `capi-`, `ai-`, `wa-`). No toca `brand.css`.
- `svc-shared.tsx` — Piezas compartidas: `SvcJsonLd` (Service + FAQPage + BreadcrumbList), `SvcFaq` (acordeón `<details>`), `SvcPrices` (4 variantes), `SvcCrossLinks`, `SvcCta`.
- `seo-page.tsx`, `local-seo-page.tsx`, `meta-ads-page.tsx`, `google-ads-page.tsx`, `capi-page.tsx`, `ai-agents-page.tsx`, `whatsapp-business-page.tsx` — una por servicio, ángulo y visual únicos.

Cada página emite JSON-LD `Service` + `FAQPage` + `BreadcrumbList`. Mobile: `scroll-snap` en carruseles, CTAs a full-width en `.sv-ctas`. Referencia visual en `docs/handoff/paginas-servicios/capturas/`. Test suite: `src/e2e/svc-pages.spec.ts` (43 tests).

**`src/components/brand/crm/`** — Páginas dedicadas Callbell, Kommo, Manychat:
- `crm.css` — Estilos propios (prefijos `crm-`, `cb-`, `km-`, `mc-`). Se importa desde `crm-shared.tsx`, no toca `brand.css`.
- `crm-shared.tsx` — Piezas compartidas: `CrmBreadcrumb`, `CrmJsonLd`, `CrmFaq` (acordeón `<details>`), `CrmPlans` (3 variantes: `tickets` / `columns` / `stack`), `CrmCrossLinks`. Los planes leen `service.es.plans` de `src/data/services.ts` — una sola fuente de verdad.
- `callbell-page.tsx` — Ángulo: "todo el equipo atendiendo un solo WhatsApp". Color: menta `#D3F2E3`. Planes variante `tickets`.
- `kommo-page.tsx` — Ángulo: "del anuncio al cierre". Color: marino `#010E25` + celeste `#D6EBFF`. Planes variante `columns`.
- `manychat-page.tsx` — Ángulo: "comentario → DM automático". Color: durazno `#FFDCC7` + lavanda `#E4DEFF`. Planes variante `stack`.

Cada página emite JSON-LD `Service` + `FAQPage` + `BreadcrumbList`. Mobile: carruseles con `scroll-snap`, botones a full-width, `prefers-reduced-motion` respetado. Referencia visual en `docs/handoff/paginas-crm/capturas/`.

### Precios de los paquetes (hardcodeados)

| Plan | Precio | Setup | Descripción |
|------|--------|-------|-------------|
| Arranque | $390 pago único | Sin mensualidad | Landing + Píxel Meta + Conversiones Google + Google Business + WhatsApp |
| Crecimiento | $590/mes | $150 único | Meta Ads + SEO local + Medición + WhatsApp CRM + Reporte semanal |
| Escala | $1.190/mes | $350 único | Todo Crecimiento + Google Ads + Agente IA + SEO técnico + 2 artículos/mes + Reunión mensual |

### WhatsApp Widget

`src/components/marketing/whatsapp-widget.tsx`:
- Se abre automáticamente **5 segundos** después de la primera visita.
- Si el usuario cierra el popup, se guarda `ck_wa_dismissed = "1"` en `localStorage` → nunca más se abre solo (el botón flotante siempre funciona).

### Navbar (v4 — actualizado)

`src/components/marketing/navbar.tsx`:
- `maxWidth: 1480px` — ampliado para que todos los items quepan en una línea.
- **Servicios dropdown** (`ServiciosMenu`) — muestra los 7 servicios principales (SEO, SEO Local, Meta Ads, Google Ads, API de Conversiones, Agentes IA, WhatsApp Business) + enlace "Ver todos los servicios →". Se activa on hover.
- **CRM WhatsApp dropdown** (`WhatsappCrmMenu`) — muestra Callbell, Kommo y Manychat; se activa on hover igual que `AppsMenu`. El trigger usa `<Link href="/servicios">` (no `<button>`) para respetar los estilos `.ck-navlink`. Iconos SVG ilustrativos (no emojis): burbuja con dos agentes (Callbell), barras de pipeline (Kommo), flujo ramificado (Manychat).
- **Apps dropdown** (`AppsMenu`) — muestra SyncLead.
- Hamburger visible desde `≤1024px`.
- En `≤1360px` los navlinks reducen a `padding: 11px; font-size: 15.5px`.
- En `≤1200px` los navlinks reducen a `padding: 9px; font-size: 15px`.
- En `≤1480px` el indicador "en línea" se oculta.
- CTA "Hablemos →" oculto en mobile con `display: none !important`.

### Páginas marketing (v4)

| Ruta | Estado |
|------|--------|
| `/` | ✅ Rediseñada v4 |
| `/servicios` | ✅ Rediseñada v4 con ServiceRows |
| `/servicios/seo` | ✅ Página única `svc/seo-page.tsx` — acento celeste `#D6EBFF` |
| `/servicios/local-seo` | ✅ Página única `svc/local-seo-page.tsx` — acento menta `#D3F2E3` |
| `/servicios/meta-ads` | ✅ Página única `svc/meta-ads-page.tsx` — acento durazno `#FFDCC7` |
| `/servicios/google-ads` | ✅ Página única `svc/google-ads-page.tsx` — acento durazno + marino |
| `/servicios/configuracion-api-de-conversiones` | ✅ Página única `svc/capi-page.tsx` — acento lavanda `#E4DEFF` |
| `/servicios/ai-agents` | ✅ Página única `svc/ai-agents-page.tsx` — acento lavanda `#E4DEFF` |
| `/servicios/whatsapp-business` | ✅ Página única `svc/whatsapp-business-page.tsx` — acento menta `#D3F2E3` |
| `/servicios/[slug]` | ✅ Brand v4 (cream bg, ck-* classes). Tags color por categoría. Proceso en navy. Hero → Incluye → Proceso → Planes → FAQ → Relacionados |
| `/servicios/callbell` | ✅ Página dedicada brand v4 (acento mint `#D3F2E3`) |
| `/servicios/kommo` | ✅ Página dedicada brand v4 (acento lavanda `#E4DEFF`) |
| `/servicios/manychat` | ✅ Página dedicada brand v4 (acento peach `#FFDCC7`) |
| `/pricing` | ✅ Paquetes hardcodeados + PackageBuilder |
| `/about` | ✅ Rediseñada v4 |
| `/about/arnaldo` | ✅ CV personal — diseño propio `cv-*`, SEO + JSON-LD Person |
| `/about/yoli` | ✅ CV personal — diseño propio `yo-*`, poses transparentes, SEO + JSON-LD Person, CSS en `src/components/brand/yoli/yoli.css` |
| `/about/abisai` | ✅ CV personal — diseño propio `ab-*`, hero marino, casos Meta Ads, SEO + JSON-LD Person, CSS en `src/components/brand/abisai/abisai.css` |
| `/projects` | ✅ Grid filtrable + páginas de caso individuales + galería |
| `/projects/[slug]` | ✅ Página de caso por proyecto con galería desktop/mobile |
| `/blog` | ✅ Nueva |
| `/blog/[slug]` | ✅ Nueva |
| `/apps` | ✅ Rediseñada con SyncLead destacado |
| `/apps/synclead` | ✅ Landing con suscripciones PayPal reales |
| `/apps/synclead/gracias` | ✅ Confirmación de suscripción |

### Portafolio — `/projects`

**Datos:** `src/data/portfolio.ts` — array `PROJECTS` (8 proyectos).
**Galería:** `src/data/portfolio-gallery.ts` — capturas adicionales por proyecto.
**Capturas:** `/public/portfolio/<slug>/` — `d1-hero.webp` (desktop) y `m1-hero.webp` (mobile). Si `shots: null`, se muestra portada de marca con color.

**Proyectos actuales (8):**

| Slug | Nombre | Estado |
|------|--------|--------|
| `savaya` | Savaya · tienda en línea | En línea |
| `hacienda-los-bucaros` | Hacienda Hotel Los Búcaros | En aprobación |
| `dr-follicle-solutions` | Dr. Follicle Solutions | — |
| `score-music-finance-pro` | SCORE Music Finance Pro | — |
| `zoe-catalogo` | Zoe Catálogo | — |
| `medallo-futbol-club` | Medallo Fútbol Club | — |
| `design-by-bc` | Design by BC | — |
| `clickonversion` | ClicKonversion | — |

**Componentes:**
- `src/components/brand/projects-grid.tsx` — grid filtrable por categoría (`web` / `ecommerce` / `plataforma`), Client Component
- `src/components/brand/portfolio-media.tsx` — `ProjectMedia`, `StatusTag`, `hostOf`, `CATEGORY_LABEL`
- `src/components/brand/project-gallery.tsx` — `ProjectGallery` con capturas desktop y mobile
- `src/app/(marketing)/projects/[slug]/page.tsx` — Server Component estático (`dynamicParams = false`), genera rutas en build, metadata + JSON-LD por proyecto

**Para agregar un proyecto:** añadir entrada en `PROJECTS` en `portfolio.ts`, subir capturas a `/public/portfolio/<slug>/`, y si hay galería extendida agregar en `portfolio-gallery.ts`.

### SyncLead — Suscripciones PayPal reales

`src/components/apps/synclead-pricing.tsx` + `src/components/apps/synclead-actions.ts`:
- 3 planes × 2 períodos (mensual/anual) = 6 planes PayPal reales.
- El precio lo fija el plan en PayPal, no el frontend.
- `scripts/create-synclead-paypal-plans.mjs` — crea el producto y los 6 planes en PayPal (ejecutar una sola vez en producción).
- Env vars requeridas: `PAYPAL_PLAN_SYNCLEAD_INICIAL_MENSUAL`, `PAYPAL_PLAN_SYNCLEAD_INICIAL_ANUAL`, `PAYPAL_PLAN_SYNCLEAD_EQUIPO_MENSUAL`, `PAYPAL_PLAN_SYNCLEAD_EQUIPO_ANUAL`, `PAYPAL_PLAN_SYNCLEAD_AGENCIA_MENSUAL`, `PAYPAL_PLAN_SYNCLEAD_AGENCIA_ANUAL`.

**SyncLead features:**
- Real-time lead sync from Meta Ads ✅
- Visual pipeline (kanban) ✅
- WhatsApp Business integrated ✅
- AI agents (multi-LLM: Claude/GPT/Gemini/DeepSeek/Groq) ✅
- Automatic lead qualification ✅
- Meta CAPI (Purchase events) ✅
- Team collaboration with roles ✅
- CSV import with deduplication ✅

### Pendiente Fase 9

#### Contenido
- Reseñas y casos de éxito reales
- Más artículos de blog (target: 2/mes) — clusters pendientes: Google Ads, GEO/AEO, tracking, comparativas
- Crear servicio `ad-creatives` en `services.ts` (referenciado en `/servicios` pero sin página de detalle)

#### Configuración Vercel (env vars pendientes)
- `NEXT_PUBLIC_WHATSAPP_NUMBER` — número WA sin + ni espacios
- Verificar que `NEXT_PUBLIC_SITE_URL=https://www.clickonversion.com` esté configurado

#### SEO pendiente
- **Google Business Profile** — crear perfil Valencia, Carabobo (señal geográfica crítica para SEO local VE)
- **GSC submit** — enviar `https://www.clickonversion.com/sitemap.xml` + solicitar indexación de las 8 páginas pilares
- **OG images por página** — actualmente todas usan la misma imagen genérica (`/opengraph-image`). Crear OG images específicas por página clave cuando haya screenshots
- **sameAs social profiles** — agregar Instagram, Facebook, Google Business Profile en Organization schema de `layout.tsx` cuando estén verificados
- **`twitter.site`** — agregar el handle en root `layout.tsx` metadata cuando haya cuenta Twitter/X
- **Más FAQs** en páginas clave: `ai-seo`, `local-seo`, `whatsapp-business`
- **Schema LocalBusiness/Organization** en `/about`
- **Article schema** en posts de blog
- **Señales geográficas** Venezuela/Valencia más explícitas en hero y páginas de servicios

#### Seguridad pendiente
- **Rate limiting persistente** — el limiter actual es en memoria por instancia serverless (suficiente para volumen actual). Escalar a **Vercel KV (Upstash Redis)** cuando el tráfico crezca

#### ✅ Completado en esta fase
- **Página de Yoli** — `/about/yoli` estática; secciones (hero, banda, sobre mí, hoy, trayectoria, lo que hago, formación, herramientas, detrás, CTA); poses con fondo transparente (`pose-arriba.webp`, etc.); `Isotipo` component en hero bg; CSS propio en `src/components/brand/yoli/yoli.css` (prefijo `yo-`); SEO + JSON-LD Person/BreadcrumbList; tarjeta con `pose-brazos-sonrisa.webp`; `/about/yoli` en sitemap
- **Página de Abisai** — `/about/abisai` estática; secciones (hero marino + dot bg, ticker durazno, sobre mí, hoy, resultados Meta Ads, lo que hago, de la calle, familia, polas, CTA); CSS propio en `src/components/brand/abisai/abisai.css` (prefijo `ab-`); SEO + JSON-LD Person/BreadcrumbList; tarjeta en `src/data/team.ts` con datos y foto reales; `/about/abisai` en sitemap
- Favicon + app icons actualizados a identidad v5 usando kit oficial (`01_naranja_marino`)
- i18n standards: todos los discriminadores `"único"/"mensual"` → `"one-time"/"monthly"` en 6 archivos
- Audit de seguridad: CSP headers, Next.js 16.4.5, JSON-LD sanitizado, admin role check
- SEO técnico: OG image dinámica 1200×630, apple-icon, manifest PWA, sitemap completo, robots.txt, JSON-LD en todas las páginas clave
- **Páginas de servicio en español** — `/servicios/[slug]` usa `service.es` en lugar de `service.en`; locale `es_419`; CTAs WhatsApp contextuales; sección "Servicios relacionados" computada con `getServicesByCategory()`
- **3 páginas CRM WhatsApp** — `/servicios/callbell`, `/servicios/kommo`, `/servicios/manychat`; rutas estáticas que sobreescriben el `[slug]` dinámico; componentes en `src/components/brand/crm/`; diseño único por página (ángulo, color, secciones, variante de planes); 33/33 tests Playwright pasan
- **Navbar "CRM WhatsApp" dropdown** — `WhatsappCrmMenu` con Callbell, Kommo, Manychat; navbar ampliado a `maxWidth: 1480px`; burger a `≤1024px`; iconos SVG ilustrativos (no emojis)
- **Manychat** agregado como nuevo servicio en `src/data/services.ts` (categoría `automation`); plan Enterprise/Personalizado incluido en `en` y `es`
- **Test suite CRM** — `src/e2e/crm-pages.spec.ts`: sin scroll horizontal a 5 viewports, precios visibles, FAQ abre
- **SEO Fase 1 — Estrategia 3 pilares (2026-11-26):** Auditoria SEO → cero indexación → estrategia "Option B": foco en SEO orgánico · Meta/Google Ads · Automatización IA WhatsApp. Implementado:
  - `src/app/layout.tsx` — Organization JSON-LD y metadata root en español (`es_419`), keywords y `serviceType`/`knowsAbout` centrados en 3 pilares
  - `src/data/blog.ts` — campo `relatedService: { slug, name, desc }` añadido a `BlogPost`; todos los 8 posts publicados (`published: true`) con servicio relacionado mapeado
  - `src/app/(marketing)/blog/[slug]/page.tsx` — fix crítico: "Sigue leyendo" cards apuntaban a `/blog` en vez de `/blog/${p.slug}`; sidebar CTA dinámico por categoría; bloque "Servicio relacionado" al final del artículo; BlogPosting JSON-LD con `about` al servicio
  - `src/app/(marketing)/page.tsx` — H1 cambiado a "Más clientes con SEO, Ads y agentes de IA." (keywords explícitas); subtítulo incluye "Agencia de marketing digital desde Valencia, Venezuela"; SERVICES array con `href` y `primary`; 3 cards primarios (SEO/Ads/IA) con altura 440px y badge "ESPECIALIDAD"
  - `src/app/(marketing)/servicios/page.tsx` — sección "Nuestras especialidades" (navy) con 3 tarjetas de pilares antes del bloque principal
  - `src/components/marketing/navbar.tsx` — "CRM WhatsApp" → "IA + WhatsApp"; dropdown prioriza Agentes IA + WhatsApp Business, luego herramientas CRM
  - `src/app/sitemap.ts` — servicios pilares (`seo`, `local-seo`, `technical-seo`, `meta-ads`, `google-ads`, `tiktok-ads`, `ai-agents`, `whatsapp-business`) en priority 0.9; secundarios en 0.6
- **SEO Fase 1.5 — Indexación y URLs en español (2026-11-30):** Diagnóstico GSC: 220 impresiones/3 meses, 0 clics; las 22 páginas de servicio en "Descubierta: sin indexar"; 69% de impresiones en `/blog/api-de-conversiones-meta`. Cambios:
  - Rutas `/services/**` → `/servicios/**` (carpeta `src/app/(marketing)/servicios/`). Redirecciones 308 permanentes en `next.config.ts` (`/services` y `/services/:path*`). Navbar, footer, artículos, sitemap, robots, canonicals, JSON-LD y tests actualizados
  - Títulos sin marca duplicada (el template raíz `%s | ClicKonversion` ya la agrega — no repetir el sufijo en `title`)
  - Bloque CTA final de servicios (`homepage-cta.tsx`) traducido al español
  - Noindex en `/portal/**` (nuevo `src/app/(portal)/portal/layout.tsx`), `/app/**` (metadata en `(app)/layout.tsx`) y header `X-Robots-Tag` para `/portal`, `/app`, `/admin`, `/login`. Quitados de `disallow` en robots para que Google lea el noindex
  - `/terms` y `/privacy` → `noindex, follow` y fuera del sitemap. Eliminado el `canonical` raíz de `layout.tsx` (hacía que páginas sin canonical propio apuntaran a la home)
  - Blog: `relatedService.href` opcional; los posts con `analytics-tracking` y `web-development` (sin página propia → 404) ahora enlazan a `/servicios#tracking` y `/servicios#dev`. Post CAPI enlaza a `/servicios/meta-ads` y `/servicios/google-ads`
  - Home: tarjeta WhatsApp enlaza a `/servicios/whatsapp-business`
  - Nueva página `/servicios/configuracion-api-de-conversiones` (categoría `paid-media`): píxel + CAPI de Meta, conversiones Google Ads/GA4, píxel TikTok. **Precios provisionales** ($150 Meta / $290 Multicanal / desde $490 Avanzado) — revisar con Arnaldo. Enlazada desde home (tarjeta TRACKING), hub `/servicios#tracking`, footer, posts CAPI y TikTok, y relacionados de Meta/Google/TikTok Ads. Prioridad 0.9 en sitemap
  - `ServiceContent.seoTitle` opcional: reemplaza el `<title>` cuando "name — tagline" pasa de ~60 caracteres
- **Cluster de medición (2026-11-30):** 4 artículos nuevos `[TRACKING]` enlazados a `/servicios/configuracion-api-de-conversiones`: `conversiones-offline-meta`, `api-conversiones-shopify-woocommerce`, `conversiones-mejoradas-google-ads`, `meta-no-registra-conversiones`. Post `api-de-conversiones-meta` ampliado (3 formas de instalar, calidad de coincidencia, ventas fuera de la web) con `updated`.
  - Blog multilenguaje: `BlogPost.lang` (`"es"` por defecto | `"pt-BR"`), `translations` (hreflang) y `updated` (dateModified / lastmod). Posts no españoles se ocultan del índice y de "Sigue leyendo"; la plantilla usa el mapa `UI` por idioma. Primera traducción: `/blog/api-de-conversoes-meta` (pt-BR) — mantener sincronizada con la versión en español
- **Limpieza de calidad (2026-11-30):** `/resources` (todo "Próximamente") → 308 a `/blog` y fuera del footer; `/catalog` (catálogo viejo duplicado) → 308 a `/pricing`; `/book` y `/audit` (legacy en inglés) con `noindex, follow` y fuera del sitemap. CTAs de `/servicios/[slug]` ya no van a `/audit`: hero "Cotizar por WhatsApp" + "Ver planes y precios" (`#planes`), botón "Comenzar" de cada plan abre WhatsApp con el plan, y `homepage-cta.tsx` lleva a WhatsApp y `/pricing`
- **Rediseño páginas de servicio `/servicios/[slug]` (2026-11-26):** Template reescrito completo al brand v4 (`ck-*`). Antes: fondo negro `#010E25`, clases Tailwind dark, `container-wide`. Ahora: fondo crema, `ck-wrap`/`ck-section`/`ck-btn`/`ck-plan`/`ck-tag`/`ck-check`. Tags de color por categoría: `[SEO]` sky `#D6EBFF`, `[IA]` lavanda `#E4DEFF`, `[ADS]` durazno `#FFDCC7`. Sección proceso en navy para contraste. Las 3 páginas CRM estáticas (callbell/kommo/manychat) **no se modificaron**. Mapa de accent en `ACCENT` record al tope del archivo.
- **7 páginas únicas de servicio (2026-11-30):** Rutas estáticas con prioridad sobre `[slug]`. Componentes en `src/components/brand/svc/` con CSS propio `svc.css`. Cada página tiene ángulo, visual, secciones, precios y FAQ únicos. Navbar actualizado con `ServiciosMenu` dropdown que enlaza las 7 páginas. 43/43 tests Playwright pasan (`src/e2e/svc-pages.spec.ts`): scroll horizontal, CTAs hero móvil, FAQ acordeón, enlaces internos. Referencia visual en `docs/handoff/paginas-servicios/capturas/`.

---

## Fase 8 — Rediseño Marketing v3 + Checkout + Mejoras Admin ✅

### Design System v3 (Marketing)

**Paleta marketing (tokens en `@theme` de `globals.css`):**
| Token | Valor | Uso |
|-------|-------|-----|
| `--color-cream` | `#F7F5EF` | Background marketing |
| `--color-ink` | `#202124` | Texto principal |
| `--color-muted-ink` | `#5F6368` | Texto secundario |
| `--color-cobalt` | `#345CFF` | Acento primario, hovers, footer bg |
| `--color-lime` | `#D9FA62` | Accent de alto contraste, pill ON, carrito |
| `--color-lavender` | `#E9E4FF` | Hover nav, pills activos |
| `--color-spark` | `#FF6B2C` | Chispas del logo, highlights cálidos |
| `--color-line` | `#E2DED3` | Bordes suaves en fondo cream |

**Tipografía marketing:**
- General Sans — via `@import url("https://api.fontshare.com/v2/css?f[]=general-sans@400,500,600,700&display=swap")` en `globals.css` ANTES de `@import "tailwindcss"`. Var: `--font-mk-sans`
- Instrument Serif — via `next/font/google` en `layout.tsx`. Var: `--font-mk-serif` (alias `--font-instrument-serif`)
- JetBrains Mono — via `next/font/google` en `layout.tsx`. Var: `--font-mk-mono` (alias `--font-jetbrains-mono`)

**IMPORTANTE:** Fontshare no es compatible con `next/font`. Se carga siempre vía CSS `@import` en `globals.css`.

### Logos (v4 — SVG oficiales)

**`src/components/ui/logo-wordmark.tsx`** — wrapper de los SVG de marca:
- `LogoWordmark`: prop `size` (`sm`/`md`/`lg`/`xl`) y prop `tone` (`"light"` → logo-color.svg, `"dark"` → logo-blanco.svg).
- `LogoSymbol`: prop `size` (ancho px) e `inverted` (false → naranja, true → blanco).
- Todos los SVG están en `/public/brand/` — ver sección Fase 9 para el inventario completo.

**`src/components/ui/logo-key.tsx`** — Isotipo legacy "c!" (tecla) — solo admin/portal.

### Componentes marketing nuevos/actualizados

**`src/components/marketing/navbar.tsx`** — v4 (actualizado):
- Sticky, crema bg `#FFF8F0`, borde marino suave. `maxWidth: 1480px`.
- Dropdowns: `AppsMenu` (SyncLead) y `WhatsappCrmMenu` (Callbell / Kommo / Manychat).
- Hamburger visible desde `≤1024px`. Nav links se ocultan a `≤1024px`, reducen tamaño a `≤1360px` y `≤1200px`.
- CTA "Hablemos →" oculto en mobile (`display: none !important`).
- Menú mobile desplegable con links + botones WhatsApp.

**`src/components/marketing/footer.tsx`** — v4:
- Navy bg `#010E25`, margin 16px, border-radius 40px (floating footer).
- Logo blanco (`tone="dark"`), 2 columnas: SERVICIOS / ESTUDIO.
- CTA WhatsApp y texto Caveat.

**`src/components/marketing/cart-bar.tsx`** — Barra sticky inferior:
- `position: fixed` bottom, ink bg
- Muestra cantidad y total del carrito
- Botón "Ir al pago →" en lime → `/checkout`

**`src/components/marketing/services-tabs.tsx`** — 4 tabs de área:
- SEO / Ads / CRO & Web / Data & Analítica
- Panel de color por área, cards de servicio con botón Agregar al carrito
- Integra `useCart()`, hash nav (#seo, #ads, etc.)

**`src/components/marketing/pricing-grid.tsx`** — Grid de precios filtrable:
- 5 pills de categoría + segmentado tipo (Proyecto/Mensual)
- 13+ servicios con precio, descripción, botón agregar
- Integra `useCart()`

**`src/components/marketing/contact-form.tsx`** — Formulario de contacto:
- Multi-select chips de interés
- Llama `sendContactAction` Server Action → Resend

**`src/components/marketing/contact-actions.ts`** — `"use server"`:
- `sendContactAction` — envía email vía Resend a `arnaldo@clickonversion.com`

**`src/components/marketing/apps-waitlist-form.tsx`** — Waitlist apps:
- POST a `/api/apps/synclead/waitlist`

**`src/components/marketing/resources-newsletter-form.tsx`** — Newsletter recursos

### Páginas marketing rediseñadas

| Ruta | Estado |
|------|--------|
| `/servicios` | ✅ Rediseñada con ServicesTabs + CartBar |
| `/pricing` | ✅ Rediseñada con PricingGrid filtrable + CartBar |
| `/projects` | ✅ Nueva (antes no existía) |
| `/apps` | ✅ Rediseñada con catálogo apps + WaitlistForm |
| `/about` | ✅ Rediseñada con historia, equipo, ContactForm |
| `/resources` | ✅ Nueva con newsletter + recursos descargables |

### Checkout con PayPal Orders

**`src/app/(marketing)/checkout/page.tsx`** — `"use client"`:
- 3 métodos de pago: PayPal Orders, Transferencia bancaria, USDT
- Estado: idle → pending → success/error
- Resumen de carrito con items, subtotal, total

**`src/app/(marketing)/checkout/actions.ts`** — `"use server"`:
- `createPayPalOrderAction(items)` — POST /v2/checkout/orders → retorna `approveUrl` para redirect
- `capturePayPalOrderAction(orderId)` — POST /v2/checkout/orders/{id}/capture
- `sendTransferConfirmationAction(data)` — Resend email para confirmación de transferencia

**`src/app/(marketing)/checkout/success/page.tsx`** — Server Component:
- Captura automáticamente el pago de PayPal (token del querystring)
- Muestra confirmación con detalles del pago

**`src/app/(marketing)/checkout/success/cart-cleaner.tsx`** — `"use client"`:
- Limpia el carrito en localStorage vía `useEffect` al llegar a la página de éxito

**`src/app/(marketing)/checkout/cancel/page.tsx`** — Página de cancelación PayPal

### Admin: Mejoras facturas PayPal

**`src/app/(admin)/admin/commercial/invoices/actions.ts`** — Fixes críticos:
- `invoicer.business_name` (antes usaba `name.full_name` que es para cuentas personales — no mostraba perfil empresa)
- `send_to_invoicer: true` añadido — admin también recibe copia por email
- Nueva env var: `PAYPAL_BUSINESS_NAME` (fallback `"ClicKonversion"`)
- Nueva acción: `listPayPalInvoicesAction(page, pageSize)` → GET /v2/invoicing/invoices

**`src/app/(admin)/admin/commercial/invoices/invoices-list.tsx`** — Server Component:
- Tabla de todas las facturas creadas: N°, Cliente, Fecha, Vence, Monto, Estado
- Status pills con colores: SENT (azul), PAID (verde), CANCELLED (gris), etc.
- Link a PayPal dashboard por factura
- Se muestra arriba del formulario de creación vía `<Suspense>`

**`src/app/(admin)/admin/commercial/invoices/page.tsx`** — Actualizado:
- Layout: lista de facturas (con Suspense) + formulario nueva factura

### Variables de entorno PayPal

| Variable | Propósito |
|----------|-----------|
| `PAYPAL_CLIENT_ID` | Client ID de la app PayPal |
| `PAYPAL_CLIENT_SECRET` | Secret de la app PayPal |
| `PAYPAL_INVOICER_EMAIL` | Email del invoicer (default: `arnaldo@clickonversion.com`) |
| `PAYPAL_BUSINESS_NAME` | Nombre empresa en facturas (default: `ClicKonversion`) |

**NOTA SANDBOX:** En modo desarrollo (`NODE_ENV !== "production"`), PayPal usa `api-m.sandbox.paypal.com`. Los emails de sandbox NO se entregan en buzones reales — esto es comportamiento esperado. En producción el envío al cliente funciona correctamente.

---

## Fase 5 — Portal de Clientes ✅

Completada. Build limpio. 81/81 tests.

**Migraciones:** `010_platform_users.sql`, `011_client_orgs.sql`, `012_requests.sql`, `013_documents.sql`, `014_notifications.sql`, `015_rls_portal.sql`

**Rutas portal:** `/portal/login`, `/portal/register`, `/portal/forgot-password`, `/portal/reset-password`, `/portal/accept-invite/[token]`, `/portal/dashboard`, `/portal/requests`, `/portal/requests/[id]`, `/portal/documents`, `/portal/billing`, `/portal/settings`

**API portal:** `/api/portal/notifications`, `/api/portal/requests`, `/api/portal/requests/[id]`, `/api/portal/requests/[id]/comments`, `/api/portal/documents`, `/api/portal/documents/[id]`, `/api/portal/org`, `/api/portal/org/members`, `/api/portal/org/invite`, `/api/portal/org/accept-invite`

**Seguridad:** RLS en 7 tablas `pf_*`. Org isolation doble capa (app + DB). `internal_notes` e `is_internal` nunca expuestos al cliente. Signed URLs server-side (1hr TTL). 404 indistinguible para not-found vs wrong-org. Storage path opaco: `{orgId}/{uuid}/{filename}`.

**Lib:** `src/lib/portal/auth.ts`, `requests.ts`, `documents.ts`, `notifications.ts`

---

## Fase 6 — Panel Administrativo y Operaciones ✅

Completada. Build limpio. 179/179 tests (81 prev + 98 nuevos).

**Migraciones:** `016_admin_roles.sql`, `017_requests_enhancements.sql`, `018_payment_reconciliation.sql`, `019_analytics_internal.sql`, `020_catalog_price_history.sql`, `021_rls_admin.sql`

**Roles internos (`admin_role` enum en `pf_platform_users`):** `owner | admin | manager | specialist`
- Owner y Admin: acceso total
- Manager: dashboard, cola, view comercial, analytics (sin write)
- Specialist: solo sus solicitudes asignadas

**Permisos:** Sistema de permissions granular en `src/lib/admin/permissions.ts`. Verificación en cada API route con `requirePermission(session, permission)`.

**Rutas admin (`/admin/**`, protegidas por proxy.ts + layout):**
- `/admin` — Dashboard con métricas (ingresos cobrados, recurrentes, pedidos, solicitudes, asesorías)
- `/admin/queue` — Cola de trabajo con filtros, pills de estado, paginación
- `/admin/queue/[id]` — Detalle: tabs Actividad/Hitos/Historial, panel de detalles, cambio de estado
- `/admin/team` — Equipo interno con carga de especialistas
- `/admin/team/[id]` — Perfil especialista: capacidad, servicios, requests asignadas
- `/admin/commercial` — Hub: catálogo, cotizaciones, clientes
- `/admin/commercial/catalog` — CRUD servicios con toggle publicación
- `/admin/commercial/quotes` — Cotizaciones con drawer de propuesta y link Stripe
- `/admin/commercial/clients` — Organizaciones clientes con búsqueda
- `/admin/commercial/clients/[id]` — Detalle cliente: miembros y solicitudes
- `/admin/commercial/invoices` — Lista facturas PayPal + crear nueva factura
- `/admin/payments` — Vista unificada Stripe+PayPal con discrepancias
- `/admin/analytics` — Funnel interno + tabla eventos (GA4 para frontend)
- `/admin/settings` — Verificación env vars + info stack

**API routes (`/api/admin/**`):**
- `GET /api/admin/queue` — cola con filtros (status, priority, search, page)
- `GET|PATCH /api/admin/queue/[id]` — detalle y actualización de request
- `POST /api/admin/queue/[id]/status` — transición de estado con log inmutable
- `POST /api/admin/queue/[id]/assign` — asignar especialista (valida capacidad)
- `POST /api/admin/queue/[id]/comments` — comentario público o interno
- `POST /api/admin/queue/[id]/milestones` — crear hito
- `PATCH /api/admin/milestones/[id]` — actualizar hito (estado, visibilidad)
- `GET|POST /api/admin/specialists` — lista y creación
- `GET|PATCH /api/admin/specialists/[id]` — detalle y edición
- `PATCH /api/admin/commercial/catalog/[id]` — editar servicio
- `GET|POST /api/admin/commercial/quotes` — lista y creación
- `GET|PATCH /api/admin/commercial/quotes/[id]` — detalle y propuesta
- `POST /api/admin/commercial/quotes/[id]/payment-link` — link Stripe
- `GET /api/admin/payments` — pagos unificados
- `GET /api/admin/payments/discrepancies` — discrepancias pendientes
- `POST /api/admin/payments/discrepancies/[id]/resolve` — marcar resuelto

**Lib (`src/lib/admin/`):**
- `permissions.ts` — Matriz de permisos por rol
- `auth.ts` — `getAdminSession()`, `requireAdminSession()`, `requirePermission()`
- `queue.ts` — Cola, transiciones de estado, asignaciones, milestones, comentarios, notificaciones
- `dashboard.ts` — Métricas con Promise.allSettled (fallback 0 si falla alguna query)
- `specialists.ts` — Perfiles, capacidad, servicios habilitados
- `commercial.ts` — Catálogo, precios con historial, cotizaciones, clientes, suscripciones
- `payments.ts` — Vista unificada, conciliación, discrepancias
- `analytics-admin.ts` — Eventos internos, funnel, time series

**Componentes (`src/components/admin/`):**
`StatusBadge`, `PriorityBadge`, `MetricCard`, `SpecialistLoadBar`, `QueueTable`, `PaymentTable`, `StatusTransitionDialog`, `AdminSidebar`, `AdminHeader`

**Estado de solicitudes (10 estados + 3 legacy):**
`pending_payment → queued → in_progress → review → completed → refunded`
`in_progress → waiting_client | waiting_third_party | cancelled`
`consultation_scheduled` entre queued e in_progress

**Decisiones críticas:**
- Cambiar precio en `pf_service_prices` NUNCA modifica `pf_order_items` (snapshots inmutables)
- `pf_request_status_log` es append-only — trigger previene UPDATE/DELETE en DB
- Specialists ven solo sus requests asignadas (filtro a nivel de API, no solo RLS)
- Notificaciones automáticas al cliente en: `waiting_client`, `completed`, `review`, nuevo comentario público

**Tests:** `admin-roles`, `admin-queue`, `admin-status-transitions`, `admin-quotes`, `admin-price-changes`, `admin-payments`, `admin-notifications`, `admin-audit`

---

## Fase 7 — Apps, QA Integral y Lanzamiento ✅

Build limpio. 179 tests unitarios pasan. Playwright instalado, 5 suites E2E. Docs completos.

**Archivos clave Fase 7:**
- `src/data/apps.ts` — catálogo extensible de apps (App interface + APPS array)
- `src/app/(marketing)/apps/page.tsx` — /apps catálogo (rediseñado en Fase 8)
- `src/app/(marketing)/apps/[slug]/page.tsx` — router dinámico por app
- `src/components/apps/synclead-page.tsx` — landing SyncLead completa
- `src/app/api/apps/synclead/waitlist/route.ts` — API waitlist (POST, rate-limited)
- `src/lib/rate-limit.ts` — utilitario rate limiting para portal routes
- `supabase/migrations/022_app_waitlist.sql` — tabla pf_app_waitlist
- `playwright.config.ts` — configuración E2E
- `src/e2e/` — 5 suites: marketing, checkout, portal-auth, security, full-flow
- `docs/OPERATIONS.md` — guía operativa completa (13 secciones)
- `docs/LAUNCH-CHECKLIST.md` — checklist de lanzamiento (12 stages)

**SyncLead features:**
- Real-time lead sync from Meta Ads ✅
- Visual pipeline (kanban) ✅
- WhatsApp Business integrated ✅
- AI agents (multi-LLM: Claude/GPT/Gemini/DeepSeek/Groq) ✅
- Automatic lead qualification ✅
- Meta CAPI (Purchase events) ✅
- Team collaboration with roles ✅
- CSV import with deduplication ✅

**SyncLead CTA:** Suscripción PayPal real (3 planes × mensual/anual). Incluido gratis con servicios de Meta Ads. Ver Fase 9 para activar planes.

---

## Positioning Hierarchy

Always communicate in this order. Do not lead with Level 4.

| Level | What | Example |
|---|---|---|
| 1 | Outcome | More qualified opportunities |
| 2 | Product | Local Revenue Engine |
| 3 | System | Search → Visit → Lead → Follow-up → Customer |
| 4 | Capabilities | SEO, Google Ads, CRO, CRM, Analytics |

**Core commercial message:** "Turn Google into a consistent source of qualified leads."

---

## Tech Stack

| Layer | Technology | Version |
|---|---|---|
| Framework | Next.js | 16 (App Router) |
| Language | TypeScript | Strict — no `any` |
| Styling | Tailwind CSS | 4 (CSS-first `@theme`) |
| Database | Neon (PostgreSQL) | via `@neondatabase/serverless` |
| ORM | Drizzle ORM | 0.45.4 — cliente en `src/lib/db/index.ts` |
| Auth | Auth.js v5 | `next-auth@beta` + CredentialsProvider + DrizzleAdapter |
| Storage | Vercel Blob | `@vercel/blob` — documentos privados portal |
| Email | Resend | via `src/lib/email/service.ts` |
| Validation | Zod | 3.x — all forms + API payloads |
| Package manager | pnpm | 11.x |
| Hosting | Vercel | — |

---

## Internationalization Standards (i18n)

All code identifiers, logic, and infrastructure use **English**. Spanish is reserved for user-facing content only.

### Rule table

| Layer | Language | Examples |
|-------|----------|---------|
| Variable / function / type names | English | `serviceType`, `billingPeriod`, `orgId` |
| Type union discriminators | English | `"one-time"` not `"único"`, `"monthly"` not `"mensual"` |
| Enum values used in logic | English | `status: "active" \| "cancelled"` |
| Constants / named exports | English | `const FILTER_CATS`, `const CAT_LABELS` |
| CSS class names | English | `.service-card`, `.price-tag` (`.ck-*` brand classes are intentional) |
| DB schema fields | English | `billingPeriod`, `firstName`, `createdAt` |
| Environment variables | English, SCREAMING_SNAKE_CASE | `PAYPAL_CLIENT_ID`, `BLOB_READ_WRITE_TOKEN` |
| API route paths | English, kebab-case | `/api/admin/queue`, `/api/portal/requests` |
| API request/response keys | English, camelCase | `{ orderId, totalAmount, lineItems }` |
| Internal error messages (throws, console) | English | `throw new Error("Missing required field: email")` |
| Code comments | English | `// append-only — no updates allowed` |
| User-facing UI text (labels, placeholders, toasts) | Spanish | `"Nombre del cliente"`, `"Guardando…"` |
| User-facing error messages (shown in UI) | Spanish | `"El email es requerido."` |
| Content / marketing copy | Spanish | Product descriptions, blog, landing pages |

### Networking
- Always use **HTTPS** for external API calls — never `http://`
- PayPal, Stripe, Cal.com, Resend endpoints must use their HTTPS base URLs
- Internal Next.js server actions and API routes are HTTPS automatically via Vercel

---

## Architecture Rules

### Server vs. Client Components
- **Default to Server Components** — only add `"use client"` when you need interactivity (event handlers, useState, useEffect, browser APIs)
- API routes handle public form submissions (audit form) — server actions for CRM mutations
- Data fetching happens in Server Components, not inside `useEffect`

### Next.js 16 Specifics
- The auth middleware file is `proxy.ts` (not `middleware.ts`) and exports `proxy` not `middleware`
- `"use client"` pages cannot export `metadata` — create a `layout.tsx` in the same route for noindex/metadata

### File Structure
```
src/
  app/
    (marketing)/              # Public marketing pages group
      page.tsx                # Homepage /
      servicios/page.tsx      # /servicios — ServicesTabs + CartBar
      pricing/page.tsx        # /pricing — PricingGrid filtrable + CartBar
      projects/page.tsx       # /projects — grid filtrable de proyectos
      projects/[slug]/page.tsx # /projects/[slug] — caso de estudio individual
      apps/page.tsx           # /apps — catálogo de apps
      apps/[slug]/page.tsx    # /apps/[slug] — landing individual
      about/page.tsx          # /about — historia, equipo, ContactForm
      resources/page.tsx      # /resources — recursos + newsletter
      checkout/page.tsx       # /checkout — carrito + 3 métodos pago
      checkout/success/       # /checkout/success — confirmación PayPal
      checkout/cancel/        # /checkout/cancel
      audit/page.tsx          # /audit — 2-column layout with value props
      cleaning/page.tsx       # /cleaning — outbound landing (noindex)
      thank-you/page.tsx      # /thank-you (noindex)
      privacy/page.tsx
      terms/page.tsx
    login/page.tsx            # /login (noindex)
    (app)/                    # Protected CRM group
      app/
        page.tsx              # /app dashboard
        pipeline/
        companies/
        contacts/
        ...
    api/
      audit/route.ts
      apps/synclead/waitlist/route.ts
      auth/callback/
    layout.tsx                # Root layout — GA4, fonts, JSON-LD
    globals.css               # Tailwind @theme tokens (marketing + admin) + Fontshare @import
    robots.ts
    sitemap.ts
  components/
    ui/
      logo-wordmark.tsx       # Wrapper SVG: LogoWordmark + LogoSymbol (usa /public/brand/)
      logo-key.tsx            # Isotipo interactivo "c!" con press animation
      logo.tsx                # Logo legacy (admin/portal)
    crm/                      # app-sidebar, activity-timeline, etc.
    marketing/
      navbar.tsx              # Sticky, cream bg, cart pill, mobile hamburger
      footer.tsx              # Cobalt floating footer con wordmark
      marketing-layout.tsx
      cart-bar.tsx            # Sticky bottom bar → /checkout
      services-tabs.tsx       # 4 tabs por área, cards con useCart
      pricing-grid.tsx        # Grid filtrable por categoría y tipo
      contact-form.tsx        # Multi-select chips + Server Action
      contact-actions.ts      # sendContactAction (Resend)
      apps-waitlist-form.tsx  # POST /api/apps/synclead/waitlist
      resources-newsletter-form.tsx
    admin/                    # StatusBadge, MetricCard, QueueTable, etc.
    forms/
      audit-form.tsx
  data/
    portfolio.ts              # PROJECTS array (8 proyectos), tipos PortfolioProject/ProjectCategory/ProjectStatus
    portfolio-gallery.ts      # Galería extendida de capturas por slug
  lib/
    analytics.ts
    validations.ts
    db/
      index.ts              # Cliente Drizzle + Neon
      schema/               # Barrel exports + schema por dominio
    auth.ts                 # Auth.js v5 config (exporta auth, signIn, signOut, handlers)
    portal/auth.ts          # getPortalSession()
    admin/auth.ts           # requireAdminSession()
    email/service.ts        # Resend
    rate-limit.ts
  types/
    database.ts
    catalog.ts                # CartItem interface, tipos catálogo
```

---

## Brand — Marketing Design System v4 (activo)

### Variables CSS v4 (`:root` en `brand.css`)

| Variable | Valor | Uso |
|----------|-------|-----|
| `--ck-navy` | `#010E25` | Texto principal, bordes, fondos oscuros |
| `--ck-navy-2` | `#1B2A47` | Hover de botones dark |
| `--ck-orange` | `#FE5C02` | CTAs primarios, acentos |
| `--ck-orange-deep` | `#C94400` | Texto en naranja pequeño, check icons |
| `--ck-cream` | `#FFF8F0` | Background de marketing |
| `--ck-lavender` | `#E4DEFF` | Tag IA |
| `--ck-sky` | `#D6EBFF` | Tag SEO |
| `--ck-peach` | `#FFDCC7` | Tag Ads, hover navlinks |
| `--ck-mint` | `#D3F2E3` | Tag Chat, botón WA |
| `--ck-slate` | `#5A6178` | Texto secundario |
| `--ck-body` | `#3A4158` | Cuerpo de texto |
| `--ck-green` | `#1F9D55` | Dot "en línea" |
| `--ck-sans` | Outfit | Fuente principal |
| `--ck-hand` | Caveat | Notas a mano |
| `--ck-mono` | JetBrains Mono | Etiquetas, precios, código |

### Clases CSS `.ck-*` clave

- `.ck` — wrapper raíz de marketing (fondo crema, fuente Outfit, color navy)
- `.ck-section` — padding vertical responsivo `clamp(72px, 9vw, 128px)`
- `.ck-wrap` — contenedor centrado max-width 1240px
- `.ck-btn`, `.ck-btn-primary`, `.ck-btn-dark`, `.ck-btn-wa` — botones
- `.ck-tag` — etiqueta monoespacio con borde
- `.ck-plan`, `.ck-plan-hot` — tarjetas de precios (`.ck-plan-hot` tiene `transform: none` en mobile `≤700px`)
- `.ck-check` — lista con check naranja; `.ck-check.on-dark` — check naranja sobre oscuro
- `.ck-scene-wrap` — wrapper del hero 3D (tiene `zoom: 0.72` en `≤700px`)
- `.ck-float-years`, `.ck-float-chat` — elementos del hero reducidos en mobile

### Design System v3 (legacy — solo tokens en globals.css)

Los tokens v3 (`--color-cream`, `--color-cobalt`, `--color-lime`, etc.) siguen en `globals.css` porque los usan admin y portal. No tocar en contexto de marketing.

### Tokens admin/portal (legacy, preservados)

| Token | Valor | Uso |
|-------|-------|-----|
| `--color-brand` | `#FF5A1F` | CTAs admin, highlights |
| `--color-obsidian` | `#0B0D0F` | App shell, dark backgrounds |
| `--color-surface-dark` | `#14171A` | Cards, sidebars, modals |
| `--color-warm-white` | `#F7F7F3` | Body text on dark |
| `--color-muted` | `#8A9099` | Secondary text |
| `--color-success` | `#22C55E` | WON, positive states |
| `--color-warning` | `#F59E0B` | NURTURE, deadlines |
| `--color-danger` | `#EF4444` | LOST, errors |

---

## Homepage Section Order

```
Hero → MarqueeStrip → Cards (3 colores) → ExpertiseList →
HowWeWork → FeaturedServices → Projects → AiFlow →
SyncLeadPreview → CTA Lime
```

---

## Pages & Indexing

| Route | Indexed | Notes |
|---|---|---|
| `/` | ✅ | Homepage |
| `/servicios` | ✅ | Catálogo de servicios con carrito |
| `/servicios/seo` | ✅ | Página única svc — acento celeste, estática |
| `/servicios/local-seo` | ✅ | Página única svc — acento menta, estática |
| `/servicios/meta-ads` | ✅ | Página única svc — acento durazno, estática |
| `/servicios/google-ads` | ✅ | Página única svc — acento durazno + marino, estática |
| `/servicios/configuracion-api-de-conversiones` | ✅ | Página única svc — acento lavanda, estática |
| `/servicios/ai-agents` | ✅ | Página única svc — acento lavanda, estática |
| `/servicios/whatsapp-business` | ✅ | Página única svc — acento menta, estática |
| `/servicios/[slug]` | ✅ | Resto de servicios — español, WA CTA, relacionados |
| `/servicios/callbell` | ✅ | Callbell CRM — brand v4, estática |
| `/servicios/kommo` | ✅ | Kommo CRM — brand v4, estática |
| `/servicios/manychat` | ✅ | Manychat — brand v4, estática |
| `/pricing` | ✅ | Grid de precios filtrable |
| `/projects` | ✅ | Portfolio |
| `/apps` | ✅ | Catálogo apps |
| `/apps/synclead` | ✅ | Landing SyncLead con suscripciones PayPal |
| `/apps/synclead/gracias` | ❌ noindex | Confirmación post-suscripción |
| `/about` | ✅ | Historia y contacto |
| `/about/arnaldo` | ✅ | CV Arnaldo Casadiego |
| `/about/yoli` | ✅ | CV Yolimar Padrón |
| `/about/abisai` | ✅ | CV Abisai Pérez |
| `/resources` | ↪ 308 | Redirige a `/blog` |
| `/checkout` | ❌ noindex | Checkout |
| `/audit` | ❌ noindex, follow | Legacy en inglés, fuera del sitemap |
| `/privacy` | ❌ noindex, follow | Fuera del sitemap |
| `/terms` | ❌ noindex, follow | Fuera del sitemap |
| `/cleaning` | ❌ noindex | Outbound landing |
| `/thank-you` | ❌ noindex | Conversion confirmation |
| `/login` | ❌ noindex | Auth page |
| `/app/**` | ❌ noindex | Protected CRM (metadata + X-Robots-Tag, rastreable a propósito) |
| `/portal/**` | ❌ noindex | Portal clientes (metadata + X-Robots-Tag, rastreable a propósito) |
| `/admin/**` | ❌ noindex | Panel admin (metadata + X-Robots-Tag) |
| `/api/**` | ❌ disallow | API routes |

---

## Analytics Events (`src/lib/analytics.ts`)

All events fire via `window.gtag`. No PII ever.

| Event | When | Parameters |
|---|---|---|
| `primary_cta_click` | Any primary CTA clicked | `cta_location` |
| `audit_started` | Audit form interaction begins | — |
| `audit_submitted` | Successful audit form submission | — |
| `booking_click` | User proceeds toward booking | `source` |
| `service_cta_click` | Service-level CTA | `event_label`, `cta_location` |
| `founder_linkedin_click` | LinkedIn link in founder section | — |
| `cleaning_landing_cta` | CTA on /cleaning page | `cta_location`, `landing` |

**Key events to mark in GA4 UI:** `audit_submitted` (primary), `booking_click` (secondary).

**No PII rule:** never send name, email, phone, company name or form text to GA4.

---

## GA4 Implementation

GA4 is loaded via `next/script` with `strategy="afterInteractive"` (non-blocking).
Measurement ID is read from `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
If the env var is not set, no GA4 scripts load — no errors.

Do NOT add a second gtag snippet. Check `src/app/layout.tsx` before touching GA4.

---

## Security Rules

1. **Org isolation explícita** — no hay RLS en Neon; toda query `pf_*` DEBE incluir filtro `orgId`.
2. **Never use `NEXT_PUBLIC_` prefix for secrets** — `DATABASE_URL`, `AUTH_SECRET`, `PAYPAL_CLIENT_SECRET`, `RESEND_API_KEY` son server-only.
3. **Always validate server-side** — Zod validation in API routes. Client validation is UX only.
4. **Honeypot + Turnstile on audit form** — both verified server-side before any DB write.
5. **Rate limiting on public routes** — audit form y waitlist API rate-limited por IP.
6. **No PII in GA4** — events contain only non-sensitive marketing context.
7. **`internal_notes` e `is_internal` NUNCA se exponen al portal cliente** — filtrar a nivel de query.
8. **Signed URLs server-side** — nunca exponer raw blob URLs a clientes sin auth check.
9. **404 indistinguible** — not-found vs wrong-org nunca revelan diferencia (enumeration prevention).
10. **Tablas append-only** — `pfRequestStatusLog`, `pfPaymentAudit`, `pfCatalogPriceHistory` — solo insert.

---

## Engineering Standards

### TypeScript
- `"strict": true` — do not weaken
- No `any` — use `unknown` and narrow

### Database (Neon + Drizzle)
- Cliente: `db` de `@/lib/db` — usar en server components, API routes, server actions
- Auth: `auth()` de `@/lib/auth` — NUNCA usar createClient/supabase
- Schema changes via Drizzle: `pnpm drizzle-kit generate` → `pnpm drizzle-kit migrate`
- No hay RLS en Neon — toda query `pf_*` DEBE incluir filtro explícito de `orgId`
- Org ID: env var `ORG_ID` (UUID de la organización interna)
- Session: `session.user.id`, `session.user.email`, `session.user.platformRole`, `session.user.adminRole`
- Portal session: `getPortalSession()` desde `@/lib/portal/auth`
- Admin session: `requireAdminSession()` desde `@/lib/admin/auth`

### Favicon y App Icons

Todos los archivos de icono vienen del kit oficial `Clickonversion_ONV_Kit_Final/01_favicons/01_naranja_marino/` (naranja `#FE5C02` sobre marino `#010E25`). **No regenerar con ImageResponse — usar los archivos del kit directamente.**

| Archivo | Origen | Propósito |
|---------|--------|-----------|
| `src/app/favicon.ico` | `favicon.ico` del kit | **Crítico** — browsers hacen request automático a `/favicon.ico`; debe estar en `src/app/` para que Next.js lo declare en `<head>`. El default de Next.js (que viene al crear el proyecto) debe reemplazarse. |
| `src/app/icon.svg` | `favicon.svg` del kit | SVG vectorial 1000×1000, isotipo ONV con fondo marino redondeado |
| `src/app/icon.png` | `favicon_32.png` del kit | PNG 32×32 fallback para browsers sin soporte SVG |
| `src/app/apple-icon.png` | `favicon_180.png` del kit | PNG 180×180 iOS home screen (apple-touch-icon) |
| `public/favicon.svg` | `favicon.svg` del kit | Copia en public para servir en `/favicon.svg` |
| `public/favicon.ico` | `favicon.ico` del kit | Copia en public (redundante pero no hace daño) |
| `public/brand/favicon_192.png` | `favicon_192.png` del kit | PWA manifest icon 192×192 |
| `public/brand/favicon_512.png` | `favicon_512.png` del kit | PWA manifest icon 512×512 / splash |

**Bug conocido y fix:** Next.js crea `src/app/favicon.ico` al inicializar el proyecto con su ícono default. Los browsers hacen un request autónomo a `/favicon.ico` **después** de leer los `<link>` tags — si ese ICO es el default, sobreescribe visualmente el favicon correcto. Siempre reemplazar `src/app/favicon.ico` al configurar marca nueva.

**NUNCA** usar los archivos numerados (`01_ClicKonversion_Isotipo.svg`, `06_ClicKonversion_App_Icon.svg`) — son el símbolo CK viejo (v3).

### Icons
- Use `lucide-react` for icons
- **lucide-react NO tiene icono `Linkedin`** — usar inline SVG

### Cart
- Provider: `useCart()` de `src/components/shop/cart-provider`
- Key localStorage: `ck_cart_v1`
- Tipo `CartItem` en `src/types/catalog.ts`
- `count` y `items` disponibles en cualquier Client Component que importe `useCart()`

### Styling
- Tailwind 4 CSS-first: tokens en `globals.css` bajo `@theme`
- Marketing usa tokens `--color-*` / `--font-mk-*`
- Admin usa tokens legacy `--color-brand`, `--color-obsidian`, etc.
- Clases helper: `.section-dark`, `.section-surface`, `.container-wide`, `.container-tight`, `.no-scrollbar`
- CSS `.mk-container` — contenedor marketing con max-width y padding responsive

---

## Outbound Landing Pages

- URL: `/[vertical]` (e.g., `/cleaning`)
- **noindex** via `layout.tsx` en la misma ruta
- **NOT added to sitemap** while noindex
- All CTAs lead to `/audit`

---

## Email Infrastructure

| Address | Purpose | Provider |
|---------|---------|----------|
| `arnaldo@clickonversion.com` | Main inbox | Zoho Mail Free |
| `hello@clickonversion.com` | Public contact | Zoho Mail Free |
| `notifications@clickonversion.com` | Automated sends | Resend (send only) |

**Env vars email:**
- `EMAIL_FROM` — `ClicKonversion <notifications@clickonversion.com>`
- `NOTIFICATION_EMAIL` — `arnaldo@clickonversion.com`
- `RESEND_API_KEY` — server-only

---

## Env Vars de referencia

| Variable | Propósito | Público |
|----------|-----------|---------|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | GA4 | ✅ |
| `DATABASE_URL` | Neon pooled connection string | ❌ |
| `DATABASE_URL_UNPOOLED` | Neon direct (para drizzle-kit migrate) | ❌ |
| `AUTH_SECRET` | Auth.js JWT secret | ❌ |
| `AUTH_URL` | URL base del sitio (https://www.clickonversion.com) | ❌ |
| `ORG_ID` | UUID de la organización interna | ❌ |
| `BLOB_READ_WRITE_TOKEN` | Vercel Blob — documentos privados portal | ❌ |
| `RESEND_API_KEY` | Email transaccional | ❌ |
| `EMAIL_FROM` | From header emails | ❌ |
| `NOTIFICATION_EMAIL` | Destino notificaciones | ❌ |
| `PAYPAL_CLIENT_ID` | App PayPal | ❌ |
| `PAYPAL_CLIENT_SECRET` | App PayPal | ❌ |
| `PAYPAL_INVOICER_EMAIL` | Email invoicer facturas | ❌ |
| `PAYPAL_BUSINESS_NAME` | Nombre empresa en facturas | ❌ |
| `STRIPE_SECRET_KEY` | Stripe pagos | ❌ |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook | ❌ |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Stripe frontend | ✅ |
| `TURNSTILE_SECRET_KEY` | Cloudflare captcha | ❌ |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | Cloudflare captcha | ✅ |
| `CAL_API_KEY` | Cal.com bookings | ❌ |
| `CALCOM_WEBHOOK_SECRET` | Cal.com webhook | ❌ |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Número WA sin + ni espacios | ✅ |
| `PAYPAL_PLAN_SYNCLEAD_INICIAL_MENSUAL` | ID plan PayPal SyncLead Inicial mensual | ❌ |
| `PAYPAL_PLAN_SYNCLEAD_INICIAL_ANUAL` | ID plan PayPal SyncLead Inicial anual | ❌ |
| `PAYPAL_PLAN_SYNCLEAD_EQUIPO_MENSUAL` | ID plan PayPal SyncLead Equipo mensual | ❌ |
| `PAYPAL_PLAN_SYNCLEAD_EQUIPO_ANUAL` | ID plan PayPal SyncLead Equipo anual | ❌ |
| `PAYPAL_PLAN_SYNCLEAD_AGENCIA_MENSUAL` | ID plan PayPal SyncLead Agencia mensual | ❌ |
| `PAYPAL_PLAN_SYNCLEAD_AGENCIA_ANUAL` | ID plan PayPal SyncLead Agencia anual | ❌ |
| `PAYPAL_MODE` | `sandbox` o `live` para SyncLead | ❌ |

---

## Key Docs

| Document | Contents |
|---|---|
| `docs/PHASE-0.md` | Full Phase 0 scope, stack, routes, DB schema, pipeline |
| `docs/CRM.md` | Pipeline stages, workflows, metrics, data relationships |
| `docs/BRAND.md` | Colors, typography, voice, copy examples |
| `docs/DEPLOYMENT.md` | Supabase setup, env vars, Vercel, DNS, GA4, Turnstile |
| `docs/OPERATIONS.md` | Guía operativa completa (13 secciones) |
| `docs/LAUNCH-CHECKLIST.md` | Checklist de lanzamiento (12 stages) |

---

## Common Commands

```bash
# Development
pnpm dev                                # Start dev server at localhost:3000

# Database (Drizzle + Neon)
pnpm drizzle-kit generate               # Generar migración desde schema
pnpm drizzle-kit migrate                # Aplicar migraciones en Neon
pnpm drizzle-kit studio                 # UI para inspeccionar DB

# Tests
pnpm test                               # Vitest unit tests (157 tests)
pnpm playwright test                    # E2E tests
pnpm playwright install --with-deps chromium  # Instalar browsers E2E

# Build & Lint
pnpm build                              # Production build — must pass with 0 errors
pnpm lint                               # ESLint check

# Deploy
npx vercel --prod                       # Deploy to production (no auto-deploy via GitHub)
```
