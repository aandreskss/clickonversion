import Link from "next/link"
import { waLink } from "@/lib/whatsapp"

export const TOC = [
  { id: "resumen", label: "En resumen" },
  { id: "presupuesto-minimo", label: "El presupuesto mínimo para aprender" },
  { id: "estructura", label: "Cómo estructurar una campaña pequeña" },
  { id: "semana-1", label: "Qué medir la primera semana" },
  { id: "senal-buena", label: "Señales de que va bien" },
  { id: "senal-mala", label: "Señales de que algo falla" },
  { id: "cuando-escalar", label: "Cuándo subir el presupuesto" },
  { id: "faq", label: "Preguntas frecuentes" },
]

export const FAQS = [
  { q: "¿Cuánto es lo mínimo para empezar en Meta Ads?", a: "Con $5–$10 diarios puedes aprender si un anuncio funciona, pero debes mantenerlo al menos 7 días seguidos para que el algoritmo salga de la fase de aprendizaje. Por debajo de eso, los datos son demasiado escasos para tomar decisiones." },
  { q: "¿Cuánto tiempo lleva ver resultados?", a: "Los primeros resultados llegan en 7–14 días. Resultados consistentes y escalables, entre 4 y 8 semanas. Depende mucho de tu producto, tu oferta y cuánto tiempo lleva el píxel aprendiendo de tus clientes reales." },
  { q: "¿Mejor muchos anuncios pequeños o uno grande con más presupuesto?", a: "Al principio es mejor concentrar el presupuesto en 2–3 anuncios con la misma audiencia para que el algoritmo aprenda más rápido. Una vez que encuentras lo que funciona, escalas ese anuncio gradualmente." },
  { q: "¿Qué es el CPR y por qué importa?", a: "CPR (Costo por Resultado) es cuánto te cuesta lograr la acción que quieres: un mensaje, un clic, un registro, una compra. Es la métrica más directa para saber si una campaña es rentable. Todo lo demás — clics, impresiones, alcance — importa menos." },
]

const METRICS: [string, string, string][] = [
  ["CPM (costo por mil impresiones)", "$4–$12 en promedio", "Si es muy alto (>$20), el público es muy competido o el anuncio tiene baja relevancia."],
  ["CTR (tasa de clics)", "1%–3% es normal", "Menos de 0.5% suele indicar que el copy o la imagen no enganchan."],
  ["Frecuencia", "1.5–2.5 en 7 días", "Más de 3 significa que las mismas personas ven el anuncio demasiado veces — reduce audiencia."],
  ["CPR (costo por resultado)", "Depende de tu meta", "Debe ser menor que el valor que te genera ese resultado. Si no, pierdes dinero."],
]

