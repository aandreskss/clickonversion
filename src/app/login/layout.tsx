import type { Metadata } from "next"
import { DocumentShell } from "@/components/document-shell"
import { metadata as siteMetadata } from "@/lib/site-metadata"
import "../globals.css"
import "../brand.css"

export const metadata: Metadata = {
  ...siteMetadata,
  robots: { index: false, follow: false },
}

export { viewport } from "@/lib/site-metadata"

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell lang="es">{children}</DocumentShell>
}
