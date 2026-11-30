import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "antes", label: "Antes de empezar" },
  { id: "shopify", label: "Cómo activarla en Shopify" },
  { id: "woocommerce", label: "Cómo activarla en WooCommerce" },
  { id: "duplicados", label: "El error más común: el doble píxel" },
  { id: "verificar", label: "Cómo comprobar que funciona" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Qué nivel de datos elijo en Shopify?", a: "Los niveles Mejorado y Máximo usan la API de conversiones además del píxel. El Estándar solo comparte el comportamiento en la tienda. Para campañas de ventas, lo habitual es Máximo, siempre que tu política de privacidad lo cubra." },
  { q: "¿Necesito Google Tag Manager en Shopify?", a: "No para lo básico. La app oficial de Facebook e Instagram ya envía las compras desde el servidor. Tag Manager solo tiene sentido si necesitas eventos personalizados o un control más fino." },
  { q: "¿Qué plugin uso en WooCommerce?", a: "Empieza por el plugin oficial, Facebook for WooCommerce, que conecta el píxel y la API de conversiones. Lo importante es que solo un plugin envíe los eventos de compra." },
  { q: "¿Por qué veo menos compras en Meta que en mi tienda?", a: "Es normal que no coincidan al 100%: Meta solo cuenta las compras que puede relacionar con una persona que vio o tocó tus anuncios, dentro de su ventana de atribución." },
]

export function ApiConversionesShopifyWoocommerce() {
  return (
    <>
      <div id="resumen" style={{ background: "#FFDCC7", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#8A3300" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>En <strong>Shopify</strong>, la <Link href="/blog/api-de-conversiones-meta">API de conversiones</Link> se activa desde la app oficial de Facebook e Instagram, eligiendo el nivel de datos Mejorado o Máximo.</li>
          <li>En <strong>WooCommerce</strong>, el camino más simple es el plugin oficial Facebook for WooCommerce.</li>
          <li>El error más común no es técnico: es tener <strong>dos píxeles o dos plugins</strong> enviando la misma compra.</li>
          <li>Siempre verifica en el Administrador de eventos que las compras lleguen «del navegador y del servidor» y se deduplican.</li>
        </ul>
      </div>

      <h2 id="antes">Antes de empezar</h2>
      <p>Ten a mano tres cosas: acceso de administrador a tu tienda, acceso al <strong>Business Manager</strong> donde vive tu píxel (o conjunto de datos) y la lista de lugares donde podría estar instalado el píxel hoy: el tema, Tag Manager, otra app o un plugin viejo. Ese inventario te va a ahorrar el problema de los eventos duplicados.</p>

      <h2 id="shopify">Cómo activar la API de conversiones en Shopify</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Instala la app oficial", "En el admin de Shopify, agrega el canal de ventas «Facebook & Instagram» de Meta y conecta tu Business Manager, tu página y tu cuenta publicitaria."],
          ["Conecta tu píxel", "En la configuración de la app, en «Compartir datos», conecta el píxel que ya usas en tus campañas. No crees uno nuevo si ya tienes historial."],
          ["Elige el nivel de datos", "Estándar solo comparte comportamiento. Mejorado y Máximo usan también la API de conversiones, que envía la compra de servidor a servidor y no la frenan los bloqueadores."],
          ["Quita el píxel viejo", "Si el píxel también está pegado en el tema o en Tag Manager, elimínalo de ahí. La app ya se encarga de los eventos."],
        ].map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>
      <p>Un detalle: los niveles Mejorado y Máximo comparten datos personales de tus clientes (como correo o ubicación) para que Meta los reconozca. Asegúrate de que tu política de privacidad lo diga.</p>

      <h2 id="woocommerce">Cómo activar la API de conversiones en WooCommerce</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Instala Facebook for WooCommerce", "Es el plugin oficial. Desde WordPress › Plugins › Añadir nuevo, búscalo, instálalo y actívalo."],
          ["Conecta con Meta", "El asistente te pide iniciar sesión y elegir tu Business Manager, tu píxel y tu catálogo. Al terminar, el plugin envía eventos desde el navegador y desde el servidor."],
          ["Revisa otros plugins", "Si tenías otro plugin de píxel, o el código pegado en el tema, desactívalo. Dos plugins enviando Purchase es la receta perfecta para contar doble."],
          ["Prueba una compra", "Haz un pedido de prueba (puedes usar un cupón del 100%) y revisa el Administrador de eventos."],
        ].map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>
      <p>Si tu tienda tiene un checkout muy personalizado o pagos que confirman horas después (transferencias, pago contra entrega), puede convenir una integración propia que envíe la compra cuando el pedido pasa a «procesando» o «completado».</p>

      <h2 id="duplicados">El error más común: el doble píxel</h2>
      <p>Pasa muchísimo: el píxel quedó en el tema de hace dos años, alguien lo agregó en Tag Manager y además está la app oficial. Resultado: cada compra se cuenta dos o tres veces, el costo por compra se ve bajísimo y las decisiones salen mal.</p>
      <div style={{ marginTop: 22, display: "flex", gap: 14, background: "#FFDCC7", borderRadius: 20, padding: "18px 20px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#FE5C02", border: "1.5px solid #010E25", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontWeight: 700 }}>!</span>
        <p style={{ margin: 0 }}><strong>Regla simple:</strong> una sola fuente para los eventos del navegador y una sola para los del servidor. Y que las dos usen el mismo ID de evento, para que Meta las cuente como una.</p>
      </div>

      <h2 id="verificar">Cómo comprobar que funciona</h2>
      <ul className="ck-bul">
        <li><strong>Prueba de eventos:</strong> en el Administrador de eventos, abre la pestaña de prueba, navega tu tienda y haz una compra. Deberías ver los eventos llegar.</li>
        <li><strong>Origen del evento:</strong> en el resumen de Purchase, la conexión debe decir que llega del navegador y del servidor.</li>
        <li><strong>Deduplicación:</strong> en el detalle del evento, revisa que Meta esté deduplicando y no sumando.</li>
        <li><strong>Calidad de coincidencia:</strong> Meta recomienda una puntuación de 6 o más. Si está baja, faltan datos del cliente en los eventos.</li>
      </ul>
      <p>Si los números siguen sin cuadrar, en <Link href="/blog/meta-no-registra-conversiones">esta guía repasamos las causas más comunes</Link>.</p>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#FFDCC7" }}>¿tu tienda cuenta doble?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Revisamos tu tienda, limpiamos píxeles y dejamos la API bien conectada.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios/configuracion-api-de-conversiones">Ver el servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero revisar la API de conversiones de mi tienda")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
