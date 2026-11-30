import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "que-son", label: "¿Qué son las conversiones mejoradas?" },
  { id: "web-leads", label: "Para web y para leads" },
  { id: "activar", label: "Cómo activarlas paso a paso" },
  { id: "offline", label: "Ventas que cierras fuera de la web" },
  { id: "verificar", label: "Cómo saber si funcionan" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Las conversiones mejoradas reemplazan a la etiqueta de conversión?", a: "No. Complementan la etiqueta de Google: la conversión se sigue midiendo igual, pero además envía datos del cliente cifrados para recuperar conversiones que de otra forma se perderían." },
  { q: "¿Es seguro enviar el correo de mis clientes a Google?", a: "Los datos se cifran con SHA-256 antes de enviarse y Google los usa para hacer coincidencias. Igual debes aceptar las condiciones de datos de clientes y mencionarlo en tu política de privacidad." },
  { q: "¿Qué es Data Manager?", a: "Es la herramienta de Google Ads para conectar e importar tus datos propios, como ventas de un CRM. Google la recomienda como la forma más simple de importar conversiones de leads." },
  { q: "¿Cuánto tarda en verse el efecto?", a: "El diagnóstico suele mostrar datos a los pocos días. La mejora en las pujas automáticas se nota a medida que Google acumula conversiones recuperadas, normalmente en algunas semanas." },
]

export function ConversionesMejoradasGoogleAds() {
  return (
    <>
      <div id="resumen" style={{ background: "#D6EBFF", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#003367" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>Las <strong>conversiones mejoradas</strong> envían a Google datos del cliente cifrados (correo, teléfono) junto con cada conversión, para medir mejor.</li>
          <li>Google <strong>unificó</strong> las conversiones mejoradas para web y para leads en un solo ajuste.</li>
          <li>Para ventas que cierras fuera de la web, Google recomienda importarlas con <strong>Data Manager</strong>; la importación clásica de conversiones offline quedó como función antigua.</li>
          <li>Es el equivalente en Google de lo que hace la <Link href="/blog/api-de-conversiones-meta">API de conversiones</Link> en Meta.</li>
        </ul>
      </div>

      <h2 id="que-son">¿Qué son las conversiones mejoradas de Google Ads?</h2>
      <p>La etiqueta de conversión de Google funciona con cookies del navegador. Cuando las cookies se bloquean, o cuando alguien hace clic en el celular y compra en la computadora, la conversión se pierde.</p>
      <p>Las conversiones mejoradas agregan una pieza más: en el momento de la conversión, la etiqueta toma el correo o el teléfono que la persona escribió en tu formulario, los cifra y se los envía a Google. Google los compara con las cuentas en las que la gente inició sesión y recupera conversiones que antes no veía. Con más datos, las <Link href="/servicios/google-ads">campañas de Google Ads</Link> con pujas automáticas optimizan mejor.</p>

      <h2 id="web-leads">Conversiones mejoradas para web y para leads</h2>
      <p>Antes eran dos funciones separadas; hoy Google las maneja con un solo interruptor. Igual conviene entender la diferencia:</p>
      <ul className="ck-bul">
        <li><strong>Para web:</strong> la conversión ocurre en tu sitio (una compra, un registro). La etiqueta envía los datos del cliente en ese momento.</li>
        <li><strong>Para leads:</strong> la persona deja sus datos en tu web, pero la venta se cierra después, por teléfono, WhatsApp o en el CRM. La etiqueta captura los datos del formulario y luego tú importas la venta cerrada con esos mismos datos.</li>
      </ul>

      <h2 id="activar">Cómo activarlas paso a paso</h2>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["Revisa que tu formulario pida correo o teléfono", "Sin datos propios del cliente no hay nada que mejorar. Anota las URL donde están tus formularios de contacto o compra."],
          ["Actívalas en Google Ads", "Ve a Objetivos › Conversiones › Configuración, activa las conversiones mejoradas y acepta las condiciones de datos de clientes."],
          ["Elige el método", "Etiqueta de Google, Google Tag Manager o la API. Si ya usas Tag Manager, lo normal es seguir por ahí."],
          ["Indica dónde están los datos", "La etiqueta puede detectar el correo automáticamente, o puedes indicarle el campo exacto del formulario (configuración manual) o pasarlo por código."],
          ["Prueba antes de publicar", "Usa el modo de vista previa de Tag Manager o Tag Assistant y completa el formulario para confirmar que los datos se capturan."],
        ].map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="offline">Ventas que cierras fuera de la web</h2>
      <p>Si vendes por WhatsApp o tu equipo cierra por teléfono, la conversión que importa no es «llenó el formulario», sino «compró». Para eso existe la importación de conversiones de leads:</p>
      <ul className="ck-bul">
        <li>Crea una acción de conversión para la venta cerrada (o para el lead calificado).</li>
        <li>Importa esas ventas con <strong>Data Manager</strong>, desde la misma cuenta de Google Ads, con el correo o teléfono del cliente y, si lo tienes, el GCLID.</li>
        <li>Sube <strong>todas</strong> las ventas de ese evento, no solo las que crees que vinieron de Google. Google lo pide para que la medición funcione bien.</li>
      </ul>
      <div style={{ marginTop: 22, display: "flex", gap: 14, background: "#FFDCC7", borderRadius: 20, padding: "18px 20px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#FE5C02", border: "1.5px solid #010E25", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontWeight: 700 }}>!</span>
        <p style={{ margin: 0 }}><strong>Si importas por API:</strong> desde el 15 de junio de 2026, las importaciones de conversiones offline y de conversiones mejoradas para leads pasan a la API de Data Manager y dejan de aceptarse en la API de Google Ads. Si tienes una integración vieja, revísala.</p>
      </div>
      <p>Del lado de Meta, el proceso equivalente lo explicamos en <Link href="/blog/conversiones-offline-meta">conversiones offline en Meta</Link>.</p>

      <h2 id="verificar">Cómo saber si funcionan</h2>
      <p>Google Ads tiene un informe de diagnóstico de conversiones mejoradas. Lo encuentras en Objetivos › Conversiones, dentro de la acción de conversión. El estado ideal es «Excelente»; si aparece «Bueno» o una advertencia, el propio informe dice qué falta, por ejemplo, que pocos eventos llevan correo o que los datos no tienen el formato correcto.</p>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#D6EBFF" }}>¿lo dejamos listo?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Configuramos conversiones, conversiones mejoradas y GA4 en tu cuenta.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/servicios/configuracion-api-de-conversiones">Ver el servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero configurar las conversiones de Google Ads")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
