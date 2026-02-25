"use client"

import { useState } from "react"
import { Download } from "lucide-react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { users, weeklyHoursChart, departmentHours } from "@/lib/mock-data"
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  PieChart,
  Pie,
} from "recharts"

// Employee hours summary data
const employeeHours = users
  .filter((u) => u.isActive && u.role !== "admin")
  .map((u) => ({
    name: u.name,
    department: u.department,
    regular: Math.round(36 + Math.random() * 6),
    overtime: Math.round(Math.random() * 4),
    avgPerDay: (7 + Math.random() * 1.5).toFixed(1),
  }))
  .map((e) => ({ ...e, total: e.regular + e.overtime }))

// Overtime instances
const overtimeInstances = [
  { employee: "Bob Martinez", date: "6 days ago", hours: 8.5, overtime: 0.5, reason: "Project deadline" },
  { employee: "David Kim", date: "Yesterday", hours: 8.2, overtime: 0.2, reason: "Client call" },
  { employee: "Henry Patel", date: "Yesterday", hours: 8.7, overtime: 0.7, reason: "Inventory count" },
]

// Attendance data
const attendanceData = [
  { metric: "On-Time Rate", value: "87%", color: "text-status-working" },
  { metric: "Late Arrivals (this week)", value: "4", color: "text-status-lunch" },
  { metric: "Absent (this week)", value: "1", color: "text-destructive" },
  { metric: "Average Start Time", value: "9:04 AM", color: "text-foreground" },
]

const attendancePie = [
  { name: "On Time", value: 87, fill: "var(--color-status-working)" },
  { name: "Late", value: 10, fill: "var(--color-status-lunch)" },
  { name: "Absent", value: 3, fill: "var(--color-destructive)" },
]

const tooltipStyle = {
  backgroundColor: "var(--color-card)",
  borderColor: "var(--color-border)",
  borderRadius: "8px",
  color: "var(--color-foreground)",
  fontSize: "12px",
}

function ExportButtons() {
  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.success("CSV exported", { description: "Download starting..." })}
      >
        <Download className="mr-1.5 h-3.5 w-3.5" />
        CSV
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={() => toast.success("PDF exported", { description: "Download starting..." })}
      >
        <Download className="mr-1.5 h-3.5 w-3.5" />
        PDF
      </Button>
    </div>
  )
}

export default function ReportsPage() {
  const [tab, setTab] = useState("hours")

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">
          View analytics, export data, and track trends
        </p>
        <ExportButtons />
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="w-full justify-start">
          <TabsTrigger value="hours">Hours Summary</TabsTrigger>
          <TabsTrigger value="overtime">Overtime</TabsTrigger>
          <TabsTrigger value="attendance">Attendance</TabsTrigger>
          <TabsTrigger value="department">Department</TabsTrigger>
        </TabsList>

        {/* Hours Summary */}
        <TabsContent value="hours" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Employee Hours</CardTitle>
              <CardDescription>
                Total hours breakdown for the current period
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto -mx-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Regular</TableHead>
                      <TableHead>Overtime</TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Avg/Day</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {employeeHours.map((e) => (
                      <TableRow key={e.name}>
                        <TableCell className="font-medium text-sm">{e.name}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">
                          {e.department}
                        </TableCell>
                        <TableCell className="font-mono text-sm">{e.regular}h</TableCell>
                        <TableCell className="font-mono text-sm">
                          {e.overtime > 0 ? (
                            <span className="text-status-lunch">{e.overtime}h</span>
                          ) : (
                            "0h"
                          )}
                        </TableCell>
                        <TableCell className="font-mono text-sm font-semibold">
                          {e.total}h
                        </TableCell>
                        <TableCell className="font-mono text-sm">{e.avgPerDay}h</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-base">Weekly Hours Trend</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={260}>
                <LineChart data={weeklyHoursChart}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="day" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                  <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} domain={[0, 10]} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line
                    type="monotone"
                    dataKey="hours"
                    stroke="var(--color-primary)"
                    strokeWidth={2}
                    dot={{ fill: "var(--color-primary)", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Overtime */}
        <TabsContent value="overtime" className="space-y-6 mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Overtime Instances</CardTitle>
              <CardDescription>
                Days where employees exceeded the 8h daily threshold
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto -mx-6">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Employee</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Total Hours</TableHead>
                      <TableHead>Overtime</TableHead>
                      <TableHead>Reason</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {overtimeInstances.map((o, i) => (
                      <TableRow key={i}>
                        <TableCell className="font-medium text-sm">{o.employee}</TableCell>
                        <TableCell className="text-sm text-muted-foreground">{o.date}</TableCell>
                        <TableCell className="font-mono text-sm">{o.hours}h</TableCell>
                        <TableCell>
                          <Badge className="bg-status-lunch/15 text-status-lunch text-xs hover:bg-status-lunch/25">
                            +{o.overtime}h
                          </Badge>
                        </TableCell>
                        <TableCell className="text-sm text-muted-foreground">{o.reason}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Attendance */}
        <TabsContent value="attendance" className="space-y-6 mt-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Attendance Overview</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {attendanceData.map((a) => (
                  <div
                    key={a.metric}
                    className="flex items-center justify-between rounded-lg border p-3"
                  >
                    <span className="text-sm text-muted-foreground">{a.metric}</span>
                    <span className={`font-mono text-lg font-bold ${a.color}`}>
                      {a.value}
                    </span>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Punctuality Distribution</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={220}>
                  <PieChart>
                    <Pie
                      data={attendancePie}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={85}
                      paddingAngle={4}
                      dataKey="value"
                    >
                      {attendancePie.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.fill} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={tooltipStyle} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="flex justify-center gap-4 mt-2">
                  {attendancePie.map((entry) => (
                    <div key={entry.name} className="flex items-center gap-1.5 text-xs">
                      <div
                        className="h-2.5 w-2.5 rounded-full"
                        style={{ backgroundColor: entry.fill }}
                      />
                      {entry.name} ({entry.value}%)
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Department */}
        <TabsContent value="department" className="space-y-6 mt-4">
          <div className="grid gap-6 lg:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Department Comparison</CardTitle>
                <CardDescription>Average daily hours by department</CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={260}>
                  <BarChart data={departmentHours} barSize={40}>
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="department" className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} />
                    <YAxis className="text-xs fill-muted-foreground" tick={{ fontSize: 12 }} domain={[0, 10]} />
                    <Tooltip contentStyle={tooltipStyle} />
                    <Bar dataKey="avgHours" radius={[4, 4, 0, 0]}>
                      {departmentHours.map((_, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={
                            [
                              "var(--color-chart-1)",
                              "var(--color-chart-2)",
                              "var(--color-chart-3)",
                              "var(--color-chart-4)",
                            ][index % 4]
                          }
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Department Stats</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto -mx-6">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Department</TableHead>
                        <TableHead>Headcount</TableHead>
                        <TableHead>Avg Hours</TableHead>
                        <TableHead>OT %</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {departmentHours.map((d) => (
                        <TableRow key={d.department}>
                          <TableCell className="font-medium text-sm">
                            {d.department}
                          </TableCell>
                          <TableCell className="font-mono text-sm">{d.headcount}</TableCell>
                          <TableCell className="font-mono text-sm">{d.avgHours}h</TableCell>
                          <TableCell className="font-mono text-sm">
                            <span
                              className={
                                d.overtimePercent > 10
                                  ? "text-status-lunch"
                                  : "text-muted-foreground"
                              }
                            >
                              {d.overtimePercent}%
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
