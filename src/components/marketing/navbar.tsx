"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { AnimatedLogo } from "@/components/ui/animated-logo"
import { useCart } from "@/components/shop/cart-provider"
import { waLink } from "@/lib/whatsapp"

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

function useDropdown() {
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
  return { open, setOpen, ref }
}

function AutoIAMenu({ active }: { active: boolean }) {
  const { open, setOpen, ref } = useDropdown()

  return (
    <div ref={ref} className="ck-dd" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href="/automatizacion-con-ia"
        className="ck-navlink ck-dd-btn"
        aria-current={active ? "page" : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => setOpen(true)}
      >
        Automatización con IA
        <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
      </Link>
      {open && (
        <div className="ck-dd-panel" style={{ minWidth: 300 }}>
          <Link href="/automatizacion-con-ia" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#E4DEFF" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M16.9 16.9l2.1 2.1M4.9 19.1l2.1-2.1M16.9 7.1l2.1-2.1" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 8, fontWeight: 700, fontSize: 15 }}>
                Equipo de IA para tu empresa
                <span className="ck-mono" style={{ fontSize: 10, background: "#FE5C02", color: "#fff", borderRadius: 6, padding: "2px 6px" }}>NUEVO</span>
              </span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Trabajadores digitales que operan tu empresa 24/7</span>
            </span>
          </Link>

          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />
          <span className="ck-mono" style={{ fontSize: 11, color: "#5A6178", padding: "4px 12px" }}>TRABAJADORES</span>

          <Link href="/automatizacion-con-ia/contabilidad" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D3F2E3" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18M8 14h2M14 14h2M8 18h2M14 18h2" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Contabilidad y cobranza</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Facturas, cobros y ganancia real</span>
            </span>
          </Link>

          <Link href="/automatizacion-con-ia/operaciones" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D6EBFF" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M9 12l2 2 4-4" /><path d="M21 12c0 4.97-4.03 9-9 9S3 16.97 3 12 7.03 3 12 3s9 4.03 9 9z" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Operaciones y seguimiento</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Pedidos, estados y alertas automáticas</span>
            </span>
          </Link>

          <Link href="/automatizacion-con-ia/atencion-whatsapp" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D3F2E3" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Ventas y atención (WhatsApp)</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Responde, cotiza y agenda por WhatsApp</span>
            </span>
          </Link>

          <Link href="/automatizacion-con-ia/marketing" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#FFDCC7" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Marketing</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Calendario, piezas y reporte de leads</span>
            </span>
          </Link>

          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />
          <Link href="/automatizacion-con-ia/panel-de-operaciones" className="ck-dd-item ck-dd-sub" onClick={() => setOpen(false)}>
            Panel de operaciones e Informe CEO <span className="ck-arrow">→</span>
          </Link>
        </div>
      )}
    </div>
  )
}

function SeoAdsMenu({ active }: { active: boolean }) {
  const { open, setOpen, ref } = useDropdown()

  return (
    <div ref={ref} className="ck-dd" onMouseEnter={() => setOpen(true)} onMouseLeave={() => setOpen(false)}>
      <Link
        href="/seo"
        className="ck-navlink ck-dd-btn"
        aria-current={active ? "page" : undefined}
        aria-expanded={open}
        aria-haspopup="true"
        onFocus={() => setOpen(true)}
      >
        SEO y Ads
        <svg aria-hidden="true" viewBox="0 0 24 24" width={14} height={14} fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" style={{ transition: "transform .2s", transform: open ? "rotate(180deg)" : "none" }}><path d="M6 9l6 6 6-6" /></svg>
      </Link>
      {open && (
        <div className="ck-dd-panel" style={{ minWidth: 280 }}>
          <span className="ck-mono" style={{ fontSize: 11, color: "#5A6178", padding: "4px 12px" }}>SEO</span>
          <Link href="/seo" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D6EBFF" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="7" /><path d="M21 21l-3.5-3.5" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>SEO (técnico, local y on-page)</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Posiciónate donde buscan tus clientes</span>
            </span>
          </Link>
          <Link href="/seo/local" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#D6EBFF" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" /><circle cx="12" cy="9" r="2.5" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>SEO local y Google Business</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Domina los resultados en tu ciudad</span>
            </span>
          </Link>

          <div style={{ height: 1, background: "rgba(1,14,37,.1)", margin: "4px 0" }} />
          <span className="ck-mono" style={{ fontSize: 11, color: "#5A6178", padding: "4px 12px" }}>PUBLICIDAD</span>

          <Link href="/publicidad/meta-ads" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#FFDCC7" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" /><path d="M8 21h8M12 17v4" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Meta Ads → WhatsApp</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Anuncios que terminan en un chat</span>
            </span>
          </Link>

          <Link href="/publicidad/google-ads" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#FFDCC7" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 8v4l3 3" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>Google Ads</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Captura búsquedas de alta intención</span>
            </span>
          </Link>

          <Link href="/publicidad/api-de-conversiones" className="ck-dd-item" onClick={() => setOpen(false)}>
            <span className="ck-dd-icon" aria-hidden="true" style={{ background: "#FFDCC7" }}>
              <svg viewBox="0 0 24 24" width={22} height={22} fill="none" stroke="#010E25" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM17.5 14v7M14 17.5h7" /></svg>
            </span>
            <span style={{ display: "flex", flexDirection: "column", gap: 2, lineHeight: 1.3 }}>
              <span style={{ fontWeight: 600, fontSize: 15 }}>API de conversiones y medición</span>
              <span style={{ fontSize: 13, color: "#5A6178" }}>Mide cada venta con precisión</span>
            </span>
          </Link>
        </div>
      )}
    </div>
  )
}

