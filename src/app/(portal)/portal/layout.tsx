import type { Metadata } from "next"

// Client portal is private: keep every /portal/** page out of search results.
// robots.txt no longer blocks /portal/ so crawlers can read this noindex and drop
// URLs that were indexed while the path was disallowed (e.g. /portal/dashboard).
export const metadata: Metadata = {
  robots: { index: false, follow: false },
}

export default function PortalRootLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>
}
