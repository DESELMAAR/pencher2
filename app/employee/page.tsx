"use client"

import { useState, useMemo, useEffect } from "react"
import { toast } from "sonner"
import { AlertTriangle, Clock, Coffee, UtensilsCrossed } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { PunchButton } from "@/components/punch-button"
import { StatusBadge } from "@/components/status-badge"
import { LiveTimer } from "@/components/live-timer"
import type { EmployeeStatus, Punch, PunchType } from "@/lib/types"
import {
  createPunchRequest,
  getMyPunchesRequest,
  mapBackendPunch,
} from "@/lib/backend-api"
import { getSession } from "@/lib/auth-session"

function deriveStatus(punchesList: Punch[]): EmployeeStatus {
  if (punchesList.length === 0) return "off"
  const sorted = [...punchesList].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )
  const last = sorted[0]
  switch (last.type) {
    case "WORK_START":
    case "LUNCH_END":
    case "BREAK_END":
      return "working"
    case "LUNCH_START":
      return "lunch"
    case "BREAK_START":
      return "break"
    case "SHIFT_END":
      return "off"
    default:
      return "off"
  }
}

function getLastPunchTime(punchesList: Punch[], type: PunchType): Date | null {
  const matches = punchesList
    .filter((p) => p.type === type)
    .sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
  return matches.length > 0 ? new Date(matches[0].timestamp) : null
}

function getTimerStart(punchesList: Punch[], status: EmployeeStatus): Date | null {
  if (status === "off") return null
  const sorted = [...punchesList].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )
  return sorted.length > 0 ? new Date(sorted[0].timestamp) : null
}

function calcMinutes(punchesList: Punch[], startType: PunchType, endType: PunchType): number {
  const starts = punchesList
    .filter((p) => p.type === startType)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())
  const ends = punchesList
    .filter((p) => p.type === endType)
    .sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime())

  let total = 0
  for (let i = 0; i < Math.min(starts.length, ends.length); i++) {
    const diff =
      new Date(ends[i].timestamp).getTime() - new Date(starts[i].timestamp).getTime()
    total += diff / 60000
  }
  return Math.round(total)
}

export default function PunchScreen() {
  const [localPunches, setLocalPunches] = useState<Punch[]>([])
  const [nowMs, setNowMs] = useState(() => Date.now())
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const session = getSession()
    if (!session?.token) return

    async function loadPunches() {
      try {
        setIsLoading(true)
        const today = new Date()
        const from = today.toISOString().slice(0, 10)
        const to = from
        const logs = await getMyPunchesRequest(session.token, from, to)
        setLocalPunches(logs.map(mapBackendPunch))
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load punches")
      } finally {
        setIsLoading(false)
      }
    }

    void loadPunches()
  }, [])

  useEffect(() => {
    const interval = setInterval(() => setNowMs(Date.now()), 60000)
    return () => clearInterval(interval)
  }, [])

  const status = useMemo(() => deriveStatus(localPunches), [localPunches])
  const timerStart = useMemo(() => getTimerStart(localPunches, status), [localPunches, status])

  const lunchMinutes = useMemo(
    () => calcMinutes(localPunches, "LUNCH_START", "LUNCH_END"),
    [localPunches]
  )
  const breakMinutes = useMemo(
    () => calcMinutes(localPunches, "BREAK_START", "BREAK_END"),
    [localPunches]
  )

  const workStart = getLastPunchTime(localPunches, "WORK_START")
  const workMs = workStart ? nowMs - workStart.getTime() : 0
  const workMinutes = Math.round(workMs / 60000) - lunchMinutes - breakMinutes
  const hasMissing =
    localPunches.some((p) => p.type === "LUNCH_START") &&
    !localPunches.some((p) => p.type === "LUNCH_END") &&
    status !== "lunch"

  async function handlePunch(type: PunchType) {
    const session = getSession()
    if (!session?.token) {
      toast.error("You are not authenticated")
      return
    }
    const labels: Record<PunchType, string> = {
      WORK_START: "Work started",
      LUNCH_START: "Lunch started",
      LUNCH_END: "Lunch ended",
      BREAK_START: "Break started",
      BREAK_END: "Break ended",
      SHIFT_END: "Shift ended",
    }
    try {
      const created = await createPunchRequest(session.token, type)
      setLocalPunches((prev) => [...prev, mapBackendPunch(created)])
      toast.success(labels[type], {
        description: new Date(created.timestamp).toLocaleTimeString(),
      })
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create punch")
    }
  }

  const canPunch: Record<PunchType, boolean> = {
    WORK_START: status === "off",
    LUNCH_START: status === "working",
    LUNCH_END: status === "lunch",
    BREAK_START: status === "working",
    BREAK_END: status === "break",
    SHIFT_END: status === "working",
  }

  return (
    <div className="space-y-6">
      {isLoading && (
        <Card>
          <CardContent className="py-6 text-sm text-muted-foreground">
            Loading today&apos;s punches...
          </CardContent>
        </Card>
      )}
      {/* Status + Timer */}
      <div className="flex flex-col items-center gap-4 pt-2">
        <StatusBadge status={status} size="lg" />
        <LiveTimer startTime={timerStart} status={status} />
      </div>

      {/* Punch Buttons */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <PunchButton
              type="WORK_START"
              disabled={!canPunch.WORK_START}
              onClick={() => handlePunch("WORK_START")}
            />
            <PunchButton
              type="LUNCH_START"
              disabled={!canPunch.LUNCH_START}
              onClick={() => handlePunch("LUNCH_START")}
            />
            <PunchButton
              type="LUNCH_END"
              disabled={!canPunch.LUNCH_END}
              onClick={() => handlePunch("LUNCH_END")}
            />
            <PunchButton
              type="BREAK_START"
              disabled={!canPunch.BREAK_START}
              onClick={() => handlePunch("BREAK_START")}
            />
            <PunchButton
              type="BREAK_END"
              disabled={!canPunch.BREAK_END}
              onClick={() => handlePunch("BREAK_END")}
            />
            <PunchButton
              type="SHIFT_END"
              disabled={!canPunch.SHIFT_END}
              onClick={() => handlePunch("SHIFT_END")}
            />
          </div>
        </CardContent>
      </Card>

      {/* Daily Summary */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Today{"'"}s Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            <div className="flex flex-col items-center gap-1 rounded-lg bg-status-working/10 p-3">
              <Clock className="h-5 w-5 text-status-working" />
              <span className="text-xl font-bold text-status-working">
                {Math.max(0, Math.floor(workMinutes / 60))}h{" "}
                {Math.max(0, workMinutes % 60)}m
              </span>
              <span className="text-xs text-muted-foreground">Work</span>
            </div>
            <div className="flex flex-col items-center gap-1 rounded-lg bg-status-lunch/10 p-3">
              <UtensilsCrossed className="h-5 w-5 text-status-lunch" />
              <span className="text-xl font-bold text-status-lunch">
                {lunchMinutes}m
              </span>
              <span className="text-xs text-muted-foreground">Lunch</span>
            </div>
            <div className="flex flex-col items-center gap-1 rounded-lg bg-status-break/10 p-3">
              <Coffee className="h-5 w-5 text-status-break" />
              <span className="text-xl font-bold text-status-break">
                {breakMinutes}m
              </span>
              <span className="text-xs text-muted-foreground">Break</span>
            </div>
          </div>

          {hasMissing && (
            <Alert variant="destructive" className="mt-4">
              <AlertTriangle className="h-4 w-4" />
              <AlertDescription>
                Missing punch detected. Please check your lunch end time.
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
