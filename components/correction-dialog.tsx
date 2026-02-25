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
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus } from "lucide-react"

export function CorrectionDialog() {
  const [open, setOpen] = useState(false)
  const [punchType, setPunchType] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [reason, setReason] = useState("")

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!punchType || !date || !time || !reason.trim()) {
      toast.error("Please fill in all fields")
      return
    }
    toast.success("Correction request submitted", {
      description: "An admin will review your request shortly.",
    })
    setOpen(false)
    setPunchType("")
    setDate("")
    setTime("")
    setReason("")
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          New Request
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Request Correction</DialogTitle>
          <DialogDescription>
            Submit a correction request for a punch that needs to be changed.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="punch-type">Punch Type</Label>
            <Select value={punchType} onValueChange={setPunchType}>
              <SelectTrigger id="punch-type">
                <SelectValue placeholder="Select punch type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="WORK_START">Start Work</SelectItem>
                <SelectItem value="LUNCH_START">Start Lunch</SelectItem>
                <SelectItem value="LUNCH_END">End Lunch</SelectItem>
                <SelectItem value="BREAK_START">Start Break</SelectItem>
                <SelectItem value="BREAK_END">End Break</SelectItem>
                <SelectItem value="SHIFT_END">End Shift</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2">
              <Label htmlFor="corr-date">Date</Label>
              <Input
                id="corr-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="corr-time">Correct Time</Label>
              <Input
                id="corr-time"
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason</Label>
            <Textarea
              id="reason"
              placeholder="Explain why this correction is needed..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              rows={3}
            />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit">Submit Request</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
