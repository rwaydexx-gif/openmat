import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { cn } from "@/lib/utils"
import Header from "@/components/header"
import Footer from "@/components/footer"
import { getCurrentUser } from "@/lib/server/auth"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
})

export const metadata: Metadata = {
  title: "OPEN MAT — BJJ Social Network & Open Mat Discovery",
  description:
    "Discover local open mats, connect with training partners, challenge other practitioners, and track your match history. Built for the Brazilian Jiu-Jitsu community.",
  generator: "v0.app",
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const user = await getCurrentUser()

  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, "antialiased min-h-screen font-sans")}>
        <Header
          user={
            user ? { username: user.username, avatarUrl: user.avatarUrl, tier: user.tier as "free" | "paid" } : null
          }
        />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  )
}
