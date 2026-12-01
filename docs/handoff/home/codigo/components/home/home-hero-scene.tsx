"use client"

import { useRef, useState } from "react"
import { LogoSymbol } from "@/components/ui/logo-wordmark"

const REST = { rx: 6, ry: -10 }

const TEAM = [
  { i: "CC", n: "Contabilidad y cobranza", bg: "#D3F2E3" },
  { i: "OP", n: "Operaciones y seguimiento", bg: "#D6EBFF" },
  { i: "RD", n: "Revisión de documentos", bg: "#E4DEFF" },
  { i: "VA", n: "Ventas y atención (WhatsApp)", bg: "#FFDCC7" },
  { i: "MK", n: "Marketing", bg: "#FFF8F0" },
]

const FEED = [
  { k: "[CONTABILIDAD]", t: "facturas cruzadas ✓" },
  { k: "[OPERACIONES]", t: "cliente avisado ✓" },
  { k: "[ATENCIÓN]", t: "respondiendo ●", hot: true },
  { k: "[MARKETING]", t: "post agendado ✓" },
]

/** Escena 3D del hero: el organigrama de tu equipo digital, el panel detrás
 *  y el Informe CEO llegando a WhatsApp. Gira con el cursor; en móvil queda fija. */
export function HomeHeroScene() {
  const [t, setT] = useState(REST)
  const frame = useRef<number | null>(null)

  function onMove(e: React.MouseEvent<HTMLDivElement>) {
    const r = e.currentTarget.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    if (frame.current) cancelAnimationFrame(frame.current)
    frame.current = requestAnimationFrame(() => setT({ rx: REST.rx - y * 20, ry: REST.ry + x * 26 }))
  }

  return (
    <div className="hm-scene-wrap" onMouseMove={onMove} onMouseLeave={() => setT(REST)} aria-hidden="true">
      <div className="hm-scene" style={{ transform: `rotateX(${t.rx}deg) rotateY(${t.ry}deg)` }}>
        {/* Detrás: el panel de operaciones */}
        <div className="hm-layer hm-panel">
          <span className="ck-mono hm-panel-k">PANEL DE OPERACIONES</span>
          {FEED.map((f) => (
            <span key={f.k} className={`ck-mono hm-feed${f.hot ? " is-hot" : ""}`}><b>{f.k}</b> {f.t}</span>
          ))}
        </div>

        {/* Centro: el organigrama */}
        <div className="hm-layer hm-org">
          <div className="hm-boss">
            <span className="hm-boss-av"><LogoSymbol size={26} inverted /></span>
            <div>
              <strong>CEO / dueño</strong>
              <small>Recibe el Informe CEO</small>
            </div>
          </div>
          <i className="hm-org-line" />
          <ul>
            {TEAM.map((w) => (
              <li key={w.i}>
                <span className="hm-av" style={{ background: w.bg }}>{w.i}</span>
                <b>{w.n}</b>
                <span className="ck-mono hm-on"><i />Reporta a: ti</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Flotantes */}
        <div className="hm-layer hm-f-time"><div className="ck-bob-3 hm-pill">✓ 7:00 a.m.</div></div>
        <div className="hm-layer hm-f-tag"><div className="ck-bob-4"><span className="ck-tag" style={{ background: "#E4DEFF" }}>[IA]</span></div></div>
        <div className="hm-layer hm-f-wa">
          <div className="ck-bob-2 hm-wa">
            <span className="ck-mono">WHATSAPP · 7:00 A. M.</span>
            <strong>Informe CEO</strong>
            <p>Tu resumen de hoy ya está listo.</p>
          </div>
        </div>
        <div className="hm-layer hm-f-years">
          <div className="ck-bob hm-years">
            <span>8<em>+</em></span>
            <small className="ck-mono">AÑOS · MARKETING, VENTAS Y SOPORTE</small>
          </div>
        </div>
        <div className="hm-layer hm-f-logo"><div className="ck-bob-3 hm-logo"><LogoSymbol size={56} /></div></div>
      </div>
    </div>
  )
}
