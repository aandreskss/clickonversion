# Prompt para Claude Code — Reposicionamiento de clickonversion.com

> Copia todo lo que está debajo de la línea y pégalo en Claude Code, abierto en el proyecto de la web de ClicKonversion.

---

## Contexto

Vamos a reposicionar la web de ClicKonversion (Next.js + Tailwind + TypeScript, desplegada en Vercel). La web aún está en fase de prueba y trabajo directo en la rama principal.

Hoy la home reparte el peso entre 6 servicios (SEO, Ads, IA, WhatsApp, Dev, Tracking). La vamos a centrar en **dos servicios**:

1. **Servicio estrella: Equipo de IA para tu empresa (trabajadores digitales).** Tiene tres piezas:
   - **Panel de operaciones:** pedidos o servicios, facturas, cobros y ganancia real por operación, conectado al facturador, Sheets, CRM y WhatsApp del cliente.
   - **Trabajadores digitales por área**, con estos 5 puestos base:
     - Contabilidad y cobranza
     - Operaciones y seguimiento
     - Revisión de documentos
     - Ventas y atención por WhatsApp
     - Marketing
   - **Informe CEO:** resumen diario por WhatsApp.

   Es un servicio **general para cualquier empresa**, no solo para logística. Box To Go (logística) es solo el primer caso. Modelos que usamos: Grok (xAI), OpenAI y Claude.
2. **Servicio de apoyo: SEO (técnico, local y on-page) + Google Ads y Meta Ads**, con la medición incluida (píxel y API de conversiones).

**Mensaje central:** si tus tareas no se cumplen, se repiten los errores o tienes que perseguir a todos, delégale la operación a trabajadores digitales. Nosotros mapeamos, configuramos, conectamos y mantenemos todo.

**Regla de tono:** no culpar a los empleados en la web (nada de "flojos" ni "echan el carro"). Usa la línea: *"No es tu gente. Es trabajo repetitivo que nadie debería hacer a mano."*

**Contradicción a corregir:** la web dice "te respondemos nosotros, no un bot" y "te leemos nosotros, no un robot". Reemplázalo por: *"A ti te atiende una persona; tu operación, tu equipo digital."*

## Reglas de marca (respetar)

- Nombre: **ClicKonversion** (con K mayúscula).
- Paleta:
  - Marino casi negro + naranja como **acento**. El naranja **nunca** va como color de fondo.
  - Fondo crema.
  - Un pastel por servicio: lavanda para IA, celeste para SEO, durazno para Ads, menta para WhatsApp.
- Lema de firma (no como H1): "¡Convertimos clics en ventas!"
- Mantener el logo actual y el tono cercano y humano.

## Antes de tocar nada

1. Revisa la estructura actual: rutas, componentes de la home, cómo se definen los metadatos y si ya existen sitemap/robots.
2. Dame un plan corto con los archivos que vas a crear o modificar.
3. Trabaja por fases y muéstrame cada una antes de seguir.

---

## Fase 1 — Home nueva

Reescribe la home con este orden y estos textos.

### 1. Hero

- Antetítulo (texto pequeño encima del H1): **¿Tareas que no se cumplen? ¿Los mismos errores cada semana? ¿Persigues a todos por un reporte?**
- H1: **Delégale la operación a trabajadores digitales con IA.**
- Subtítulo: **Cumplen cada tarea, todos los días, sin olvidos. Nosotros mapeamos tus procesos, armamos los flujos y conectamos todo a tus herramientas. Tú solo recibes el Informe CEO cada mañana en WhatsApp.**
- CTA principal: **Quiero mi diagnóstico gratis**. Lleva a WhatsApp con el texto prellenado "Hola, quiero mi diagnóstico de operaciones gratis" y parámetros UTM.
- CTA secundario: **Ver cómo trabajan ↓** (ancla a la sección 4).
- Visual: reemplaza el panel "LA MÁQUINA". Pon un organigrama con:
  - "CEO / dueño" arriba;
  - el "Panel de operaciones" en el centro;
  - los 5 trabajadores debajo, cada uno con un punto "en línea";
  - una notificación del Informe CEO entrando.

### 2. "¿Te suena?" (4 tarjetas de dolor)

- Pides el reporte y llega tarde, incompleto o no llega.
- Los mismos errores en facturas, pedidos y precios.
- Clientes que escriben y nadie responde a tiempo.
- Tienes que estar encima de todos para que las cosas pasen.

Cierre del bloque: **No es tu gente. Es trabajo repetitivo que nadie debería hacer a mano. Déjaselo a tu equipo digital y que tu equipo humano haga lo que solo una persona puede hacer.**

### 3. Comparación (tabla o 2 columnas)

| | A mano | Con un trabajador digital |
|---|---|---|
| Horario | Cuando hay alguien | Todos los días, a toda hora |
| Olvidos | Depende de quién la haga | La tarea corre sola cada vez |
| Errores de copiado | Frecuentes | Los datos pasan directo entre sistemas |
| Reporte | Hay que pedirlo | Llega solo cada mañana |
| Control | No sabes quién hizo qué | Todo queda registrado; lo importante lo aprueba una persona |

