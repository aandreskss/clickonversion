"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatedLogo } from "@/components/ui/animated-logo"
import { useCart } from "@/components/shop/cart-provider"
import { waLink } from "@/lib/whatsapp"

const NAV_LINKS = [
  { key: "services", href: "/servicios", label: "Servicios" },
  { key: "crm-whatsapp", href: "/servicios", label: "IA + WhatsApp" },
  { key: "pricing", href: "/pricing", label: "Precios" },
  { key: "projects", href: "/projects", label: "Proyectos" },
  { key: "apps", href: "/apps", label: "Apps" },
  { key: "about", href: "/about", label: "Quiénes somos" },
  { key: "blog", href: "/blog", label: "Blog" },
]

interface NavbarProps {
  active?: string
}

function CartIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h2.2l2.1 10.2a1.6 1.6 0 0 0 1.6 1.3h8.4a1.6 1.6 0 0 0 1.6-1.2L20.5 8H6.1" />
      <circle cx="9.5" cy="19.5" r="1.3" />
      <circle cx="17" cy="19.5" r="1.3" />
    </svg>
  )
}

function ServiciosMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", esc)
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc) }
  }, [open])

  return (
    <div ref={ref} className="ck-dd" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href="/servicios"
        className="ck-navlink ck-dd-btn"
        aria-current={active ? "page" : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => setOpen(true)}
      >
        Servicios
        <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
      </Link>
      {open && (
        <div className="ck-dd-panel" style={{ minWidth: 280 }}>

          {/* SEO */}
          <span className="ck-mono" style={{ fontSize: 11, color: "#5A6178", padding: "4px 12px" }}>SEO</span>
          <Link href="/servicios/seo" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D6EBFF" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-3.5-3.5" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>SEO</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Posiciónate donde buscan tus clientes</span>
            </span>
          </Link>
          <Link href="/servicios/local-seo" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D6EBFF" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>SEO Local</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Domina los resultados en tu ciudad</span>
            </span>
          </Link>

          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />

          {/* Publicidad */}
          <span className="ck-mono" style={{ fontSize: 11, color: "#5A6178", padding: "4px 12px" }}>PUBLICIDAD</span>
          <Link href="/servicios/meta-ads" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#FFDCC7" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Meta Ads</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Facebook e Instagram con resultados</span>
            </span>
          </Link>
          <Link href="/servicios/google-ads" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#FFDCC7" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v4l3 3" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Google Ads</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Captura búsquedas de alta intención</span>
            </span>
          </Link>
          <Link href="/servicios/configuracion-api-de-conversiones" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#FFDCC7" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM17.5 14v7M14 17.5h7" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>API de conversiones</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Mide cada venta con precisión</span>
            </span>
          </Link>

          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />
          <Link href="/servicios" className="ck-dd-item ck-dd-sub" onClick={() => setOpen(false)}>
            Ver todos los servicios <span className="ck-arrow">→</span>
          </Link>
        </div>
      )}
    </div>
  )
}

/** "Apps" lleva a /apps; al pasar el cursor (o con el teclado) despliega SyncLead. */
function AppsMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", esc)
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc) }
  }, [open])

  return (
    <div ref={ref} className="ck-dd" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href="/apps"
        className="ck-navlink ck-dd-btn"
        aria-current={active ? "page" : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => setOpen(true)}
      >
        Apps
        <span className="ck-dd-new">SYNCLEAD</span>
        <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
      </Link>
      {open && (
        <div className="ck-dd-panel">
          <Link href="/apps/synclead" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="5" height="16" rx="1.5" /><rect x="10" y="4" width="5" height="10" rx="1.5" /><rect x="17" y="4" width="4" height="13" rx="1.5" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 16 }}>SyncLead <span className="ck-mono" style={{ fontSize: 10.5, background: "#FE5C02", borderRadius: 6, padding: "2px 6px" }}>CRM</span></span>
              <span style={{ fontSize: 14, color: "#5A6178" }}>Tus leads de Meta Ads, con WhatsApp e IA</span>
            </span>
          </Link>
          <Link href="/apps/synclead#planes" className="ck-dd-item ck-dd-sub" onClick={() => setOpen(false)}>Planes y precios de SyncLead <span className="ck-arrow">→</span></Link>
          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />
          <Link href="/apps" className="ck-dd-item ck-dd-sub" onClick={() => setOpen(false)}>Ver todas las apps <span className="ck-arrow">→</span></Link>
        </div>
      )}
    </div>
  )
}

