# Prompt para Claude Code

```text
Vamos a dejar listas SOLO estas 7 páginas de servicio: /servicios/seo, /servicios/local-seo, /servicios/meta-ads, /servicios/google-ads, /servicios/configuracion-api-de-conversiones, /servicios/ai-agents y /servicios/whatsapp-business. No toques ninguna otra página, ni brand.css, ni el navbar, ni servicios/[slug]/page.tsx, ni services.ts.

1. Lee docs/handoff/paginas-servicios/README.md. Ahí están el ángulo, los precios y las reglas de cada página. Las capturas de cómo deben verse están en docs/handoff/paginas-servicios/capturas/ (escritorio 1440 px y móvil 390 px).
2. El código ya está en src/components/brand/svc/ y en src/app/(marketing)/servicios/<slug>/page.tsx. Compáralo con la copia de docs/handoff/paginas-servicios/codigo/. Si algo falta o es distinto, avísame qué cambió y restaura la versión de codigo/.
3. Corre npx tsc --noEmit y npx eslint sobre src/components/brand/svc y las 7 carpetas de servicios. Si .next tiene tipos viejos de /services, bórralos (.next/types y .next/dev/types) antes del tsc.
4. Corre npm run build. Confirma que las 7 rutas salen estáticas (○) y que el resto de /servicios/[slug] sigue funcionando.
5. Revisa las 7 páginas con Playwright a 360, 390, 768 y 1440 px:
   - Sin scroll horizontal. Los carruseles de móvil deslizan a propósito.
   - En móvil los botones del hero ocupan todo el ancho.
   - El acordeón de preguntas frecuentes abre y cierra.
   - Los enlaces internos (otros servicios, /pricing, /blog/..., /projects, /about/abisai) no dan 404.
   Compara con las capturas y corrige cualquier diferencia visible sin cambiar el diseño.
6. SEO: confirma que title, meta description, canonical, H1 y JSON-LD (Service + FAQPage + BreadcrumbList) son distintos en las 7 páginas.
7. Muéstrame un resumen. Después haz UN commit solo con estos archivos:
   - src/components/brand/svc/
   - las 7 carpetas src/app/(marketing)/servicios/<slug>/
   - docs/handoff/paginas-servicios/
   Mensaje: "feat(servicios): páginas únicas de SEO, SEO local, Meta Ads, Google Ads, API de conversiones, agentes IA y WhatsApp Business"
   No incluyas .gitignore, CLAUDE.md ni nada más. No hagas push.
```
