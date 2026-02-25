"use client"

import { useEffect, useMemo, useState } from "react"
import {
  Play,
  UtensilsCrossed,
  Coffee,
  LogOut,
  ArrowRight,
  Calendar,
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import type { PunchType } from "@/lib/types"
import { getMyPunchesRequest, mapBackendPunch } from "@/lib/backend-api"
import { getSession } from "@/lib/auth-session"
import { toast } from "sonner"

type FilterRange = "today" | "week" | "month"

const punchIcons: Record<PunchType, React.ComponentType<{ className?: string }>> = {
  WORK_START: Play,
  LUNCH_START: UtensilsCrossed,
  LUNCH_END: ArrowRight,
  BREAK_START: Coffee,
  BREAK_END: ArrowRight,
  SHIFT_END: LogOut,
}

const punchLabels: Record<PunchType, string> = {
  WORK_START: "Started Work",
  LUNCH_START: "Started Lunch",
  LUNCH_END: "Ended Lunch",
  BREAK_START: "Started Break",
  BREAK_END: "Ended Break",
  SHIFT_END: "Ended Shift",
}

const punchColors: Record<PunchType, string> = {
  WORK_START: "text-status-working bg-status-working/10",
  LUNCH_START: "text-status-lunch bg-status-lunch/10",
  LUNCH_END: "text-status-lunch bg-status-lunch/10",
  BREAK_START: "text-status-break bg-status-break/10",
  BREAK_END: "text-status-break bg-status-break/10",
  SHIFT_END: "text-destructive bg-destructive/10",
}

export default function HistoryPage() {
  const [range, setRange] = useState<FilterRange>("week")
  const [allPunches, setAllPunches] = useState<
    Array<{
      id: string
      type: PunchType
      timestamp: string
      source: string
    }>
  >([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const session = getSession()
    if (!session?.token) return

    async function loadAll() {
      try {
        setIsLoading(true)
        const logs = await getMyPunchesRequest(session.token)
        setAllPunches(
          logs.map((entry) => {
            const mapped = mapBackendPunch(entry)
            return {
              id: mapped.id,
              type: mapped.type,
              timestamp: mapped.timestamp,
              source: mapped.source,
            }
          })
        )
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load history")
      } finally {
        setIsLoading(false)
      }
    }

    void loadAll()
  }, [])

  const filtered = useMemo(() => {
    const now = new Date()
    const cutoff = new Date()
    if (range === "today") {
      cutoff.setHours(0, 0, 0, 0)
    } else if (range === "week") {
      cutoff.setDate(now.getDate() - 7)
    } else {
      cutoff.setMonth(now.getMonth() - 1)
    }
    return allPunches
      .filter((p) => new Date(p.timestamp) >= cutoff)
      .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  }, [allPunches, range])

  // Group by day
  const grouped = useMemo(() => {
    const map = new Map<string, typeof filtered>()
    for (const p of filtered) {
      const day = new Date(p.timestamp).toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
      })
      const arr = map.get(day) || []
      arr.push(p)
      map.set(day, arr)
    }
    return Array.from(map.entries())
  }, [filtered])

  // Calculate total hours for a day's punches
  function dayTotal(dayPunches: typeof filtered): string {
    const sorted = [...dayPunches].sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    )
    const start = sorted.find((p) => p.type === "WORK_START")
    const end = sorted.find((p) => p.type === "SHIFT_END")
    if (!start) return "--"
    const endTime = end
      ? new Date(end.timestamp).getTime()
      : new Date().getTime()
    const diff = endTime - new Date(start.timestamp).getTime()
    const hours = Math.floor(diff / 3600000)
    const mins = Math.floor((diff % 3600000) / 60000)
    return `${hours}h ${mins}m`
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Punch History</h1>
          <p className="text-sm text-muted-foreground">
            View your past punches and daily timelines
          </p>
        </div>
        <Calendar className="h-5 w-5 text-muted-foreground" />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        {(["today", "week", "month"] as FilterRange[]).map((r) => (
          <Button
            key={r}
            variant="ghost"
            size="sm"
            className={cn(
              "flex-1 capitalize",
              range === r && "bg-card shadow-sm text-foreground"
            )}
            onClick={() => setRange(r)}
          >
            {r}
          </Button>
        ))}
      </div>

      {/* Grouped Punches */}
      {isLoading && (
        <Card>
          <CardContent className="py-6 text-sm text-muted-foreground">
            Loading history...
          </CardContent>
        </Card>
      )}
      {grouped.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center gap-2 py-12 text-center">
            <Calendar className="h-10 w-10 text-muted-foreground/50" />
            <p className="text-muted-foreground">No punches for this period</p>
          </CardContent>
        </Card>
      ) : (
        grouped.map(([day, dayPunches]) => (
          <Card key={day}>
            <CardHeader className="flex flex-row items-center justify-between pb-3">
              <CardTitle className="text-base">{day}</CardTitle>
              <Badge variant="secondary" className="font-mono">
                {dayTotal(dayPunches)}
              </Badge>
            </CardHeader>
            <CardContent>
              <div className="relative space-y-0">
                {/* Timeline line */}
                <div className="absolute left-[19px] top-2 bottom-2 w-px bg-border" />

                {[...dayPunches]
                  .sort(
                    (a, b) =>
                      new Date(a.timestamp).getTime() -
                      new Date(b.timestamp).getTime()
                  )
                  .map((punch) => {
                    const Icon = punchIcons[punch.type]
                    return (
                      <div
                        key={punch.id}
                        className="relative flex items-center gap-3 py-2"
                      >
                        <div
                          className={cn(
                            "relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full",
                            punchColors[punch.type]
                          )}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="flex flex-1 items-center justify-between">
                          <div>
                            <p className="text-sm font-medium">
                              {punchLabels[punch.type]}
                            </p>
                            <p className="text-xs text-muted-foreground">
                              via {punch.source}
                            </p>
                          </div>
                          <span className="font-mono text-sm text-muted-foreground">
                            {new Date(punch.timestamp).toLocaleTimeString(
                              "en-US",
                              { hour: "2-digit", minute: "2-digit" }
                            )}
                          </span>
                        </div>
                      </div>
                    )
                  })}
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )
}
