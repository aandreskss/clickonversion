import "../globals.css"
import "../brand.css"
import { DocumentShell } from "@/components/document-shell"

export { metadata, viewport } from "@/lib/site-metadata"

/** Root layout for Portuguese articles. The public URL stays /blog/:slug via rewrite. */
export default function PortugueseRootLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell lang="pt-BR">{children}</DocumentShell>
}
