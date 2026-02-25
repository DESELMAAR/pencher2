"use client"

import { Card, CardContent } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import type { LucideIcon } from "lucide-react"

interface KpiCardProps {
  title: string
  value: string | number
  icon: LucideIcon
  trend?: { value: string; positive: boolean }
  accentColor?: string
  className?: string
}

export function KpiCard({
  title,
  value,
  icon: Icon,
  trend,
  accentColor = "bg-primary",
  className,
}: KpiCardProps) {
  return (
    <Card className={cn("relative overflow-hidden", className)}>
      <div className={cn("absolute top-0 left-0 h-full w-1 rounded-l-lg", accentColor)} />
      <CardContent className="flex items-center gap-4 p-5">
        <div
          className={cn(
            "flex h-12 w-12 shrink-0 items-center justify-center rounded-lg",
            accentColor + "/15"
          )}
        >
          <Icon className={cn("h-6 w-6", accentColor.replace("bg-", "text-"))} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="text-2xl font-bold tracking-tight">{value}</p>
          {trend && (
            <p
              className={cn(
                "text-xs font-medium",
                trend.positive ? "text-status-working" : "text-destructive"
              )}
            >
              {trend.positive ? "+" : ""}
              {trend.value}
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
