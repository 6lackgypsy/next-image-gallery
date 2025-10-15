import "bootstrap/dist/css/bootstrap.min.css"
import { Inter } from "next/font/google"

import { Container } from "@/app/components/Bootstrap"
import Navbar from "@/app/components/Navbar"
import "./globals.css"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  title: "Image Gallery",
  description: "A simple Image Gallery project"
}

export default function RootLayout({
  children
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar />
        <main>
          <Container className="py-4">{children}</Container>
        </main>
      </body>
    </html>
  )
}
