import Link from "next/link"
import { ArrowRight, Calendar } from "lucide-react"
import { waLink } from "@/lib/whatsapp"

export function HomepageCta() {
  return (
    <section className="py-24 bg-[#010E25]" aria-label="Empieza aquí">
      <div className="container-wide">
        <div
          className="relative rounded-3xl overflow-hidden p-12 md:p-16 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(120,230,179,0.08) 0%, rgba(120,133,255,0.06) 50%, rgba(255,90,31,0.06) 100%)",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {/* Background glow */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: "radial-gradient(ellipse at 50% 0%, rgba(120,230,179,0.06) 0%, transparent 60%)",
            }}
          />

          {/* Top badge */}
          <div className="relative inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FE5C02]/10 border border-[#FE5C02]/20 text-[#FE5C02] text-xs font-semibold mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-[#FE5C02] animate-pulse" />
            Gratis y sin compromiso
          </div>

          <h2 className="relative font-display text-[clamp(2rem,5vw,3.5rem)] font-extrabold text-white leading-tight mb-5 max-w-2xl mx-auto">
            ¿Listo para conseguir más clientes desde{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #78E6B3 0%, #7885FF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              cada canal?
            </span>
          </h2>

          <p className="relative text-[#7A8799] text-lg max-w-xl mx-auto mb-10">
            Escríbenos y te hacemos una revisión gratuita. Vemos cómo apareces en Google, tu cuenta de Meta Ads,
            tu WhatsApp y tus automatizaciones, y te entregamos un plan de acción priorizado
            para tu negocio.
          </p>

          <div className="relative flex flex-wrap items-center justify-center gap-4">
            <a
              href={waLink("Hola, quiero una revisión gratuita de mi marketing")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#FE5C02] text-white font-semibold rounded-xl hover:bg-[#C94400] transition-all duration-150 active:scale-[0.98] text-base shadow-lg shadow-[#FE5C02]/25"
            >
              Pedir revisión gratuita
              <ArrowRight size={18} />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 px-8 py-4 text-[#A8B3C0] font-semibold rounded-xl border border-white/10 hover:text-white hover:border-white/20 hover:bg-white/5 transition-all duration-150 text-base"
            >
              <Calendar size={16} />
              Ver precios y paquetes
            </Link>
          </div>

          <p className="relative mt-8 text-xs text-[#4E5D6E]">
            Atendemos en español e inglés · Respondemos en menos de 4 horas hábiles
          </p>
        </div>
      </div>
    </section>
  )
}