function WhatsappCrmMenu({ active }: { active: boolean }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    const esc = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false) }
    document.addEventListener("mousedown", close)
    document.addEventListener("keydown", esc)
    return () => { document.removeEventListener("mousedown", close); document.removeEventListener("keydown", esc) }
  }, [open])

  return (
    <div ref={ref} className="ck-dd" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href="/servicios#ia"
        className="ck-navlink ck-dd-btn"
        aria-current={active ? "page" : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => setOpen(true)}
      >
        IA + WhatsApp
        <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
      </Link>
      {open && (
        <div className="ck-dd-panel">
          {/* Agentes IA — estrella principal */}
          <Link href="/servicios/ai-agents" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#E4DEFF" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3" />
                <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M16.9 16.9l2.1 2.1M4.9 19.1l2.1-2.1M16.9 7.1l2.1-2.1" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 600, fontSize: 15 }}>Agentes de IA <span className="ck-mono" style={{ fontSize: 10, background: "#E4DEFF", borderRadius: 6, padding: "2px 6px" }}>24/7</span></span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Responde, califica y cierra ventas por WhatsApp</span>
            </span>
          </Link>
          {/* WhatsApp Business */}
          <Link href="/servicios/whatsapp-business" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D3F2E3" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>WhatsApp Business API</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Alta, verificación y automatización WABA</span>
            </span>
          </Link>
          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />
          <span className="ck-mono" style={{ fontSize: 11, color: "#5A6178", padding: "4px 12px" }}>HERRAMIENTAS CRM</span>
          {/* Callbell */}
          <Link href="/servicios/callbell" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                <circle cx="9" cy="10" r="1.5" fill="#010E25" stroke="none" />
                <circle cx="15" cy="10" r="1.5" fill="#010E25" stroke="none" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Callbell CRM</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>WhatsApp multicanal para equipos de ventas</span>
            </span>
          </Link>
          {/* Kommo */}
          <Link href="/servicios/kommo" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="5" height="16" rx="1.5" />
                <rect x="9.5" y="7.5" width="5" height="12.5" rx="1.5" />
                <rect x="17" y="11" width="5" height="9" rx="1.5" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Kommo CRM</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>CRM conversacional con pipeline y WhatsApp</span>
            </span>
          </Link>
          {/* Manychat */}
          <Link href="/servicios/manychat" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
                <circle cx="4" cy="12" r="2" />
                <path d="M6 10.5 10 7M6 13.5 10 17" />
                <rect x="10" y="4.5" width="5.5" height="5" rx="1.5" />
                <rect x="10" y="14.5" width="5.5" height="5" rx="1.5" />
                <path d="M15.5 7h2.5M15.5 17h2.5" />
                <circle cx="20" cy="7" r="1.5" />
                <circle cx="20" cy="17" r="1.5" />
              </svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Manychat</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Automatiza Instagram, WhatsApp y Messenger</span>
            </span>
          </Link>
          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />
          <Link href="/servicios#ia" className="ck-dd-item ck-dd-sub" onClick={() => setOpen(false)}>
            Ver todos los servicios de IA <span className="ck-arrow">→</span>
          </Link>
        </div>
      )}
    </div>
  )
}

