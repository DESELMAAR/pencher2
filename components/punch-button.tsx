"use client"

import { cn } from "@/lib/utils"
import type { PunchType } from "@/lib/types"
import {
  Play,
  UtensilsCrossed,
  Coffee,
  LogOut,
  ArrowRight,
  type LucideIcon,
} from "lucide-react"

const punchConfig: Record<
  PunchType,
  {
    label: string
    icon: LucideIcon
    activeClass: string
    disabledClass: string
  }
> = {
  WORK_START: {
    label: "Start Work",
    icon: Play,
    activeClass: "bg-status-working text-white hover:bg-status-working/90 shadow-lg shadow-status-working/25",
    disabledClass: "bg-muted text-muted-foreground",
  },
  LUNCH_START: {
    label: "Start Lunch",
    icon: UtensilsCrossed,
    activeClass: "bg-status-lunch text-white hover:bg-status-lunch/90 shadow-lg shadow-status-lunch/25",
    disabledClass: "bg-muted text-muted-foreground",
  },
  LUNCH_END: {
    label: "End Lunch",
    icon: ArrowRight,
    activeClass: "border-2 border-status-lunch text-status-lunch bg-status-lunch/10 hover:bg-status-lunch/20",
    disabledClass: "bg-muted text-muted-foreground",
  },
  BREAK_START: {
    label: "Start Break",
    icon: Coffee,
    activeClass: "bg-status-break text-white hover:bg-status-break/90 shadow-lg shadow-status-break/25",
    disabledClass: "bg-muted text-muted-foreground",
  },
  BREAK_END: {
    label: "End Break",
    icon: ArrowRight,
    activeClass: "border-2 border-status-break text-status-break bg-status-break/10 hover:bg-status-break/20",
    disabledClass: "bg-muted text-muted-foreground",
  },
  SHIFT_END: {
    label: "End Shift",
    icon: LogOut,
    activeClass: "bg-destructive text-white hover:bg-destructive/90 shadow-lg shadow-destructive/25",
    disabledClass: "bg-muted text-muted-foreground",
  },
}

interface PunchButtonProps {
  type: PunchType
  disabled?: boolean
  onClick: () => void
}

export function PunchButton({ type, disabled, onClick }: PunchButtonProps) {
  const config = punchConfig[type]
  const Icon = config.icon

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl p-5 font-semibold transition-all duration-200 min-h-[100px] md:min-h-[120px] cursor-pointer",
        disabled
          ? cn(config.disabledClass, "cursor-not-allowed opacity-50")
          : cn(config.activeClass, "active:scale-95")
      )}
    >
      <Icon className="h-7 w-7" />
      <span className="text-sm md:text-base">{config.label}</span>
    </button>
  )
}