### 4. Tu equipo digital (id="equipo")

Cinco tarjetas tipo "ficha de empleado". Cada una lleva el nombre del puesto, 3 tareas y la línea "Reporta a: ti". Cada tarjeta enlaza a su página.

- **Contabilidad y cobranza:**
  - Cruza facturas contra cobros.
  - Avisa de cuentas vencidas.
  - Calcula la ganancia real y prepara el cierre del mes.
- **Operaciones y seguimiento:**
  - Sigue cada pedido o servicio.
  - Avisa al cliente cada cambio de estado.
  - Pide lo que falta.
- **Revisión de documentos:**
  - Compara facturas de proveedores, órdenes de compra y contratos contra lo acordado.
  - Avisa de diferencias.
- **Ventas y atención (WhatsApp):**
  - Responde y cotiza con los precios cargados.
  - Agenda.
  - Pasa a una persona cuando hace falta.
- **Marketing:**
  - Arma el calendario de publicaciones.
  - Redacta piezas.
  - Reporta leads y costo por lead.

### 5. Nosotros lo armamos todo

- Título: **Tú no configuras nada. Nosotros sí.**
- Cuatro pasos:
  1. **Diagnóstico:** revisamos cómo trabaja hoy tu empresa y dónde se pierde tiempo y dinero.
  2. **Diseñamos los flujos:** qué hace cada trabajador, con qué datos y qué aprueba una persona.
  3. **Configuramos y conectamos:** facturador, WhatsApp, Sheets, CRM. Sin cambiar tus herramientas.
  4. **Lo cuidamos cada mes:** monitoreo, ajustes y nuevos puestos cuando los necesites.
- Línea de know-how: **Más de 8 años en marketing, ventas y soporte, y sistemas en marcha en empresas reales.**

### 6. Así llega tu Informe CEO

Mockup de un chat de WhatsApp a las 7:00 a.m. con:

- ventas de ayer;
- cobros pendientes;
- pedidos atrasados;
- una alerta;
- un resumen de lo que hizo cada trabajador.

Usa datos de ejemplo claramente ficticios.

### 7. Resto de la home, en este orden

1. **Caso:** deja un bloque preparado para el caso Box To Go, con un placeholder para el número.
2. **Reglas de confianza:**
   - Ningún trabajador digital mueve dinero, firma ni envía documentos a terceros sin aprobación de una persona.
   - Todo queda registrado en el panel.
   - El cliente sabe dónde se guardan sus datos y qué modelo los procesa.
3. **Bloque del servicio 2:**
   - Título: **¿Necesitas más clientes primero? SEO y anuncios que llevan a WhatsApp.**
   - Enlaces a /seo y /publicidad/meta-ads.
   - Mantén aquí la sección actual de "Revisión gratis de tu cuenta de anuncios".
4. **Equipo:** Arnaldo, Abisai y Yoli, como está hoy. Cambia la frase final por: **A ti te atiende una persona; tu operación, tu equipo digital.**
5. **Preguntas frecuentes**, con schema FAQPage:
   - ¿Reemplaza a mis empleados?
   - ¿Y si la IA se equivoca?
   - ¿Cuánto cuesta?
   - ¿Necesito cambiar mis programas?

   Redacta respuestas cortas y honestas.
6. **CTA final:** **Cuéntanos qué tarea te quita más tiempo y te decimos qué trabajador la haría.**

### Formulario de contacto

Cambia las opciones actuales (SEO, Publicidad, IA y automatización, Soporte Meta, SyncLead, Aún no lo sé) por estas cuatro:

- Automatizar mi empresa
- SEO
- Anuncios
- Aún no lo sé

### Menú

Automatización con IA · SEO y Ads · Casos · Precios · Blog · Nosotros · [Hablemos →]

Desarrollo web, creativos y SyncLead salen del menú principal y quedan en el pie de página.

---

## Fase 2 — Arquitectura y páginas

Crea estas rutas. Por ahora, cada página lleva una estructura base con H1, intro, secciones y CTA. Redacta el contenido inicial en el mismo tono.

| Ruta | Contenido |
|---|---|
| /automatizacion-con-ia | Pilar del Equipo de IA (estructura abajo) |
| /automatizacion-con-ia/panel-de-operaciones | Centro de mando: operación, facturas, ganancia real, Informe CEO |
| /automatizacion-con-ia/trabajadores-de-ia | Qué es un trabajador digital, cómo se contrata, reglas de aprobación |
| /automatizacion-con-ia/contabilidad | Trabajador de contabilidad y cobranza |
| /automatizacion-con-ia/operaciones | Trabajador de operaciones y seguimiento |
| /automatizacion-con-ia/atencion-whatsapp | Trabajador de ventas y atención por WhatsApp |
| /automatizacion-con-ia/marketing | Trabajador de marketing |
| /seo | Pilar SEO |
| /seo/tecnico | SEO técnico y auditoría |
| /seo/local | SEO local y Google Business Profile |
| /seo/on-page | Contenido y on-page |
| /publicidad/google-ads | Google Ads |
| /publicidad/meta-ads | Meta Ads a WhatsApp |
| /publicidad/api-de-conversiones | Configuración de medición |
| /casos | Casos con números, filtrables por servicio |

