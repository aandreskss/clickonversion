import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { AppSidebar } from "@/components/crm/app-sidebar"
import { DocumentShell } from "@/components/document-shell"
import { metadata as siteMetadata } from "@/lib/site-metadata"
import "../globals.css"
import "../brand.css"

// Internal CRM — never indexed.
export const metadata: Metadata = {
  ...siteMetadata,
  robots: { index: false, follow: false },
}

export { viewport } from "@/lib/site-metadata"

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect("/login")

  return (
    <DocumentShell lang="es">
      <div className="flex h-screen overflow-hidden bg-[#F7F8FA]">
        <AppSidebar userEmail={session.user.email ?? ""} />
        <main className="flex-1 overflow-auto" id="main-content">
          {children}
        </main>
      </div>
    </DocumentShell>
  )
}
