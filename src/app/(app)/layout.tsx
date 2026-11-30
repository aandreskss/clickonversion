import type { Metadata } from "next"
import { redirect } from "next/navigation"
import { auth } from "@/lib/auth"
import { AppSidebar } from "@/components/crm/app-sidebar"

// Internal CRM — never indexed.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect("/login")

  return (
    <div className="flex h-screen overflow-hidden bg-[#F7F8FA]">
      <AppSidebar userEmail={session.user.email ?? ""} />
      <main className="flex-1 overflow-auto" id="main-content">
        {children}
      </main>
    </div>
  )
}
