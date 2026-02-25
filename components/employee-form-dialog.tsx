"use client"

import { useState } from "react"
import { toast } from "sonner"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { UserPlus } from "lucide-react"

interface EmployeeFormDialogProps {
  mode?: "add" | "edit"
  defaultValues?: {
    name: string
    email: string
    role: string
    department: string
    schedule: string
  }
  trigger?: React.ReactNode
}

export function EmployeeFormDialog({
  mode = "add",
  defaultValues,
  trigger,
}: EmployeeFormDialogProps) {
  const [open, setOpen] = useState(false)
  const [name, setName] = useState(defaultValues?.name || "")
  const [email, setEmail] = useState(defaultValues?.email || "")
  const [role, setRole] = useState(defaultValues?.role || "employee")
  const [department, setDepartment] = useState(defaultValues?.department || "")
  const [schedule, setSchedule] = useState(defaultValues?.schedule || "9:00-17:00")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !department) {
      toast.error("Please fill in all required fields")
      return
    }
    toast.success(
      mode === "add" ? "Employee added" : "Employee updated",
      { description: `${name} has been ${mode === "add" ? "added to" : "updated in"} the system.` }
    )
    setOpen(false)
    if (mode === "add") {
      setName("")
      setEmail("")
      setRole("employee")
      setDepartment("")
      setSchedule("9:00-17:00")
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button>
            <UserPlus className="mr-2 h-4 w-4" />
            Add Employee
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {mode === "add" ? "Add Employee" : "Edit Employee"}
          </DialogTitle>
          <DialogDescription>
            {mode === "add"
              ? "Add a new employee to the system."
              : "Update employee details."}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="emp-name">Full Name</Label>
            <Input
              id="emp-name"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="emp-email">Email</Label>
            <Input
              id="emp-email"
              type="email"
              placeholder="john@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="emp-role">Role</Label>
              <Select value={role} onValueChange={setRole}>
                <SelectTrigger id="emp-role">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="employee">Employee</SelectItem>
                  <SelectItem value="manager">Manager</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="emp-dept">Department</Label>
              <Select value={department} onValueChange={setDepartment}>
                <SelectTrigger id="emp-dept">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Engineering">Engineering</SelectItem>
                  <SelectItem value="Marketing">Marketing</SelectItem>
                  <SelectItem value="Sales">Sales</SelectItem>
                  <SelectItem value="HR">HR</SelectItem>
                  <SelectItem value="Operations">Operations</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="emp-schedule">Schedule</Label>
            <Input
              id="emp-schedule"
              placeholder="9:00-17:00"
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
            />
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">{mode === "add" ? "Add" : "Save"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
