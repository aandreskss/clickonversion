# Páginas de servicio únicas (7)

Diseño y código de 7 páginas de servicio, cada una con su propio ángulo, visual, secciones, preguntas frecuentes y variante de precios. Antes todas usaban la plantilla genérica `servicios/[slug]`. Las rutas estáticas nuevas tienen prioridad sobre `[slug]`, que se queda para el resto de servicios.

| Ruta | Ángulo | Color | Visual del hero | Precios |
|------|--------|-------|-----------------|---------|
| `/servicios/seo` | Que te encuentren cuando ya te buscan (Google + IA) | Celeste | Resultado de Google + AI Overview | Auditoría $120 · SEO mensual desde $250/mes · Visibilidad en IA desde $200/mes |
| `/servicios/local-seo` | Gana el mapa de tu ciudad | Menta | Mapa con pines + local pack | SEO local $180 · Multi-ubicación a cotizar |
| `/servicios/meta-ads` | Anuncios que terminan en un chat | Durazno | Anuncio de Instagram + mensaje de WhatsApp | Gestión desde $150/mes · Pack 4 anuncios $120 · Plan Crecimiento $630/mes + $150 |
| `/servicios/google-ads` | Aparece cuando te necesitan (intención) | Marino + durazno | Anuncio «Patrocinado» en Google | Gestión desde $150/mes · Plan Escala $1.190/mes + $350 |
| `/servicios/configuracion-api-de-conversiones` | ¿Tu píxel ve todas tus ventas? | Marino + lavanda | Navegador + servidor con el mismo event_id | Meta $150 · Multicanal $290 · Avanzado desde $490 |
| `/servicios/ai-agents` | Un agente que responde a las 3 a. m. | Lavanda | Conversación con agente que agenda | Agente IA desde $350 · Plan Escala $1.190/mes + $350 |
| `/servicios/whatsapp-business` | A la API oficial sin perder tu número | Menta | Estado del alta paso a paso | Alta $120 · Soporte Meta desde $90 · Automatización desde $280 |

Los precios salen de la página de precios (`pricing-grid.tsx` y `pricing-packages.tsx`). Los de la API de conversiones salen de `services.ts`. Los planes de `services.ts` para estos servicios (por ejemplo, SEO desde $800/mes) ya no se muestran en estas páginas.

## Archivos

| Archivo | Qué hace |
|---------|----------|
| `src/components/brand/svc/svc.css` | Estilos de las 7 páginas: compartido `sv-*` y uno por página (`seo-`, `ls-`, `ma-`, `ga-`, `capi-`, `ai-`, `wa-`), con móvil para ≤ 1080, ≤ 960 y ≤ 640 px. No toca `brand.css`. |
| `src/components/brand/svc/svc-shared.tsx` | Migas, JSON-LD (Service + FAQPage + BreadcrumbList), FAQ en acordeón, precios con 4 variantes, enlaces relacionados y CTA. |
| `src/components/brand/svc/*-page.tsx` | Una página por servicio. |
| `src/app/(marketing)/servicios/<slug>/page.tsx` | Metadata única (title, description, canonical, Open Graph) y render. |

En `docs/handoff/paginas-servicios/codigo/` hay una copia exacta de referencia, y en `capturas/` está el aspecto esperado a 1440 px y a 390 px.

## SEO

- Cada página tiene title, description, H1, secciones y FAQ propios. Ningún texto se repite entre páginas.
- Enlaces internos entre servicios relacionados y hacia los artículos del blog que ya existen: `seo-tecnico-errores`, `seo-local-google-maps-ia`, `cuanto-invertir-meta-ads`, `api-de-conversiones-meta`, `pixel-de-tiktok`, `agentes-ia-whatsapp` y `whatsapp-business-crm`.

## Reglas respetadas

- El naranja nunca es fondo de sección.
- Los mocks (Google, mapa, Instagram, chats) llevan la etiqueta «Ejemplo ilustrativo». No usan logos de terceros.
- Las cifras de Meta Ads (Savaya: 64+ campañas, 9,04M+ impresiones, 3,66M+ alcance) son reales y salen del brochure de Abisai.
- No hay reseñas ni resultados inventados.
