"use client"

import { useEffect, useMemo, useState } from "react"
import { Clock, User } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { StatusBadge } from "@/components/status-badge"
import { getTeamPunchesRequest, type BackendPunchLog } from "@/lib/backend-api"
import { getSession } from "@/lib/auth-session"
import { toast } from "sonner"

export default function TimesheetsPage() {
  const [teamId, setTeamId] = useState("1")
  const [logs, setLogs] = useState<BackendPunchLog[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [note, setNote] = useState("")

  useEffect(() => {
    const session = getSession()
    if (!session?.token) return

    async function loadLogs() {
      try {
        setIsLoading(true)
        const response = await getTeamPunchesRequest(session.token, Number(teamId))
        setLogs(response)
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load timesheets")
      } finally {
        setIsLoading(false)
      }
    }

    void loadLogs()
  }, [teamId])

  const summaries = useMemo(() => {
    const grouped = new Map<string, BackendPunchLog[]>()
    for (const log of logs) {
      const key = `${log.employeeId}-${log.timestamp.slice(0, 10)}`
      const arr = grouped.get(key) || []
      arr.push(log)
      grouped.set(key, arr)
    }

    return Array.from(grouped.entries()).map(([key, entries]) => {
      const [employeeId, date] = key.split("-")
      const sorted = [...entries].sort(
        (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
      )
      const first = sorted.find((e) => e.eventType === "WORK_START")
      const last = [...sorted]
        .reverse()
        .find((e) => e.eventType === "WORK_END" || e.eventType === "LUNCH_END" || e.eventType === "BREAK_END")

      let totalMinutes = 0
      if (first && last) {
        totalMinutes = Math.max(
          0,
          Math.round(
            (new Date(last.timestamp).getTime() - new Date(first.timestamp).getTime()) / 60000
          )
        )
      }

      return {
        employeeId,
        employeeName: entries[0].employeeName,
        date,
        totalMinutes,
        status: last?.eventType === "WORK_END" ? "Closed" : "Open",
      }
    })
  }, [logs])

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">
          Review team timesheets from backend punch logs
        </p>
      </div>

      {/* Team Selector */}
      <div className="flex items-center gap-3">
        <User className="h-4 w-4 text-muted-foreground" />
        <Select value={teamId} onValueChange={setTeamId}>
          <SelectTrigger className="w-[260px]">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">Team 1</SelectItem>
            <SelectItem value="2">Team 2</SelectItem>
            <SelectItem value="3">Team 3</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Timesheet Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Team {teamId} Timesheet Summary</CardTitle>
          <CardDescription>Daily totals grouped by employee</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <Clock className="h-10 w-10 text-muted-foreground/50" />
              <p className="text-muted-foreground">Loading team logs...</p>
            </div>
          )}
          {summaries.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <Clock className="h-10 w-10 text-muted-foreground/50" />
              <p className="text-muted-foreground">No timesheet data available</p>
            </div>
          ) : (
            <div className="overflow-x-auto -mx-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {summaries.map((s) => (
                    <TableRow key={`${s.employeeId}-${s.date}`}>
                      <TableCell className="font-medium text-sm">{s.employeeName}</TableCell>
                      <TableCell className="font-mono text-sm">
                        {new Date(s.date + "T12:00:00").toLocaleDateString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                        })}
                      </TableCell>
                      <TableCell className="font-mono text-sm font-semibold">
                        {Math.floor(s.totalMinutes / 60)}h {Math.max(0, s.totalMinutes % 60)}m
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={s.status === "Open" ? "working" : "off"} size="sm" />
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Corrections placeholder */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base">Correction Notes</CardTitle>
          <CardDescription>
            Backend correction workflow endpoints are not available yet.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="Write manual review notes..."
            className="min-h-[100px]"
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
          <Badge variant="secondary">Pending backend feature</Badge>
        </CardContent>
      </Card>
    </div>
  )
}
