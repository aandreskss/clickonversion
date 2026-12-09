import type { Metadata } from "next"
import { DocumentShell } from "@/components/document-shell"
import { metadata as siteMetadata } from "@/lib/site-metadata"
import "../../globals.css"
import "../../brand.css"

// Client portal is private: keep every /portal/** page out of search results.
// robots.txt no longer blocks /portal/ so crawlers can read this noindex and drop
// URLs that were indexed while the path was disallowed (e.g. /portal/dashboard).
export const metadata: Metadata = {
  ...siteMetadata,
  robots: { index: false, follow: false },
}

export { viewport } from "@/lib/site-metadata"

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  return <DocumentShell lang="es">{children}</DocumentShell>
}
