"use client"

import { useState, useMemo } from "react"
import { CheckCircle2, Clock, XCircle } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { CorrectionDialog } from "@/components/correction-dialog"
import { cn } from "@/lib/utils"
import { getCorrectionsForUser } from "@/lib/mock-data"
import type { CorrectionStatus } from "@/lib/types"

type FilterStatus = "all" | CorrectionStatus

const statusConfig: Record<
  CorrectionStatus,
  { icon: React.ComponentType<{ className?: string }>; color: string; label: string }
> = {
  pending: { icon: Clock, color: "text-status-lunch bg-status-lunch/15", label: "Pending" },
  approved: { icon: CheckCircle2, color: "text-status-working bg-status-working/15", label: "Approved" },
  denied: { icon: XCircle, color: "text-destructive bg-destructive/15", label: "Denied" },
}

export default function CorrectionsPage() {
  const [filter, setFilter] = useState<FilterStatus>("all")
  const corrections = useMemo(() => getCorrectionsForUser("u2"), [])

  const filtered = useMemo(
    () => (filter === "all" ? corrections : corrections.filter((c) => c.status === filter)),
    [corrections, filter]
  )

  const counts = useMemo(() => {
    const c = { all: corrections.length, pending: 0, approved: 0, denied: 0 }
    corrections.forEach((cr) => c[cr.status]++)
    return c
  }, [corrections])

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Corrections</h1>
          <p className="text-sm text-muted-foreground">
            View and manage your correction requests
          </p>
        </div>
        <CorrectionDialog />
      </div>

      {/* Filter */}
      <div className="flex gap-1 rounded-lg bg-muted p-1">
        {(["all", "pending", "approved", "denied"] as FilterStatus[]).map((s) => (
          <Button
            key={s}
            variant="ghost"
            size="sm"
            className={cn(
              "flex-1 gap-1.5 capitalize",
              filter === s && "bg-card shadow-sm text-foreground"
            )}
            onClick={() => setFilter(s)}
          >
            {s}
            <Badge variant="secondary" className="ml-1 h-5 px-1.5 text-xs">
              {counts[s]}
            </Badge>
          </Button>
        ))}
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">Requests</CardTitle>
        </CardHeader>
        <CardContent>
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-12 text-center">
              <Clock className="h-10 w-10 text-muted-foreground/50" />
              <p className="text-muted-foreground">No correction requests found</p>
            </div>
          ) : (
            <div className="overflow-x-auto -mx-6">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Date</TableHead>
                    <TableHead className="hidden sm:table-cell">Original</TableHead>
                    <TableHead className="hidden sm:table-cell">Requested</TableHead>
                    <TableHead>Reason</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="hidden md:table-cell">Admin Note</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filtered.map((cr) => {
                    const cfg = statusConfig[cr.status]
                    const Icon = cfg.icon
                    return (
                      <TableRow key={cr.id}>
                        <TableCell className="font-mono text-sm">
                          {new Date(cr.originalTimestamp).toLocaleDateString(
                            "en-US",
                            { month: "short", day: "numeric" }
                          )}
                        </TableCell>
                        <TableCell className="hidden font-mono text-sm sm:table-cell">
                          {new Date(cr.originalTimestamp).toLocaleTimeString(
                            "en-US",
                            { hour: "2-digit", minute: "2-digit" }
                          )}
                        </TableCell>
                        <TableCell className="hidden font-mono text-sm sm:table-cell">
                          {new Date(cr.requestedTimestamp).toLocaleTimeString(
                            "en-US",
                            { hour: "2-digit", minute: "2-digit" }
                          )}
                        </TableCell>
                        <TableCell className="max-w-[200px] truncate text-sm">
                          {cr.reason}
                        </TableCell>
                        <TableCell>
                          <span
                            className={cn(
                              "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium",
                              cfg.color
                            )}
                          >
                            <Icon className="h-3 w-3" />
                            {cfg.label}
                          </span>
                        </TableCell>
                        <TableCell className="hidden text-sm text-muted-foreground md:table-cell">
                          {cr.adminNote || "--"}
                        </TableCell>
                      </TableRow>
                    )
                  })}
                </TableBody>
              </Table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
