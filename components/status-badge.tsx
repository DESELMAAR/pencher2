"use client"

import { cn } from "@/lib/utils"
import type { EmployeeStatus } from "@/lib/types"

const statusConfig: Record<
  EmployeeStatus,
  { label: string; bg: string; text: string; dot: string }
> = {
  working: {
    label: "Working",
    bg: "bg-status-working/15",
    text: "text-status-working",
    dot: "bg-status-working",
  },
  lunch: {
    label: "On Lunch",
    bg: "bg-status-lunch/15",
    text: "text-status-lunch",
    dot: "bg-status-lunch",
  },
  break: {
    label: "On Break",
    bg: "bg-status-break/15",
    text: "text-status-break",
    dot: "bg-status-break",
  },
  off: {
    label: "Off",
    bg: "bg-status-off/15",
    text: "text-status-off",
    dot: "bg-status-off",
  },
}

interface StatusBadgeProps {
  status: EmployeeStatus
  showDot?: boolean
  className?: string
  size?: "sm" | "md" | "lg"
}

export function StatusBadge({
  status,
  showDot = true,
  className,
  size = "md",
}: StatusBadgeProps) {
  const config = statusConfig[status]
  const sizeClasses = {
    sm: "px-2 py-0.5 text-xs",
    md: "px-2.5 py-1 text-sm",
    lg: "px-3 py-1.5 text-base",
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        config.bg,
        config.text,
        sizeClasses[size],
        className
      )}
    >
      {showDot && (
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            config.dot,
            status !== "off" && "animate-pulse"
          )}
        />
      )}
      {config.label}
    </span>
  )
}
