"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { HandHelping, User } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Dashboard", href: "/dashboard" },
  { name: "Resources", href: "/resources" },
  { name: "Opportunities", href: "/opportunities" },
  { name: "Community", href: "/community" },
  { name: "Support", href: "/support" },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4">
        <Link className="flex items-center justify-center gap-2" href="/">
          <HandHelping className="h-6 w-6 text-primary" />
          <span className="font-headline text-xl font-bold text-primary">The Helping Society</span>
        </Link>
        <nav className="ml-auto hidden md:flex gap-4 sm:gap-6 items-center">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary underline-offset-4 hover:underline",
                pathname === item.href ? "text-primary font-bold" : "text-muted-foreground"
              )}
            >
              {item.name}
            </Link>
          ))}
          <Link href="/login" className="text-sm font-medium hover:underline underline-offset-4 text-muted-foreground">
            Login
          </Link>
          <Button variant="secondary" size="sm" className="rounded-full h-8 w-8 p-0">
            <User className="h-4 w-4" />
          </Button>
        </nav>
        {/* Mobile menu could be added here if needed, but keeping it minimal as requested */}
      </div>
    </header>
  )
}
