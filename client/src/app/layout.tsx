import type React from "react"
import type { Metadata } from "next"

import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import { Lora, IBM_Plex_Mono } from 'next/font/google'
import { Toaster } from "@/components/ui/toaster"; 


const lora = Lora({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
})

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Coming Soon - Stenar Trading",
  description:
    "Launching a modern international business solutions platform built for growth, reliability, and global impact.",
  icons: {
    icon: "/icon-dark-32x32.png", // <-- this will show on the browser tab
    apple: "/icon-dark-32x32.png", // optional, also for Apple devices
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${lora.variable} ${ibmPlexMono.variable} font-serif antialiased`}>
        {children}
        <Analytics />
        <Toaster /> 
      </body>
    </html>
  )
}
