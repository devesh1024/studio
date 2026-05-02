"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import { HandHelping, Library, Briefcase, Users, HelpCircle, LayoutDashboard, User } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Resources", href: "/resources", icon: Library },
  { name: "Opportunities", href: "/opportunities", icon: Briefcase },
  { name: "Community", href: "/community", icon: Users },
  { name: "Support", href: "/support", icon: HelpCircle },
]

export function Navbar() {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center space-x-2">
            <HandHelping className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold tracking-tight text-primary">The Helping Society</span>
          </Link>
          <div className="hidden md:flex md:gap-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-2 px-3 py-2 text-sm font-medium transition-colors hover:text-primary",
                  pathname === item.href ? "text-primary border-b-2 border-primary rounded-none" : "text-muted-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/admin">
            <Button variant="ghost" size="sm" className="hidden sm:flex">Admin</Button>
          </Link>
          <Link href="/donate">
             <Button variant="outline" size="sm" className="border-accent text-accent hover:bg-accent hover:text-white">Donate</Button>
          </Link>
          <Button variant="secondary" size="sm" className="rounded-full h-9 w-9 p-0">
            <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </nav>
  )
}