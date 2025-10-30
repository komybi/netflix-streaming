"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Search, Bell, User } from "lucide-react"
import { useAuth } from "@/lib/auth-context"

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useAuth()

  return (
    <header className="sticky top-0 z-50 bg-gradient-to-b from-background via-background/95 to-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b border-border/50">
      <div className="flex items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="text-3xl font-bold bg-gradient-to-r from-primary to-primary/80 bg-clip-text text-transparent group-hover:from-primary/90 group-hover:to-primary transition">
            StreamFlix
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-foreground hover:text-primary transition font-medium">
            Home
          </Link>
          <Link href="/browse" className="text-foreground hover:text-primary transition font-medium">
            Browse
          </Link>
          <Link href="/my-list" className="text-foreground hover:text-primary transition font-medium">
            My List
          </Link>
        </nav>

        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-secondary rounded-lg transition text-muted hover:text-foreground">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-secondary rounded-lg transition text-muted hover:text-foreground relative">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-primary rounded-full" />
          </button>
          <Link
            href="/profile"
            className="p-2 hover:bg-secondary rounded-lg transition text-muted hover:text-foreground"
          >
            <User className="w-5 h-5" />
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 hover:bg-secondary rounded-lg transition text-muted hover:text-foreground"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <nav className="md:hidden border-t border-border/50 px-4 py-4 space-y-4 bg-background/50 backdrop-blur">
          <Link href="/" className="block text-foreground hover:text-primary transition font-medium">
            Home
          </Link>
          <Link href="/browse" className="block text-foreground hover:text-primary transition font-medium">
            Browse
          </Link>
          <Link href="/my-list" className="block text-foreground hover:text-primary transition font-medium">
            My List
          </Link>
          <Link href="/profile" className="block text-foreground hover:text-primary transition font-medium">
            Profile
          </Link>
        </nav>
      )}
    </header>
  )
}
