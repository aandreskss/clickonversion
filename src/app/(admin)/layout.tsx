import type { ReactNode } from "react"
import "../globals.css"
import "../brand.css"
import { DocumentShell } from "@/components/document-shell"

export { metadata, viewport } from "@/lib/site-metadata"

export default function AdminGroupLayout({ children }: { children: ReactNode }) {
  return <DocumentShell lang="es">{children}</DocumentShell>
}
