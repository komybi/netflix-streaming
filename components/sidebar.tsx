"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Home, Compass, BookmarkPlus, Settings, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"

export default function Sidebar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(true)

  const navItems = [
    { href: "/", label: "Home", icon: Home },
    { href: "/browse", label: "Browse", icon: Compass },
    { href: "/my-list", label: "My List", icon: BookmarkPlus },
    { href: "/profile", label: "Settings", icon: Settings },
  ]

  return (
    <aside
      className={cn(
        "fixed left-0 top-16 h-[calc(100vh-64px)] bg-secondary border-r border-border transition-all duration-300 z-40",
        isOpen ? "w-64" : "w-20",
      )}
    >
      <div className="flex flex-col h-full">
        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-4 px-4 py-3 rounded-lg transition-colors",
                  isActive ? "bg-primary text-foreground" : "text-muted hover:text-foreground hover:bg-background/50",
                )}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span className="font-medium">{item.label}</span>}
              </Link>
            )
          })}
        </nav>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mx-4 mb-4 flex items-center justify-center p-3 rounded-lg hover:bg-background/50 transition-colors text-muted hover:text-foreground"
        >
          <ChevronDown className={cn("w-5 h-5 transition-transform", !isOpen && "-rotate-90")} />
        </button>
      </div>
    </aside>
  )
}