export function Navbar({ active }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const { count } = useCart()

  const NAV_ITEMS = [
    { key: "ai",       label: "Automatización con IA", href: "/automatizacion-con-ia" },
    { key: "seo-ads",  label: "SEO y Ads",             href: "/seo" },
    { key: "casos",    label: "Casos",                  href: "/projects" },
    { key: "pricing",  label: "Precios",                href: "/pricing" },
    { key: "blog",     label: "Blog",                   href: "/blog" },
    { key: "about",    label: "Nosotros",               href: "/about" },
  ]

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
          {NAV_ITEMS.map((l) =>
            l.key === "ai" ? (
              <AutoIAMenu key={l.key} active={active === "ai"} />
            ) : l.key === "seo-ads" ? (
              <SeoAdsMenu key={l.key} active={active === "seo-ads"} />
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
          <a
            className="ck-btn ck-btn-dark ck-nav-cta"
            href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")}
            target="_blank"
            rel="noopener noreferrer"
            style={{ minHeight: 46, padding: "0 20px" }}
          >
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
            <Link href="/automatizacion-con-ia" className="ck-navlink" aria-current={active === "ai" ? "page" : undefined} onClick={() => setOpen(false)}>Automatización con IA</Link>
            <Link href="/automatizacion-con-ia/contabilidad" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Contabilidad y cobranza</Link>
            <Link href="/automatizacion-con-ia/operaciones" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Operaciones y seguimiento</Link>
            <Link href="/automatizacion-con-ia/atencion-whatsapp" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Ventas y atención (WhatsApp)</Link>
            <Link href="/automatizacion-con-ia/marketing" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Marketing</Link>
            <Link href="/seo" className="ck-navlink" aria-current={active === "seo-ads" ? "page" : undefined} onClick={() => setOpen(false)}>SEO y Ads</Link>
            <Link href="/seo/local" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ SEO local</Link>
            <Link href="/publicidad/meta-ads" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Meta Ads</Link>
            <Link href="/publicidad/google-ads" className="ck-navlink" style={{ fontSize: 16, paddingLeft: 32 }} onClick={() => setOpen(false)}>↳ Google Ads</Link>
            <Link href="/projects" className="ck-navlink" aria-current={active === "casos" ? "page" : undefined} onClick={() => setOpen(false)}>Casos</Link>
            <Link href="/pricing" className="ck-navlink" aria-current={active === "pricing" ? "page" : undefined} onClick={() => setOpen(false)}>Precios</Link>
            <Link href="/blog" className="ck-navlink" aria-current={active === "blog" ? "page" : undefined} onClick={() => setOpen(false)}>Blog</Link>
            <Link href="/about" className="ck-navlink" aria-current={active === "about" ? "page" : undefined} onClick={() => setOpen(false)}>Nosotros</Link>
            <a
              className="ck-btn ck-btn-primary"
              href={waLink("Hola, quiero mi diagnóstico de operaciones gratis")}
              target="_blank"
              rel="noopener noreferrer"
              style={{ marginTop: 8 }}
              onClick={() => setOpen(false)}
            >
              Quiero mi diagnóstico gratis ↗
            </a>
            <a className="ck-btn ck-btn-wa" href={waLink("Hola, quiero hablar con ustedes")} target="_blank" rel="noopener noreferrer">
              <span className="ck-dot" />Hablemos por WhatsApp
            </a>
          </div>
        )}
      </nav>
    </header>
  )
}
