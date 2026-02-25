"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { Clock, History, FileEdit, LogOut, Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { clearSession } from "@/lib/auth-session"
import { useAuthSession } from "@/lib/use-auth-session"

const navItems = [
  { href: "/employee", label: "Punch", icon: Clock },
  { href: "/employee/history", label: "History", icon: History },
  { href: "/employee/corrections", label: "Corrections", icon: FileEdit },
]

export function EmployeeHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const [mobileOpen, setMobileOpen] = useState(false)
  const session = useAuthSession()
  const displayName = session?.email || "Employee"

  return (
    <header className="sticky top-0 z-50 border-b bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-4xl items-center gap-4 px-4">
        {/* Logo */}
        <Link href="/employee" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Clock className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold tracking-tight">ClockFlow</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="ml-6 hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/employee" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <span className="hidden text-sm text-muted-foreground sm:inline">{displayName}</span>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              clearSession()
              router.push("/")
            }}
            aria-label="Log out"
            className="text-muted-foreground"
          >
            <LogOut className="h-4 w-4" />
          </Button>

          {/* Mobile hamburger */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t bg-card px-4 py-2 md:hidden">
          {navItems.map((item) => {
            const active =
              pathname === item.href ||
              (item.href !== "/employee" && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
      )}
    </header>
  )
}
