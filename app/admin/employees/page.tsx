"use client"

import { useEffect, useMemo, useState } from "react"
import { Search, MoreHorizontal, Pencil, UserX } from "lucide-react"
import { toast } from "sonner"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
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
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { EmployeeFormDialog } from "@/components/employee-form-dialog"
import { getTeamPunchesRequest } from "@/lib/backend-api"
import { getSession } from "@/lib/auth-session"
import { cn } from "@/lib/utils"

const roleBadge: Record<string, string> = {
  admin: "bg-primary/15 text-primary",
  manager: "bg-status-lunch/15 text-status-lunch",
  employee: "bg-muted text-muted-foreground",
}

export default function EmployeesPage() {
  const [search, setSearch] = useState("")
  const [teamFilter, setTeamFilter] = useState("all")
  const [users, setUsers] = useState<
    Array<{ id: string; name: string; email: string; role: string; team: string; isActive: boolean }>
  >([])

  useEffect(() => {
    const session = getSession()
    if (!session?.token) return

    async function loadEmployees() {
      try {
        const allTeams = [1, 2, 3]
        const allLogs = await Promise.all(
          allTeams.map((teamId) => getTeamPunchesRequest(session.token, teamId))
        )
        const flat = allLogs.flat()
        const map = new Map<number, { id: string; name: string; email: string; role: string; team: string; isActive: boolean }>()
        flat.forEach((entry) => {
          if (!map.has(entry.employeeId)) {
            map.set(entry.employeeId, {
              id: String(entry.employeeId),
              name: entry.employeeName,
              email: `employee${entry.employeeId}@pencher.local`,
              role: "employee",
              team: entry.teamName,
              isActive: true,
            })
          }
        })
        setUsers(Array.from(map.values()))
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Failed to load employees")
      }
    }

    void loadEmployees()
  }, [])

  const filtered = useMemo(() => {
    return users.filter((u) => {
      const matchSearch =
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        u.email.toLowerCase().includes(search.toLowerCase())
      const matchDept = teamFilter === "all" || u.team === teamFilter
      return matchSearch && matchDept
    })
  }, [search, teamFilter, users])

  const departments = [...new Set(users.map((u) => u.team))]

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm text-muted-foreground">
            Manage all employees, roles, and departments
          </p>
        </div>
        <EmployeeFormDialog />
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search employees..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <Select value={teamFilter} onValueChange={setTeamFilter}>
          <SelectTrigger className="w-full sm:w-[180px]">
            <SelectValue placeholder="Team" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Teams</SelectItem>
            {departments.map((d) => (
              <SelectItem key={d} value={d}>
                {d}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Table */}
      <Card>
        <CardHeader className="pb-3">
          <CardTitle className="text-base">
            {filtered.length} Employee{filtered.length !== 1 ? "s" : ""}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto -mx-6">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Role</TableHead>
                    <TableHead className="hidden sm:table-cell">Team</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="w-10" />
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
                          {user.name
                            .split(" ")
                            .map((n) => n[0])
                            .join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium">{user.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {user.email}
                          </p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <span
                        className={cn(
                          "inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize",
                          roleBadge[user.role]
                        )}
                      >
                        {user.role}
                      </span>
                    </TableCell>
                    <TableCell className="hidden text-sm text-muted-foreground sm:table-cell">
                      {user.team}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={user.isActive ? "default" : "secondary"}
                        className={cn(
                          "text-xs",
                          user.isActive
                            ? "bg-status-working/15 text-status-working hover:bg-status-working/25"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {user.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                            <span className="sr-only">Actions</span>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem>
                            <Pencil className="mr-2 h-4 w-4" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() =>
                              toast.success(`${user.name} has been deactivated`)
                            }
                          >
                            <UserX className="mr-2 h-4 w-4" />
                            Deactivate
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
