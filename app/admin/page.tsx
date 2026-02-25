"use client"

import { useEffect, useMemo, useState } from "react"
import { Users, UtensilsCrossed, Coffee, AlertTriangle } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { KpiCard } from "@/components/kpi-card"
import { StatusBadge } from "@/components/status-badge"
import { getTeamPunchesRequest, type BackendPunchLog } from "@/lib/backend-api"
import { getSession } from "@/lib/auth-session"
import { toast } from "sonner"

type EmployeeStatus = "working" | "lunch" | "break" | "off"

function deriveStatus(lastEventType?: string): EmployeeStatus {
  switch (lastEventType) {
    case "WORK_START":
    case "BREAK_END":
    case "LUNCH_END":
      return "working"
    case "LUNCH_START":
      return "lunch"
    case "BREAK_START":
      return "break"
    default:
      return "off"
  }
}

export default function AdminDashboard() {
  const [teamLogs, setTeamLogs] = useState<BackendPunchLog[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const session = getSession()
    if (!session?.token) return

    async function loadLogs() {
      try {
        setIsLoading(true)
        const logs = await getTeamPunchesRequest(session.token, 1)
        setTeamLogs(logs)
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load dashboard data")
      } finally {
        setIsLoading(false)
      }
    }

    void loadLogs()
  }, [])

  const employeeStatuses = useMemo(() => {
    const grouped = new Map<number, BackendPunchLog[]>()
    for (const log of teamLogs) {
      const arr = grouped.get(log.employeeId) || []
      arr.push(log)
      grouped.set(log.employeeId, arr)
    }

    return Array.from(grouped.entries()).map(([employeeId, logs]) => {
      const sorted = [...logs].sort(
        (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
      const lastPunch = sorted[0]
      return {
        employeeId,
        name: lastPunch.employeeName,
        teamName: lastPunch.teamName,
        status: deriveStatus(lastPunch.eventType),
        lastPunch,
      }
    })
  }, [teamLogs])

  const counts = useMemo(() => {
    const c = { working: 0, lunch: 0, break: 0, off: 0 }
    employeeStatuses.forEach((e) => c[e.status]++)
    return c
  }, [employeeStatuses])

  const alerts = useMemo(() => {
    return employeeStatuses
      .filter((e) => e.status === "off")
      .slice(0, 3)
      .map((e) => ({
        message: `${e.name} is currently off`,
        time: new Date(e.lastPunch.timestamp).toLocaleString(),
      }))
  }, [employeeStatuses])

  return (
    <div className="space-y-6">
      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <KpiCard
          title="Clocked In"
          value={counts.working}
          icon={Users}
          accentColor="bg-status-working"
        />
        <KpiCard
          title="On Lunch"
          value={counts.lunch}
          icon={UtensilsCrossed}
          accentColor="bg-status-lunch"
        />
        <KpiCard
          title="On Break"
          value={counts.break}
          icon={Coffee}
          accentColor="bg-status-break"
        />
        <KpiCard
          title="Alerts"
          value={alerts.length}
          icon={AlertTriangle}
          accentColor="bg-destructive"
        />
      </div>

      {isLoading && (
        <Card>
          <CardContent className="py-6 text-sm text-muted-foreground">
            Loading dashboard...
          </CardContent>
        </Card>
      )}

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Live Attendance Table */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Live Attendance</CardTitle>
            <CardDescription>Current status of all active employees</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto -mx-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee</TableHead>
                    <TableHead>Team</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Last Punch</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {employeeStatuses.map(({ employeeId, name, teamName, status, lastPunch }) => (
                    <TableRow key={employeeId}>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                            {name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </div>
                          <div>
                            <p className="text-sm font-medium">{name}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {teamName}
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={status} size="sm" />
                      </TableCell>
                      <TableCell className="text-sm text-muted-foreground">
                        {lastPunch
                          ? new Date(lastPunch.timestamp).toLocaleTimeString("en-US", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "--"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Alerts</CardTitle>
            <CardDescription>Anomalies that need attention</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {alerts.map((alert, i) => (
              <div
                key={i}
                className="flex items-start gap-3 rounded-lg border p-3"
              >
                  <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5 text-status-lunch" />
                <div className="min-w-0 flex-1">
                  <p className="text-sm">{alert.message}</p>
                  <p className="text-xs text-muted-foreground">{alert.time}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
