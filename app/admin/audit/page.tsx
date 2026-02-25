"use client"

import { useState, useMemo } from "react"
import { Search, Filter, ChevronDown, ChevronRight } from "lucide-react"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import { auditEntries, getUserById } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const actionColors: Record<string, string> = {
  "Punch recorded": "bg-status-working/15 text-status-working",
  "Correction approved": "bg-primary/15 text-primary",
  "Correction denied": "bg-destructive/15 text-destructive",
  "Correction requested": "bg-status-lunch/15 text-status-lunch",
  "User created": "bg-status-break/15 text-status-break",
  "User deactivated": "bg-muted text-muted-foreground",
  "Settings changed": "bg-primary/15 text-primary",
  "Report exported": "bg-muted text-muted-foreground",
}

export default function AuditPage() {
  const [search, setSearch] = useState("")
  const [actionFilter, setActionFilter] = useState("all")
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const actions = [...new Set(auditEntries.map((a) => a.action))]

  const filtered = useMemo(() => {
    return auditEntries
      .filter((a) => {
        const user = getUserById(a.userId)
        const matchSearch =
          search === "" ||
          a.details.toLowerCase().includes(search.toLowerCase()) ||
          (user?.name || "").toLowerCase().includes(search.toLowerCase())
        const matchAction = actionFilter === "all" || a.action === actionFilter
        return matchSearch && matchAction
      })
      .sort(
        (a, b) =>
          new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
      )
  }, [search, actionFilter])

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm text-muted-foreground">
          Track all system activities and changes
        </p>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search logs..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={actionFilter} onValueChange={setActionFilter}>
          <SelectTrigger className="w-full sm:w-[220px]">
            <Filter className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Filter by action" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Actions</SelectItem>
            {actions.map((a) => (
              <SelectItem key={a} value={a}>
                {a}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Log Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            {filtered.length} Log Entries
          </CardTitle>
          <CardDescription>Showing most recent first</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-8" />
                  <TableHead>Timestamp</TableHead>
                  <TableHead>User</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead className="hidden md:table-cell">Details</TableHead>
                  <TableHead className="hidden lg:table-cell">IP Address</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((entry) => {
                  const user = getUserById(entry.userId)
                  const isExpanded = expandedId === entry.id
                  return (
                    <Collapsible key={entry.id} asChild open={isExpanded}>
                      <>
                        <TableRow
                          className="cursor-pointer"
                          onClick={() =>
                            setExpandedId(isExpanded ? null : entry.id)
                          }
                        >
                          <TableCell className="w-8 pr-0">
                            {isExpanded ? (
                              <ChevronDown className="h-4 w-4 text-muted-foreground" />
                            ) : (
                              <ChevronRight className="h-4 w-4 text-muted-foreground" />
                            )}
                          </TableCell>
                          <TableCell className="font-mono text-xs text-muted-foreground whitespace-nowrap">
                            {new Date(entry.timestamp).toLocaleString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/10 text-[10px] font-semibold text-primary">
                                {user?.name
                                  .split(" ")
                                  .map((n) => n[0])
                                  .join("") || "?"}
                              </div>
                              <span className="text-sm">{user?.name || "Unknown"}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span
                              className={cn(
                                "inline-flex rounded-full px-2 py-0.5 text-xs font-medium",
                                actionColors[entry.action] || "bg-muted text-muted-foreground"
                              )}
                            >
                              {entry.action}
                            </span>
                          </TableCell>
                          <TableCell className="hidden max-w-[300px] truncate text-sm text-muted-foreground md:table-cell">
                            {entry.details}
                          </TableCell>
                          <TableCell className="hidden font-mono text-xs text-muted-foreground lg:table-cell">
                            {entry.ipAddress}
                          </TableCell>
                        </TableRow>
                        {isExpanded && (
                          <TableRow>
                            <TableCell colSpan={6} className="bg-muted/30 px-6 py-3">
                              <div className="space-y-1 text-sm">
                                <p>
                                  <span className="font-medium">Details:</span>{" "}
                                  {entry.details}
                                </p>
                                <p>
                                  <span className="font-medium">IP:</span>{" "}
                                  {entry.ipAddress}
                                </p>
                                <p>
                                  <span className="font-medium">Full timestamp:</span>{" "}
                                  {new Date(entry.timestamp).toLocaleString()}
                                </p>
                              </div>
                            </TableCell>
                          </TableRow>
                        )}
                      </>
                    </Collapsible>
                  )
                })}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