export function Navbar({ active }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const { count } = useCart()

  return (
    <header style={{ position: "sticky", top: 12, zIndex: 50, padding: "12px 16px 0" }}>
      <nav
        aria-label="Principal"
        style={{
          maxWidth: 1480, margin: "0 auto", display: "flex", flexWrap: "wrap", alignItems: "center",
          justifyContent: "space-between", gap: "8px 12px", padding: "8px 10px 8px 20px",
          background: "rgba(255,248,240,.88)", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)",
          border: "1.5px solid rgba(1,14,37,.1)", borderRadius: open ? 28 : 999, transition: "border-radius .3s",
        }}
      >
        <Link href="/" aria-label="ClicKonversion, ir al inicio" style={{ textDecoration: "none", padding: "2px 0" }}>
          <AnimatedLogo size="md" />
        </Link>

        <div className="ck-navlinks">
          {NAV_LINKS.map((l) =>
            l.key === "apps" ? (
              <AppsMenu key={l.key} active={active === "apps"} />
            ) : l.key === "crm-whatsapp" ? (
              <WhatsappCrmMenu key={l.key} active={active === "crm-whatsapp"} />
            ) : l.key === "services" ? (
              <ServiciosMenu key={l.key} active={active === "services"} />
            ) : (
              <Link key={l.key} href={l.href} className="ck-navlink" aria-current={active === l.key ? "page" : undefined}>
                {l.label}
              </Link>
            )
          )}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span className="ck-navstatus ck-mono" style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 13, color: "#5A6178", marginRight: 6 }}>
            <span className="ck-dot" />en línea
          </span>
          <Link href={count > 0 ? "/checkout" : "/pricing"} className="ck-icon-btn" aria-label={count > 0 ? `Ir al pago, ${count} en el carrito` : "Ver precios y carrito"}>
            <CartIcon />
            {count > 0 && <span className="ck-badge">{count}</span>}
          </Link>
          <a className="ck-btn ck-btn-dark ck-nav-cta" href={waLink("Hola, quiero hablar con ustedes")} target="_blank" rel="noopener noreferrer" style={{ minHeight: 46, padding: "0 20px" }}>
            Hablemos →
          </a>
          <button
            type="button"
            className="ck-icon-btn ck-burger"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" width={20} height={20} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>

        {open && (
          <div className="ck-mobile-menu" style={{ width: "100%" }}>
            {NAV_LINKS.map((l) => (
              <div key={l.key} style={{ display: "contents" }}>
                <Link href={l.href} className="ck-navlink" aria-current={active === l.key ? "page" : undefined} onClick={() => setOpen(false)}>
                  {l.label}
                </Link>
                {l.key === "services" && (
                  <>
                    <Link href="/servicios/seo" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ SEO</Link>
                    <Link href="/servicios/local-seo" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ SEO Local</Link>
                    <Link href="/servicios/meta-ads" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Meta Ads</Link>
                    <Link href="/servicios/google-ads" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Google Ads</Link>
                    <Link href="/servicios/configuracion-api-de-conversiones" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ API de conversiones</Link>
                  </>
                )}
                {l.key === "apps" && (
                  <Link href="/apps/synclead" className="ck-navlink" style={{ fontSize: 18, paddingLeft: 32, display: "flex", alignItems: "center", gap: 10 }} onClick={() => setOpen(false)}>
                    ↳ SyncLead <span className="ck-mono" style={{ fontSize: 11, background: "#FE5C02", borderRadius: 6, padding: "2px 7px" }}>CRM</span>
                  </Link>
                )}
                {l.key === "crm-whatsapp" && (
                  <>
                    <Link href="/servicios/callbell" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Callbell CRM</Link>
                    <Link href="/servicios/kommo" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Kommo CRM</Link>
                    <Link href="/servicios/manychat" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Manychat</Link>
                  </>
                )}
              </div>
            ))}
            <Link href="/pricing" className="ck-btn ck-btn-primary" style={{ marginTop: 8 }} onClick={() => setOpen(false)}>
              Ver precios y paquetes ↗
            </Link>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero hablar con ustedes")} target="_blank" rel="noopener noreferrer">
              <span className="ck-dot" />Hablemos por WhatsApp
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
