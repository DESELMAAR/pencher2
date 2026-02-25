"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"
import type { EmployeeStatus } from "@/lib/types"

interface LiveTimerProps {
  startTime: Date | null
  status: EmployeeStatus
  className?: string
}

const statusColors: Record<EmployeeStatus, string> = {
  working: "text-status-working",
  lunch: "text-status-lunch",
  break: "text-status-break",
  off: "text-muted-foreground",
}

export function LiveTimer({ startTime, status, className }: LiveTimerProps) {
  const [elapsed, setElapsed] = useState("00:00:00")

  useEffect(() => {
    if (!startTime || status === "off") {
      return
    }

    function update() {
      const diff = Math.floor((Date.now() - startTime!.getTime()) / 1000)
      const h = Math.floor(diff / 3600)
      const m = Math.floor((diff % 3600) / 60)
      const s = diff % 60
      setElapsed(
        `${h.toString().padStart(2, "0")}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`
      )
    }

    update()
    const id = setInterval(update, 1000)
    return () => clearInterval(id)
  }, [startTime, status])

  return (
    <div className={cn("text-center", className)}>
      <p
        className={cn(
          "font-mono text-5xl font-bold tracking-tight md:text-6xl",
          statusColors[status]
        )}
      >
        {status === "off" ? "00:00:00" : elapsed}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">
        {status === "off"
          ? "Not clocked in"
          : status === "working"
            ? "Time elapsed"
            : status === "lunch"
              ? "Lunch duration"
              : "Break duration"}
      </p>
    </div>
  )
}
