"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function PWAInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null)
  const [showInstall, setShowInstall] = useState(false)

  useEffect(() => {
    // Register service worker
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((registration) => {
          console.log("[PWA] Service Worker registered:", registration)
        })
        .catch((error) => {
          console.log("[PWA] Service Worker registration failed:", error)
        })
    }

    // Listen for install prompt
    const handler = (e: Event) => {
      e.preventDefault()
      setDeferredPrompt(e)
      setShowInstall(true)
    }

    window.addEventListener("beforeinstallprompt", handler)

    return () => {
      window.removeEventListener("beforeinstallprompt", handler)
    }
  }, [])

  const handleInstall = async () => {
    if (!deferredPrompt) return

    deferredPrompt.prompt()
    const { outcome } = await deferredPrompt.userChoice

    console.log("[PWA] User choice:", outcome)
    setDeferredPrompt(null)
    setShowInstall(false)
  }

  const handleDismiss = () => {
    setShowInstall(false)
  }

  if (!showInstall) return null

  return (
    <Card className="fixed bottom-24 md:bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 p-4 shadow-lg z-50 bg-gradient-to-br from-blue-600 to-purple-600 text-white border-0">
      <div className="space-y-3">
        <div>
          <h3 className="font-semibold text-lg">Uygulamayı Yükle</h3>
          <p className="text-sm text-blue-50">FutbolOracle'ı telefonunuza yükleyin ve offline kullanın</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={handleInstall} className="flex-1 bg-white text-blue-600 hover:bg-blue-50">
            Yükle
          </Button>
          <Button
            onClick={handleDismiss}
            variant="outline"
            className="border-white text-white hover:bg-white/10 bg-transparent"
          >
            Daha Sonra
          </Button>
        </div>
      </div>
    </Card>
  )
}
