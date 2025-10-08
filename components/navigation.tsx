"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navItems = [
  { href: "/", label: "Home", icon: "🏠" },
  { href: "/predictor", label: "Predictor", icon: "🤖" },
  { href: "/analytics", label: "Analytics", icon: "📊" },
  { href: "/fixtures", label: "Fixtures", icon: "📅" },
  { href: "/live-matches", label: "Live", icon: "🔴" },
]

export function Navigation() {
  const pathname = usePathname()

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:top-0 md:bottom-auto bg-white/10 backdrop-blur-lg border-t md:border-b border-white/20">
      <div className="container mx-auto px-4">
        <div className="flex justify-around md:justify-center md:gap-8 py-3">
          {navItems.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-1 md:gap-2 px-3 py-2 rounded-lg transition-colors",
                  isActive ? "bg-white/20 text-white" : "text-gray-300 hover:text-white hover:bg-white/10",
                )}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="text-xs md:text-sm font-medium">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </div>
    </nav>
  )
}
