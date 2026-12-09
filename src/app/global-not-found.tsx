import type { Metadata } from "next"
import "./globals.css"
import "./brand.css"
import { NotFoundView } from "@/components/not-found-view"

export const metadata: Metadata = {
  title: "Página no encontrada",
  robots: { index: false, follow: false },
}

export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <NotFoundView />
      </body>
    </html>
  )
}
