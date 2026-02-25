"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuthSession } from "@/lib/use-auth-session"

interface RouteGuardProps {
  children: React.ReactNode
  allowRoles: Array<"EMPLOYEE" | "ADMIN" | "SUPER_ADMIN">
}

export function RouteGuard({ children, allowRoles }: RouteGuardProps) {
  const router = useRouter()
  const session = useAuthSession()
  const isHydrated = session !== undefined
  const isAllowed = Boolean(session && allowRoles.includes(session.role))

  useEffect(() => {
    if (!isHydrated) return
    if (!session) {
      router.replace("/")
      return
    }

    if (!allowRoles.includes(session.role)) {
      if (session.role === "EMPLOYEE") {
        router.replace("/employee")
      } else {
        router.replace("/admin")
      }
      return
    }
  }, [router, session, isHydrated, allowRoles])

  if (!isHydrated || !isAllowed) {
    return <div className="p-6 text-sm text-muted-foreground">Loading...</div>
  }

  return <>{children}</>
}
