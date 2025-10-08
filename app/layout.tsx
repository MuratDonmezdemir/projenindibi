import type React from "react"
import type { Metadata } from "next"
import { Montserrat } from "next/font/google"
import "./globals.css"
import { Navigation } from "@/components/navigation"

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "600", "700"],
  variable: "--font-montserrat",
})

export const metadata: Metadata = {
  title: "FutbolOracle - AI Football Predictions",
  description: "AI-powered football match predictions with 90%+ accuracy",
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "FutbolOracle",
  },
  formatDetection: {
    telephone: false,
  },
  openGraph: {
    type: "website",
    siteName: "FutbolOracle",
    title: "FutbolOracle - AI Football Predictions",
    description: "AI-powered football match predictions with advanced analytics",
  },
  twitter: {
    card: "summary",
    title: "FutbolOracle - AI Football Predictions",
    description: "AI-powered football match predictions with advanced analytics",
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={montserrat.variable}>
      <head>
        <meta name="application-name" content="FutbolOracle" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="FutbolOracle" />
        <meta name="format-detection" content="telephone=no" />
        <meta name="mobile-web-app-capable" content="yes" />
        <meta name="theme-color" content="#3b82f6" />
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icons/icon-192x192.png" />
      </head>
      <body className="antialiased">
        <Navigation />
        <div className="pb-20 md:pb-0 md:pt-16">{children}</div>
      </body>
    </html>
  )
}
