import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "que-es", label: "¿Qué es el Píxel de TikTok?" },
  { id: "instalacion", label: "Instalación paso a paso" },
  { id: "eventos", label: "Eventos estándar que debes medir" },
  { id: "verificar", label: "Cómo verificar que funciona" },
  { id: "vs-meta", label: "TikTok Pixel vs. Meta Pixel" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Puedo instalar el Píxel de TikTok sin saber programar?", a: "Sí. Si tu web está en Shopify, WooCommerce, Wix o Squarespace, TikTok tiene integraciones nativas que lo instalan automáticamente desde el panel. Para webs a medida necesitas añadir el código base en el head y los eventos en las páginas o acciones correspondientes." },
  { q: "¿El Píxel de TikTok funciona igual que el de Meta?", a: "Conceptualmente sí: ambos rastrean eventos en tu web para optimizar anuncios. La diferencia está en el ecosistema: TikTok tiene su propia API de eventos del servidor (Events API), su propia herramienta de diagnóstico (Pixel Helper) y sus propios nombres de eventos estándar." },
  { q: "¿Qué es el modo avanzado de coincidencia?", a: "Es una función que te permite enviar datos del cliente (email, teléfono, nombre) cifrados con SHA-256 junto con cada evento. Mejora la tasa de atribución y permite a TikTok encontrar mejores audiencias para tus anuncios. Es similar al Advanced Matching de Meta." },
  { q: "¿Cuántos píxeles puedo tener en TikTok Ads Manager?", a: "Puedes crear múltiples píxeles dentro de una misma cuenta de TikTok Ads. Lo recomendable es tener uno por dominio o propiedad web, para mantener los datos limpios y segmentados." },
]

const EVENTS: [string, string, string][] = [
  ["ViewContent", "El usuario ve una página de producto o servicio", "Audiencias de retargeting y optimización de tráfico"],
  ["AddToCart", "El usuario añade un producto al carrito", "Campañas de recuperación de carrito abandonado"],
  ["InitiateCheckout", "El usuario inicia el proceso de pago", "Señal de alta intención, muy valiosa para lookalikes"],
  ["Purchase", "Se completa una compra", "El evento más valioso — optimiza directamente por ventas"],
  ["Lead", "El usuario rellena un formulario o pide información", "Campañas de captación de leads, generación de audiencias"],
  ["CompleteRegistration", "El usuario se registra en tu plataforma", "Apps, servicios de suscripción, cursos online"],
]

const STEPS = [
  ["Crea el píxel en TikTok Ads Manager", "Ve a Assets > Events > Web Events > Manage. Haz clic en 'Create Pixel', dale un nombre descriptivo y elige 'TikTok Pixel' como método de conexión."],
  ["Instala el código base en tu web", "Copia el código base del píxel y pégalo en el <head> de todas las páginas. Si usas Shopify, WooCommerce o Wix, usa la integración nativa de la plataforma en lugar de copiar el código manualmente."],
  ["Añade los eventos de conversión", "En las páginas clave (producto, carrito, checkout, confirmación de pedido), añade el código del evento correspondiente. Cada evento debe llamarse con su nombre estándar de TikTok."],
  ["Activa el modo avanzado de coincidencia", "En la configuración del píxel, activa Advanced Matching. Envía email y teléfono del cliente cifrados con SHA-256. Esto mejora significativamente la calidad de la atribución."],
  ["Verifica con TikTok Pixel Helper", "Instala la extensión TikTok Pixel Helper en Chrome y navega por tu web. Te mostrará en tiempo real si el píxel está activo y si los eventos se disparan correctamente."],
  ["Prueba eventos en el Administrador", "En TikTok Ads Manager > Web Events > Test Events, puedes simular visitas y compras para confirmar que los eventos llegan bien antes de lanzar ninguna campaña."],
]