export function CuantoInvertirMetaAds() {
  return (
    <>
      <div id="resumen" style={{ background: "#FFDCC7", border: "1.5px solid #010E25", borderRadius: 26, padding: "26px 28px", scrollMarginTop: 110 }}>
        <span className="ck-mono" style={{ fontSize: 13, letterSpacing: ".08em", color: "#7A3200" }}>EN RESUMEN</span>
        <ul className="ck-bul" style={{ marginTop: 12 }}>
          <li>El presupuesto mínimo para <strong>aprender</strong> es <strong>$5–$10 diarios durante al menos 7 días</strong>. Por debajo de eso, los datos no son suficientes para decidir nada.</li>
          <li>La primera semana no estás buscando ventas: estás recolectando datos sobre qué anuncio, qué público y qué mensaje resuena.</li>
          <li>Las métricas que importan al principio son <strong>CPR (costo por resultado)</strong> y <strong>CTR</strong>. El resto son contexto, no decisión.</li>
          <li>Solo escala el presupuesto cuando un anuncio ha demostrado <strong>resultados consistentes durante 7–14 días seguidos</strong>.</li>
        </ul>
      </div>

      <h2 id="presupuesto-minimo">El presupuesto mínimo para aprender</h2>
      <p>Una de las preguntas más comunes: <em>"¿Con cuánto puedo empezar en Meta Ads?"</em> La respuesta honesta es que depende de tu objetivo, pero hay un piso operativo.</p>
      <p>Meta necesita <strong>50 eventos de conversión por semana</strong> para que el algoritmo aprenda correctamente y salga de la fase de aprendizaje. Si tu objetivo es que la gente te escriba por WhatsApp y eso cuesta $2 por mensaje, necesitas $100 a la semana solo para darle al algoritmo suficiente información.</p>
      <p>Si tu objetivo es tráfico o alcance, el presupuesto mínimo útil baja. Pero si quieres ventas o leads de calidad, el mínimo real está en <strong>$7–$15 por día</strong>, sostenidos durante al menos 2 semanas.</p>
      <div style={{ marginTop: 22, display: "flex", gap: 14, background: "#FFDCC7", borderRadius: 20, padding: "18px 20px" }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#FE5C02", border: "1.5px solid #010E25", display: "flex", alignItems: "center", justifyContent: "center", flex: "none", fontWeight: 700 }}>!</span>
        <p style={{ margin: 0 }}><strong>Error frecuente:</strong> poner $3 diarios y apagar la campaña a los 3 días porque "no funcionó". Con ese presupuesto y ese tiempo, el algoritmo ni empieza a aprender.</p>
      </div>

      <h2 id="estructura">Cómo estructurar una campaña pequeña</h2>
      <p>Con presupuesto limitado, la simplicidad gana. No necesitas múltiples conjuntos de anuncios ni docenas de creatividades. Necesitas concentrar el presupuesto para que el algoritmo aprenda rápido.</p>
      <ol style={{ listStyle: "none", margin: "22px 0 0", padding: 0, display: "flex", flexDirection: "column", gap: 12 }}>
        {[
          ["1 campaña", "Con un único objetivo: el que más se alinea con tu meta de negocio. Si quieres mensajes por WhatsApp, usa 'Interacción > Mensajes'. Si quieres visitas a tu web, usa 'Tráfico'."],
          ["1 conjunto de anuncios", "Con Advantage+ Audience (el modo automático de Meta). Deja que el algoritmo encuentre al público — tú no tienes suficiente data todavía para segmentar con precisión."],
          ["2–3 creatividades diferentes", "Prueba un video corto (15–30 seg), una imagen con texto directo y una imagen de producto/servicio. Mismo copy, distintas visuales — o lo contrario. Aprenderás qué formato resuena."],
        ].map(([t, d], i) => (
          <li key={t} className="ck-lift" style={{ display: "flex", gap: 18, background: "#fff", border: "1.5px solid rgba(1,14,37,.12)", borderRadius: 22, padding: "20px 22px" }}>
            <span style={{ flex: "none", width: 44, height: 44, borderRadius: "50%", background: "#010E25", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18 }}>{i + 1}</span>
            <div><h3 style={{ margin: 0, fontSize: 20 }}>{t}</h3><p style={{ marginTop: 6, fontSize: 16 }}>{d}</p></div>
          </li>
        ))}
      </ol>

      <h2 id="semana-1">Qué medir la primera semana</h2>
      <p>La primera semana no es para vender. Es para aprender. Meta te está mostrando tu anuncio a una muestra de personas mientras su algoritmo encuentra el patrón de quién responde mejor. Tu trabajo es no tomar decisiones impulsivas con datos incompletos.</p>
      <p>Lo que sí debes revisar diariamente:</p>
      <div style={{ marginTop: 22, overflowX: "auto", border: "1.5px solid #010E25", borderRadius: 22, background: "#fff" }}>
        <table style={{ width: "100%", minWidth: 520, borderCollapse: "collapse", fontSize: 16 }}>
          <thead><tr style={{ background: "#010E25", color: "#fff", textAlign: "left" }}>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Métrica</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Referencia</th>
            <th scope="col" style={{ padding: "14px 18px", fontWeight: 600 }}>Qué indica si está fuera de rango</th>
          </tr></thead>
          <tbody>
            {METRICS.map(([m, r, i]) => (
              <tr key={m}>
                <th scope="row" style={{ padding: "14px 18px", fontWeight: 600, borderTop: "1px solid rgba(1,14,37,.1)", textAlign: "left" }}>{m}</th>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{r}</td>
                <td style={{ padding: "14px 18px", borderTop: "1px solid rgba(1,14,37,.1)" }}>{i}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="senal-buena">Señales de que va bien</h2>
      <ul className="ck-bul">
        <li>El CPR baja después de los primeros 3–4 días (el algoritmo está aprendiendo).</li>
        <li>Tienes mensajes, registros o visitas de personas que encajan con tu cliente ideal.</li>
        <li>El CTR supera el 1% de forma consistente.</li>
        <li>Los comentarios en el anuncio son neutros o positivos.</li>
        <li>La frecuencia se mantiene por debajo de 2.5 en 7 días.</li>
      </ul>

      <h2 id="senal-mala">Señales de que algo falla</h2>
      <ul className="ck-bul">
        <li>El CPR es mayor que el beneficio que genera ese resultado. Estás perdiendo dinero en cada conversión.</li>
        <li>Muchas impresiones, cero clics (anuncio irrelevante o público equivocado).</li>
        <li>Muchos clics, nadie convierte (landing page o proceso de venta tiene un problema).</li>
        <li>El CTR empieza alto y cae en picada después de 5 días (el anuncio se agota — necesitas nueva creatividad).</li>
        <li>Comentarios negativos recurrentes sobre el precio, la calidad o el mensaje.</li>
      </ul>

      <h2 id="cuando-escalar">Cuándo subir el presupuesto</h2>
      <p>Escalar un anuncio que no funciona solo amplifica las pérdidas. Escalar uno que sí funciona puede multiplicar tus resultados. La regla práctica:</p>
      <ul className="ck-bul">
        <li><strong>Espera al menos 7 días</strong> con un anuncio antes de subir el presupuesto. El algoritmo necesita ese tiempo para estabilizarse.</li>
        <li>Cuando sí vayas a subir, <strong>hazlo en incrementos del 20–30%</strong> cada vez, no dupliques de golpe. Los saltos grandes reinician el aprendizaje.</li>
        <li>Si cambias cualquier parte del anuncio (copy, imagen, URL de destino) el algoritmo vuelve a la fase de aprendizaje. Haz cambios solo cuando sea necesario.</li>
      </ul>

      <div style={{ marginTop: 48, background: "#010E25", color: "#fff", borderRadius: 30, padding: "clamp(24px, 4vw, 40px)", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, maxWidth: 440 }}>
          <span className="ck-hand" style={{ fontSize: 28, color: "#FFDCC7" }}>¿listo para tu primera campaña?</span>
          <h3 style={{ margin: 0, fontSize: 28, color: "#fff" }}>Te ayudamos a estructurar, lanzar y optimizar tus Meta Ads.</h3>
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
          <Link className="ck-btn ck-btn-primary on-dark" href="/publicidad/meta-ads">Ver servicio ↗</Link>
          <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero lanzar mi primera campaña de Meta Ads")} target="_blank" rel="noopener noreferrer"><span className="ck-dot" />Preguntar</a>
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