**Estructura de /automatizacion-con-ia:**

1. Respuesta directa en 2 o 3 frases: qué es, para quién y qué resultado da.
2. Dolores en lenguaje de dueño.
3. Organigrama del equipo digital, cada puesto enlazado a su página.
4. Panel de operaciones.
5. Cómo funciona en 4 pasos.
6. Reglas de aprobación y seguridad de datos.
7. Modelos que usamos (Grok, OpenAI, Claude) y por qué no dependes de uno solo.
8. Precio: implementación + suscripción mensual por trabajador. Deja un placeholder para las cifras.
9. Casos.
10. Preguntas frecuentes y CTA.

**Redirecciones 301** (en next.config o en el middleware):

| Desde | Hacia |
|---|---|
| /servicios/ai-agents | /automatizacion-con-ia |
| /servicios/whatsapp-business | /automatizacion-con-ia/atencion-whatsapp |
| /servicios/seo | /seo |
| /servicios/meta-ads | /publicidad/meta-ads |
| /servicios/configuracion-api-de-conversiones | /publicidad/api-de-conversiones |
| /projects | /casos |

Los anclajes /servicios#ia y /servicios#seo deben apuntar a las nuevas páginas.

---

## Fase 3 — SEO técnico

### Metadatos por página

Usa la Metadata API de Next.js. Cada página lleva su propio title, description, canonical y Open Graph.

| Página | Title | H1 | Meta description |
|---|---|---|---|
| / | Automatización con IA para empresas \| ClicKonversion | (el del hero) | Trabajadores digitales con IA para contabilidad, operaciones, atención y marketing. Panel con tu ganancia real e Informe CEO diario en WhatsApp. |
| /automatizacion-con-ia | Automatización de empresas con IA: tu equipo de IA \| ClicKonversion | Automatiza tu empresa con un equipo de trabajadores de IA | Trabajadores de IA por área, con reglas de aprobación y un panel que muestra todo lo que hacen. Diagnóstico gratis. |
| /automatizacion-con-ia/trabajadores-de-ia | Trabajadores de IA para empresas: qué son y qué hacen \| ClicKonversion | Qué es un trabajador de IA y qué puede hacer en tu empresa | Un empleado digital con puesto, tareas y límites claros. Contabilidad, operaciones, atención y marketing. |
| /automatizacion-con-ia/panel-de-operaciones | Panel de operaciones y ganancia real \| ClicKonversion | Mira cuánto ganas de verdad en cada operación | Pedidos, facturas, cobros y costos en un solo panel, conectado a tu facturador. Informe CEO cada mañana. |
| /automatizacion-con-ia/operaciones | Seguimiento automático de pedidos con IA \| ClicKonversion | Tu cliente sabe en qué va su pedido sin escribirte | Un trabajador de IA avisa a cada cliente el estado de su pedido o servicio y te alerta cuando algo se atrasa. |
| /seo | Agencia SEO en Venezuela para LATAM \| ClicKonversion | SEO técnico, local y on-page que trae clientes | Auditoría técnica, Google Business Profile, contenido y visibilidad en ChatGPT. Reportes que entiendes. |
| /publicidad/meta-ads | Meta Ads a WhatsApp para pymes \| ClicKonversion | Anuncios en Meta que terminan en un chat de WhatsApp | Campañas, creativos y API de conversiones bien configurada. Revisión gratis de tu cuenta. |

### Schema JSON-LD

- Organization y WebSite en todo el sitio.
- Service en cada página de servicio, con areaServed: LATAM, España, EE. UU.
- Person para Arnaldo, Abisai y Yoli, enlazado a LinkedIn.
- BreadcrumbList.
- FAQPage en la home y en los pilares.

### Otras tareas técnicas

- **Duplicados en la portada:** las cintas animadas (marquees) repiten cada etiqueta 4 veces en el HTML. Marca las copias con `aria-hidden="true"` o genéralas por CSS, para que solo exista una versión legible.
- **sitemap.xml y robots.txt:** generarlos con app/sitemap.ts y app/robots.ts.
- **Renderizado:** las páginas de servicio deben ser estáticas (SSG), con todo el texto en el HTML inicial.
- **Rendimiento:** el video del hero lleva poster y carga diferida, sin bloquear el LCP. Meta: LCP < 2,5 s en móvil.
- **Migas de pan** en las páginas de servicio, y enlazado interno: cada página hija enlaza a su pilar y el pilar a todas sus hijas.
- **Idioma:** `lang="es"` en el HTML.
- **Medición:**
  - Eventos GA4 para clic en WhatsApp, envío de formulario y descarga del lead magnet.
  - UTM en todos los enlaces de WhatsApp con `utm_source=web&utm_medium=cta&utm_content=<pagina>`, para saber qué página trae cada chat.

---

## Al terminar cada fase

- Corre el build y el lint, y revisa que no queden errores.
- Lista las rutas nuevas y las redirecciones para que las pruebe.
- Dime qué textos dejaste como placeholder (precios, números del caso, testimonios).
