import "../globals.css"
import "../brand.css"
import { DocumentShell } from "@/components/document-shell"

export { metadata, viewport } from "@/lib/site-metadata"

/**
 * Spanish root layout for the marketing site.
 * Portuguese articles use the `(pt)` root layout so `<html lang>` follows the post.
 */
export default function MarketingRootLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell lang="es">{children}</DocumentShell>
}