export function PixelDeTiktok() {
  return (
    <>
      <div id="resumen" style={{ background: "#010E25", border: "1.5px solid #FE5C02", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#FE5C02" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12, color: "#fff" }}>
          <li>El <strong style={{ color: "#fff" }}>Píxel de TikTok</strong> es un código que registra las acciones de los usuarios en tu web para que TikTok pueda <strong style={{ color: "#fff" }}>atribuir resultados a tus anuncios y optimizar las campañas</strong>.</li>
          <li>Los eventos que más importan son <strong style={{ color: "#fff" }}>Purchase</strong> (ventas), <strong style={{ color: "#fff" }}>Lead</strong> (formularios) e <strong style={{ color: "#fff" }}>InitiateCheckout</strong> (intención alta de compra).</li>
          <li>Sin el píxel activo, TikTok vuela a ciegas: no sabe a quién mostrarle tus anuncios ni si están funcionando.</li>
          <li>TikTok también tiene su propia <strong style={{ color: "#fff" }}>API de eventos del servidor</strong> (Events API) para complementar el píxel — igual que Meta.</li>
        </ul>
      </div>

      <h2 id="que-es">¿Qué es el Píxel de TikTok?</h2>
      <p>El Píxel de TikTok es un fragmento de código JavaScript que instalas en tu web. Cada vez que alguien visita una página, hace clic, añade al carrito o completa una compra, el píxel registra esa acción y se la envía a TikTok.</p>
      <p>Con esos datos, TikTok puede hacer tres cosas críticas para tus anuncios:</p>
      <ul className="ck-bul">
        <li><strong>Medir</strong> cuántas ventas, leads o visitas vienen de tus campañas.</li>
        <li><strong>Optimizar</strong> a quién muestra los anuncios, buscando a las personas más parecidas a las que sí convierten.</li>
        <li><strong>Crear audiencias de retargeting</strong> con personas que ya visitaron tu web pero no compraron.</li>
      </ul>
      <p>Sin el píxel instalado y configurado correctamente, estás pagando por anuncios sin poder medir si funcionan ni mejorar los resultados con el tiempo.</p>

      <h2 id="instalacion">Instalación paso a paso</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {STEPS.map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="eventos">Eventos estándar que debes medir</h2>
      <p>TikTok define eventos estándar con nombres específicos. Es importante usar exactamente esos nombres para que TikTok pueda reconocerlos y optimizar tus campañas con ellos.</p>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Evento</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Cuándo se dispara</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Para qué sirve</th>
          </tr></thead>
          <tbody>
            {EVENTS.map(([e, c, s]) => (
              <tr key={e}>
                <th scope="row" style={{ padding: "14px 18px", fontWeight: 700, borderTop: "1px solid rgba(1,14,37,.1)", textAlign: "left" }}>
                  <code className="ck-mono" style={{ fontSize: 14 }}>{e}</code>
                </th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{c}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div style={{ marginTop: 22, background: "#010E25", color: "#fff", borderRadius: 22, padding: "22px 24px", overflowX: "auto" }}>
        <span className="ck-mono" style={{ display: "block", fontSize: 12, letterSpacing: ".08em", color: "rgba(255,255,255,.6)", marginBottom: 12 }}>EJEMPLO · EVENTO PURCHASE EN JAVASCRIPT</span>
        <pre className="ck-mono" style={{ margin: 0, fontSize: 13, lineHeight: 1.7, whiteSpace: "pre" }}>{`ttq.track('Purchase', {
  content_id: 'SKU-001',
  content_type: 'product',
  content_name: 'Nombre del producto',
  quantity: 1,
  price: 49.99,
  value: 49.99,
  currency: 'USD'
})`}</pre>
      </div>

      <h2 id="verificar">Cómo verificar que el píxel funciona</h2>
      <ul className="ck-bul">
        <li><strong>TikTok Pixel Helper:</strong> extensión de Chrome que muestra en tiempo real si el píxel está activo en cada página y si los eventos se disparan con los parámetros correctos.</li>
        <li><strong>Test Events en TikTok Ads Manager:</strong> en Assets &gt; Web Events &gt; tu píxel &gt; Test Events, puedes navegar por tu web y ver los eventos llegar en tiempo real.</li>
        <li><strong>Revisar en 24 horas:</strong> si el píxel está bien instalado, el Ads Manager mostrará actividad en la sección de eventos en menos de 24 horas desde la instalación.</li>
      </ul>
      <div style={{ marginTop: 22, display: "flex", gap: 14, background: "#FFDCC7", borderRadius: 20, padding: "18px 20px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#FE5C02", border: "1.5px solid #010E25", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontWeight: 700 }}>!</span>
        <p style={{ margin: 0 }}><strong>Punto crítico:</strong> si ves el evento Purchase dispararse dos veces por una misma compra, estás contando doble. Revisa que el código del evento no esté duplicado en la página de confirmación.</p>
      </div>

      <h2 id="vs-meta">TikTok Pixel vs. Meta Pixel</h2>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 480, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 18px" }} />
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>TikTok Pixel</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Meta Pixel</th>
          </tr></thead>
          <tbody>
            {[
              ["API de servidor", "Events API", "Conversions API (CAPI)"],
              ["Extensión de verificación", "TikTok Pixel Helper", "Meta Pixel Helper"],
              ["Atribución por defecto", "7 días clic, 1 día view", "7 días clic, 1 día view"],
              ["Matching avanzado", "Advanced Matching (email, tel, nombre)", "Advanced Matching (email, tel, etc.)"],
              ["Plataformas con integración nativa", "Shopify, WooCommerce, Wix, BigCommerce", "Shopify, WooCommerce, Wix, BigCommerce y más"],
            ].map(([h, a, b]) => (
              <tr key={h}>
                <th scope="row" style={{ padding: "14px 18px", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)", textAlign: "left" }}>{h}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{a}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#FFDCC7" }}>¿quieres que lo instalemos por ti?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Instalamos el Píxel de TikTok con todos sus eventos y lo verificamos.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/pricing">Ver precios ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero instalar y configurar el Píxel de TikTok en mi web")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
        </div>
      </div>

      <h2 id="faq">Preguntas frecuentes</h2>
      <div style={{ marginTop: 12 }}>
        {FAQS.map((f, i) => (
          <details key={f.q} className="ck-faq" open={i === 0}>
            <summary>{f.q}<span className="ck-plus" aria-hidden="true"><svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round"><path d="M12 5v14M5 12h14" /></svg></span></summary>
            <p style={{ margin: 0 }}>{f.a}</p>
          </details>
        ))}
      </div>
    </>
  )
}
