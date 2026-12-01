import type { Metadata } from "next"
import { HomePage, HOME_FAQS } from "@/components/brand/home/home-page"

export const metadata: Metadata = {
  title: { absolute: "Automatización con IA para empresas | ClicKonversion" },
  description:
    "Trabajadores digitales con IA para contabilidad, operaciones, atención y marketing. Panel con tu ganancia real e Informe CEO diario en WhatsApp.",
  alternates: { canonical: "https://www.clickonversion.com" },
  openGraph: {
    title: "Automatización con IA para empresas | ClicKonversion",
    description: "Trabajadores digitales con IA para contabilidad, operaciones, atención y marketing. Panel con tu ganancia real e Informe CEO diario en WhatsApp.",
    url: "https://www.clickonversion.com",
    siteName: "ClicKonversion",
    locale: "es_419",
    type: "website",
  },
}

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
}

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }} />
      <HomePage />
    </>
  )
}
