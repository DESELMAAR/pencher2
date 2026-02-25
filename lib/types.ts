export type UserRole = "employee" | "admin" | "manager"

export type PunchType =
  | "WORK_START"
  | "LUNCH_START"
  | "LUNCH_END"
  | "BREAK_START"
  | "BREAK_END"
  | "SHIFT_END"

export type EmployeeStatus = "working" | "lunch" | "break" | "off"

export type CorrectionStatus = "pending" | "approved" | "denied"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  department: string
  timezone: string
  schedule: string
  avatarUrl?: string
  isActive: boolean
  createdAt: string
}

export interface Punch {
  id: string
  userId: string
  type: PunchType
  timestamp: string
  source: "web" | "mobile" | "admin"
  note?: string
}

export interface CorrectionRequest {
  id: string
  userId: string
  punchId: string
  originalTimestamp: string
  requestedTimestamp: string
  reason: string
  status: CorrectionStatus
  adminNote?: string
  reviewedBy?: string
  createdAt: string
  reviewedAt?: string
}

export interface AuditEntry {
  id: string
  userId: string
  action: string
  details: string
  ipAddress: string
  timestamp: string
}

export interface DailySummary {
  date: string
  workMinutes: number
  lunchMinutes: number
  breakMinutes: number
  totalMinutes: number
  missingPunches: boolean
  overtime: boolean
}

export interface AppSettings {
  companyName: string
  timezone: string
  dateFormat: string
  autoDeductLunch: boolean
  lunchDurationMinutes: number
  maxBreakMinutes: number
  dailyOvertimeThreshold: number
  weeklyOvertimeThreshold: number
  overtimeMultiplier: number
  roundingMinutes: number
  lateGraceMinutes: number
  earlyDepartureGraceMinutes: number
  emailAlertsEnabled: boolean
  missingPunchAlerts: boolean
  overtimeAlerts: boolean
}
