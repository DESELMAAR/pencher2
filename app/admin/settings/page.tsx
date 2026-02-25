"use client"

import { useState } from "react"
import { Save } from "lucide-react"
import { toast } from "sonner"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { defaultSettings } from "@/lib/mock-data"
import type { AppSettings } from "@/lib/types"

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>({ ...defaultSettings })
  const [tab, setTab] = useState("general")

  function update<K extends keyof AppSettings>(key: K, value: AppSettings[K]) {
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  function handleSave() {
    toast.success("Settings saved", {
      description: "Your changes have been applied.",
    })
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Configure company policies and system preferences
        </p>
        <Button onClick={handleSave}>
          <Save className="mr-2 h-4 w-4" />
          Save Changes
        </Button>
      </div>

      <Tabs value={tab} onValueChange={setTab}>
        <TabsList className="w-full justify-start">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="policies">Policies</TabsTrigger>
          <TabsTrigger value="overtime">Overtime</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>

        {/* General */}
        <TabsContent value="general" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">General Settings</CardTitle>
              <CardDescription>
                Company-wide settings and preferences
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="company-name">Company Name</Label>
                <Input
                  id="company-name"
                  value={settings.companyName}
                  onChange={(e) => update("companyName", e.target.value)}
                />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                  <Select
                    value={settings.timezone}
                    onValueChange={(v) => update("timezone", v)}
                  >
                    <SelectTrigger id="timezone">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern (ET)</SelectItem>
                      <SelectItem value="America/Chicago">Central (CT)</SelectItem>
                      <SelectItem value="America/Denver">Mountain (MT)</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific (PT)</SelectItem>
                      <SelectItem value="UTC">UTC</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="date-format">Date Format</Label>
                  <Select
                    value={settings.dateFormat}
                    onValueChange={(v) => update("dateFormat", v)}
                  >
                    <SelectTrigger id="date-format">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MM/dd/yyyy">MM/DD/YYYY</SelectItem>
                      <SelectItem value="dd/MM/yyyy">DD/MM/YYYY</SelectItem>
                      <SelectItem value="yyyy-MM-dd">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator />

              <div className="space-y-2">
                <Label htmlFor="rounding">Time Rounding</Label>
                <Select
                  value={String(settings.roundingMinutes)}
                  onValueChange={(v) => update("roundingMinutes", parseInt(v))}
                >
                  <SelectTrigger id="rounding" className="w-[200px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">No rounding</SelectItem>
                    <SelectItem value="5">Nearest 5 minutes</SelectItem>
                    <SelectItem value="10">Nearest 10 minutes</SelectItem>
                    <SelectItem value="15">Nearest 15 minutes</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-muted-foreground">
                  Round punch times to the nearest interval for payroll
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Policies */}
        <TabsContent value="policies" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Break & Lunch Policies</CardTitle>
              <CardDescription>
                Configure break and lunch rules
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="text-sm font-medium">Auto-deduct Lunch</p>
                  <p className="text-xs text-muted-foreground">
                    Automatically deduct lunch time if employee forgets to punch
                  </p>
                </div>
                <Switch
                  checked={settings.autoDeductLunch}
                  onCheckedChange={(v) => update("autoDeductLunch", v)}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="lunch-duration">Lunch Duration (minutes)</Label>
                  <Input
                    id="lunch-duration"
                    type="number"
                    value={settings.lunchDurationMinutes}
                    onChange={(e) =>
                      update("lunchDurationMinutes", parseInt(e.target.value) || 0)
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="max-break">Max Break Duration (minutes)</Label>
                  <Input
                    id="max-break"
                    type="number"
                    value={settings.maxBreakMinutes}
                    onChange={(e) =>
                      update("maxBreakMinutes", parseInt(e.target.value) || 0)
                    }
                  />
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="late-grace">Late Arrival Grace (minutes)</Label>
                  <Input
                    id="late-grace"
                    type="number"
                    value={settings.lateGraceMinutes}
                    onChange={(e) =>
                      update("lateGraceMinutes", parseInt(e.target.value) || 0)
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Minutes after scheduled start before flagging as late
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="early-grace">
                    Early Departure Grace (minutes)
                  </Label>
                  <Input
                    id="early-grace"
                    type="number"
                    value={settings.earlyDepartureGraceMinutes}
                    onChange={(e) =>
                      update(
                        "earlyDepartureGraceMinutes",
                        parseInt(e.target.value) || 0
                      )
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Minutes before scheduled end allowed without flagging
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Overtime */}
        <TabsContent value="overtime" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Overtime Rules</CardTitle>
              <CardDescription>
                Configure overtime calculation thresholds
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label htmlFor="daily-ot">Daily Threshold (hours)</Label>
                  <Input
                    id="daily-ot"
                    type="number"
                    step="0.5"
                    value={settings.dailyOvertimeThreshold}
                    onChange={(e) =>
                      update(
                        "dailyOvertimeThreshold",
                        parseFloat(e.target.value) || 0
                      )
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Hours per day before overtime kicks in
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="weekly-ot">Weekly Threshold (hours)</Label>
                  <Input
                    id="weekly-ot"
                    type="number"
                    step="0.5"
                    value={settings.weeklyOvertimeThreshold}
                    onChange={(e) =>
                      update(
                        "weeklyOvertimeThreshold",
                        parseFloat(e.target.value) || 0
                      )
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Hours per week before overtime kicks in
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="ot-mult">Overtime Multiplier</Label>
                  <Input
                    id="ot-mult"
                    type="number"
                    step="0.1"
                    value={settings.overtimeMultiplier}
                    onChange={(e) =>
                      update(
                        "overtimeMultiplier",
                        parseFloat(e.target.value) || 1
                      )
                    }
                  />
                  <p className="text-xs text-muted-foreground">
                    Pay multiplier for overtime hours (e.g., 1.5x)
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications" className="mt-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Notification Settings</CardTitle>
              <CardDescription>
                Configure email alerts and notifications
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="text-sm font-medium">Email Alerts</p>
                  <p className="text-xs text-muted-foreground">
                    Enable or disable all email notifications
                  </p>
                </div>
                <Switch
                  checked={settings.emailAlertsEnabled}
                  onCheckedChange={(v) => update("emailAlertsEnabled", v)}
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="text-sm font-medium">Missing Punch Alerts</p>
                  <p className="text-xs text-muted-foreground">
                    Notify admins when an employee has a missing punch
                  </p>
                </div>
                <Switch
                  checked={settings.missingPunchAlerts}
                  onCheckedChange={(v) => update("missingPunchAlerts", v)}
                  disabled={!settings.emailAlertsEnabled}
                />
              </div>

              <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                  <p className="text-sm font-medium">Overtime Alerts</p>
                  <p className="text-xs text-muted-foreground">
                    Notify admins when an employee exceeds overtime thresholds
                  </p>
                </div>
                <Switch
                  checked={settings.overtimeAlerts}
                  onCheckedChange={(v) => update("overtimeAlerts", v)}
                  disabled={!settings.emailAlertsEnabled}
                />
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
