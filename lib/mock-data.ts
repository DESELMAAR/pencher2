import type {
  User,
  Punch,
  CorrectionRequest,
  AuditEntry,
  AppSettings,
  DailySummary,
} from "./types"

// ── Users ──────────────────────────────────────────────────
export const users: User[] = [
  {
    id: "u1",
    name: "Alice Johnson",
    email: "alice@clockflow.io",
    role: "admin",
    department: "Engineering",
    timezone: "America/New_York",
    schedule: "9:00-17:00",
    isActive: true,
    createdAt: "2024-06-01T09:00:00Z",
  },
  {
    id: "u2",
    name: "Bob Martinez",
    email: "bob@clockflow.io",
    role: "employee",
    department: "Engineering",
    timezone: "America/New_York",
    schedule: "9:00-17:00",
    isActive: true,
    createdAt: "2024-06-15T09:00:00Z",
  },
  {
    id: "u3",
    name: "Carol Chen",
    email: "carol@clockflow.io",
    role: "employee",
    department: "Marketing",
    timezone: "America/Chicago",
    schedule: "8:00-16:00",
    isActive: true,
    createdAt: "2024-07-01T09:00:00Z",
  },
  {
    id: "u4",
    name: "David Kim",
    email: "david@clockflow.io",
    role: "manager",
    department: "Sales",
    timezone: "America/Los_Angeles",
    schedule: "10:00-18:00",
    isActive: true,
    createdAt: "2024-07-10T09:00:00Z",
  },
  {
    id: "u5",
    name: "Eva Nguyen",
    email: "eva@clockflow.io",
    role: "employee",
    department: "HR",
    timezone: "America/New_York",
    schedule: "9:00-17:00",
    isActive: true,
    createdAt: "2024-08-01T09:00:00Z",
  },
  {
    id: "u6",
    name: "Frank Lopez",
    email: "frank@clockflow.io",
    role: "employee",
    department: "Engineering",
    timezone: "America/New_York",
    schedule: "9:00-17:00",
    isActive: true,
    createdAt: "2024-08-15T09:00:00Z",
  },
  {
    id: "u7",
    name: "Grace Lee",
    email: "grace@clockflow.io",
    role: "employee",
    department: "Marketing",
    timezone: "America/Chicago",
    schedule: "8:30-16:30",
    isActive: false,
    createdAt: "2024-09-01T09:00:00Z",
  },
  {
    id: "u8",
    name: "Henry Patel",
    email: "henry@clockflow.io",
    role: "employee",
    department: "Sales",
    timezone: "America/Los_Angeles",
    schedule: "10:00-18:00",
    isActive: true,
    createdAt: "2024-09-15T09:00:00Z",
  },
]

// ── Helper to build today's / recent date strings ──────────
function todayAt(hours: number, minutes: number): string {
  const d = new Date()
  d.setHours(hours, minutes, 0, 0)
  return d.toISOString()
}

function daysAgo(days: number, hours: number, minutes: number): string {
  const d = new Date()
  d.setDate(d.getDate() - days)
  d.setHours(hours, minutes, 0, 0)
  return d.toISOString()
}

// ── Punches ────────────────────────────────────────────────
export const punches: Punch[] = [
  // Bob - today (currently working, had lunch)
  { id: "p1", userId: "u2", type: "WORK_START", timestamp: todayAt(9, 2), source: "web" },
  { id: "p2", userId: "u2", type: "LUNCH_START", timestamp: todayAt(12, 0), source: "web" },
  { id: "p3", userId: "u2", type: "LUNCH_END", timestamp: todayAt(12, 32), source: "web" },
  // Carol - today (on lunch)
  { id: "p4", userId: "u3", type: "WORK_START", timestamp: todayAt(8, 5), source: "web" },
  { id: "p5", userId: "u3", type: "LUNCH_START", timestamp: todayAt(11, 55), source: "web" },
  // David - today (on break)
  { id: "p6", userId: "u4", type: "WORK_START", timestamp: todayAt(10, 0), source: "web" },
  { id: "p7", userId: "u4", type: "BREAK_START", timestamp: todayAt(14, 30), source: "web" },
  // Eva - today (working)
  { id: "p8", userId: "u5", type: "WORK_START", timestamp: todayAt(9, 10), source: "web" },
  { id: "p9", userId: "u5", type: "LUNCH_START", timestamp: todayAt(12, 15), source: "web" },
  { id: "p10", userId: "u5", type: "LUNCH_END", timestamp: todayAt(12, 50), source: "web" },
  // Frank - today (working)
  { id: "p11", userId: "u6", type: "WORK_START", timestamp: todayAt(8, 55), source: "web" },
  // Henry - today (off, hasn't started)
  // Bob - yesterday (full day)
  { id: "p12", userId: "u2", type: "WORK_START", timestamp: daysAgo(1, 9, 0), source: "web" },
  { id: "p13", userId: "u2", type: "LUNCH_START", timestamp: daysAgo(1, 12, 0), source: "web" },
  { id: "p14", userId: "u2", type: "LUNCH_END", timestamp: daysAgo(1, 12, 30), source: "web" },
  { id: "p15", userId: "u2", type: "BREAK_START", timestamp: daysAgo(1, 15, 0), source: "web" },
  { id: "p16", userId: "u2", type: "BREAK_END", timestamp: daysAgo(1, 15, 15), source: "web" },
  { id: "p17", userId: "u2", type: "SHIFT_END", timestamp: daysAgo(1, 17, 5), source: "web" },
  // Bob - 2 days ago
  { id: "p18", userId: "u2", type: "WORK_START", timestamp: daysAgo(2, 8, 58), source: "web" },
  { id: "p19", userId: "u2", type: "LUNCH_START", timestamp: daysAgo(2, 12, 10), source: "web" },
  { id: "p20", userId: "u2", type: "LUNCH_END", timestamp: daysAgo(2, 12, 40), source: "web" },
  { id: "p21", userId: "u2", type: "SHIFT_END", timestamp: daysAgo(2, 17, 0), source: "web" },
  // Bob - 3 days ago
  { id: "p22", userId: "u2", type: "WORK_START", timestamp: daysAgo(3, 9, 5), source: "web" },
  { id: "p23", userId: "u2", type: "LUNCH_START", timestamp: daysAgo(3, 12, 0), source: "web" },
  { id: "p24", userId: "u2", type: "LUNCH_END", timestamp: daysAgo(3, 12, 35), source: "web" },
  { id: "p25", userId: "u2", type: "BREAK_START", timestamp: daysAgo(3, 14, 45), source: "web" },
  { id: "p26", userId: "u2", type: "BREAK_END", timestamp: daysAgo(3, 15, 0), source: "web" },
  { id: "p27", userId: "u2", type: "SHIFT_END", timestamp: daysAgo(3, 17, 10), source: "web" },
  // Bob - 4 days ago
  { id: "p28", userId: "u2", type: "WORK_START", timestamp: daysAgo(4, 9, 0), source: "web" },
  { id: "p29", userId: "u2", type: "LUNCH_START", timestamp: daysAgo(4, 11, 50), source: "web" },
  { id: "p30", userId: "u2", type: "LUNCH_END", timestamp: daysAgo(4, 12, 20), source: "web" },
  { id: "p31", userId: "u2", type: "SHIFT_END", timestamp: daysAgo(4, 16, 55), source: "web" },
  // Carol - yesterday (full day)
  { id: "p32", userId: "u3", type: "WORK_START", timestamp: daysAgo(1, 8, 0), source: "web" },
  { id: "p33", userId: "u3", type: "LUNCH_START", timestamp: daysAgo(1, 12, 0), source: "web" },
  { id: "p34", userId: "u3", type: "LUNCH_END", timestamp: daysAgo(1, 12, 45), source: "web" },
  { id: "p35", userId: "u3", type: "SHIFT_END", timestamp: daysAgo(1, 16, 5), source: "web" },
  // Eva - yesterday
  { id: "p36", userId: "u5", type: "WORK_START", timestamp: daysAgo(1, 9, 0), source: "web" },
  { id: "p37", userId: "u5", type: "LUNCH_START", timestamp: daysAgo(1, 12, 15), source: "web" },
  { id: "p38", userId: "u5", type: "LUNCH_END", timestamp: daysAgo(1, 12, 45), source: "web" },
  { id: "p39", userId: "u5", type: "SHIFT_END", timestamp: daysAgo(1, 17, 0), source: "web" },
  // Frank - yesterday (missing shift end!)
  { id: "p40", userId: "u6", type: "WORK_START", timestamp: daysAgo(1, 9, 0), source: "web" },
  { id: "p41", userId: "u6", type: "LUNCH_START", timestamp: daysAgo(1, 12, 0), source: "web" },
  { id: "p42", userId: "u6", type: "LUNCH_END", timestamp: daysAgo(1, 12, 30), source: "web" },
  // Henry - yesterday
  { id: "p43", userId: "u8", type: "WORK_START", timestamp: daysAgo(1, 10, 5), source: "web" },
  { id: "p44", userId: "u8", type: "LUNCH_START", timestamp: daysAgo(1, 13, 0), source: "web" },
  { id: "p45", userId: "u8", type: "LUNCH_END", timestamp: daysAgo(1, 13, 30), source: "web" },
  { id: "p46", userId: "u8", type: "SHIFT_END", timestamp: daysAgo(1, 18, 10), source: "web" },
]

// ── Correction Requests ────────────────────────────────────
export const correctionRequests: CorrectionRequest[] = [
  {
    id: "cr1",
    userId: "u2",
    punchId: "p12",
    originalTimestamp: daysAgo(1, 9, 0),
    requestedTimestamp: daysAgo(1, 8, 50),
    reason: "I arrived at 8:50 but forgot to punch in until 9:00",
    status: "pending",
    createdAt: daysAgo(1, 17, 30),
  },
  {
    id: "cr2",
    userId: "u3",
    punchId: "p34",
    originalTimestamp: daysAgo(1, 12, 45),
    requestedTimestamp: daysAgo(1, 12, 30),
    reason: "Returned from lunch at 12:30 but got caught in a meeting before punching",
    status: "approved",
    adminNote: "Verified with Carol's manager",
    reviewedBy: "u1",
    createdAt: daysAgo(1, 16, 30),
    reviewedAt: daysAgo(0, 10, 0),
  },
  {
    id: "cr3",
    userId: "u6",
    punchId: "p40",
    originalTimestamp: daysAgo(1, 9, 0),
    requestedTimestamp: daysAgo(1, 8, 45),
    reason: "System was down when I tried to punch in at 8:45",
    status: "denied",
    adminNote: "No system outage recorded at that time",
    reviewedBy: "u1",
    createdAt: daysAgo(1, 9, 30),
    reviewedAt: daysAgo(0, 11, 0),
  },
  {
    id: "cr4",
    userId: "u5",
    punchId: "p36",
    originalTimestamp: daysAgo(1, 9, 0),
    requestedTimestamp: daysAgo(1, 8, 55),
    reason: "Was in the building at 8:55 but the app took time to load",
    status: "pending",
    createdAt: daysAgo(0, 9, 15),
  },
  {
    id: "cr5",
    userId: "u8",
    punchId: "p43",
    originalTimestamp: daysAgo(1, 10, 5),
    requestedTimestamp: daysAgo(1, 10, 0),
    reason: "Traffic delay, was in parking lot at 10:00",
    status: "pending",
    createdAt: daysAgo(1, 10, 10),
  },
]

// ── Audit Log ──────────────────────────────────────────────
export const auditEntries: AuditEntry[] = [
  { id: "a1", userId: "u2", action: "Punch recorded", details: "WORK_START at 09:02", ipAddress: "192.168.1.42", timestamp: todayAt(9, 2) },
  { id: "a2", userId: "u3", action: "Punch recorded", details: "WORK_START at 08:05", ipAddress: "192.168.1.55", timestamp: todayAt(8, 5) },
  { id: "a3", userId: "u4", action: "Punch recorded", details: "WORK_START at 10:00", ipAddress: "10.0.0.22", timestamp: todayAt(10, 0) },
  { id: "a4", userId: "u5", action: "Punch recorded", details: "WORK_START at 09:10", ipAddress: "192.168.1.88", timestamp: todayAt(9, 10) },
  { id: "a5", userId: "u6", action: "Punch recorded", details: "WORK_START at 08:55", ipAddress: "192.168.1.12", timestamp: todayAt(8, 55) },
  { id: "a6", userId: "u1", action: "Correction approved", details: "Approved correction CR2 for Carol Chen", ipAddress: "192.168.1.1", timestamp: daysAgo(0, 10, 0) },
  { id: "a7", userId: "u1", action: "Correction denied", details: "Denied correction CR3 for Frank Lopez", ipAddress: "192.168.1.1", timestamp: daysAgo(0, 11, 0) },
  { id: "a8", userId: "u1", action: "User created", details: "Created user Henry Patel", ipAddress: "192.168.1.1", timestamp: "2024-09-15T09:00:00Z" },
  { id: "a9", userId: "u1", action: "Settings changed", details: "Updated overtime threshold to 8h/day", ipAddress: "192.168.1.1", timestamp: daysAgo(3, 14, 0) },
  { id: "a10", userId: "u2", action: "Correction requested", details: "Requested time change for punch P12", ipAddress: "192.168.1.42", timestamp: daysAgo(1, 17, 30) },
  { id: "a11", userId: "u1", action: "User deactivated", details: "Deactivated user Grace Lee", ipAddress: "192.168.1.1", timestamp: daysAgo(5, 10, 0) },
  { id: "a12", userId: "u4", action: "Punch recorded", details: "BREAK_START at 14:30", ipAddress: "10.0.0.22", timestamp: todayAt(14, 30) },
  { id: "a13", userId: "u2", action: "Punch recorded", details: "LUNCH_START at 12:00", ipAddress: "192.168.1.42", timestamp: todayAt(12, 0) },
  { id: "a14", userId: "u2", action: "Punch recorded", details: "LUNCH_END at 12:32", ipAddress: "192.168.1.42", timestamp: todayAt(12, 32) },
  { id: "a15", userId: "u1", action: "Report exported", details: "Exported weekly hours CSV", ipAddress: "192.168.1.1", timestamp: daysAgo(2, 15, 0) },
  { id: "a16", userId: "u3", action: "Correction requested", details: "Requested time change for punch P34", ipAddress: "192.168.1.55", timestamp: daysAgo(1, 16, 30) },
  { id: "a17", userId: "u5", action: "Punch recorded", details: "LUNCH_START at 12:15", ipAddress: "192.168.1.88", timestamp: todayAt(12, 15) },
  { id: "a18", userId: "u5", action: "Punch recorded", details: "LUNCH_END at 12:50", ipAddress: "192.168.1.88", timestamp: todayAt(12, 50) },
]

// ── Daily Summaries (for reports) ──────────────────────────
export const dailySummaries: Record<string, DailySummary[]> = {
  u2: [
    { date: daysAgo(0, 0, 0).split("T")[0], workMinutes: 420, lunchMinutes: 32, breakMinutes: 0, totalMinutes: 388, missingPunches: false, overtime: false },
    { date: daysAgo(1, 0, 0).split("T")[0], workMinutes: 485, lunchMinutes: 30, breakMinutes: 15, totalMinutes: 440, missingPunches: false, overtime: false },
    { date: daysAgo(2, 0, 0).split("T")[0], workMinutes: 482, lunchMinutes: 30, breakMinutes: 0, totalMinutes: 452, missingPunches: false, overtime: false },
    { date: daysAgo(3, 0, 0).split("T")[0], workMinutes: 485, lunchMinutes: 35, breakMinutes: 15, totalMinutes: 435, missingPunches: false, overtime: false },
    { date: daysAgo(4, 0, 0).split("T")[0], workMinutes: 475, lunchMinutes: 30, breakMinutes: 0, totalMinutes: 445, missingPunches: false, overtime: false },
    { date: daysAgo(5, 0, 0).split("T")[0], workMinutes: 490, lunchMinutes: 30, breakMinutes: 10, totalMinutes: 450, missingPunches: false, overtime: false },
    { date: daysAgo(6, 0, 0).split("T")[0], workMinutes: 510, lunchMinutes: 30, breakMinutes: 15, totalMinutes: 465, missingPunches: false, overtime: true },
  ],
  u3: [
    { date: daysAgo(0, 0, 0).split("T")[0], workMinutes: 350, lunchMinutes: 45, breakMinutes: 0, totalMinutes: 305, missingPunches: false, overtime: false },
    { date: daysAgo(1, 0, 0).split("T")[0], workMinutes: 485, lunchMinutes: 45, breakMinutes: 0, totalMinutes: 440, missingPunches: false, overtime: false },
    { date: daysAgo(2, 0, 0).split("T")[0], workMinutes: 475, lunchMinutes: 40, breakMinutes: 10, totalMinutes: 425, missingPunches: false, overtime: false },
    { date: daysAgo(3, 0, 0).split("T")[0], workMinutes: 480, lunchMinutes: 45, breakMinutes: 0, totalMinutes: 435, missingPunches: false, overtime: false },
  ],
  u5: [
    { date: daysAgo(0, 0, 0).split("T")[0], workMinutes: 390, lunchMinutes: 35, breakMinutes: 0, totalMinutes: 355, missingPunches: false, overtime: false },
    { date: daysAgo(1, 0, 0).split("T")[0], workMinutes: 480, lunchMinutes: 30, breakMinutes: 0, totalMinutes: 450, missingPunches: false, overtime: false },
  ],
  u6: [
    { date: daysAgo(0, 0, 0).split("T")[0], workMinutes: 360, lunchMinutes: 0, breakMinutes: 0, totalMinutes: 360, missingPunches: false, overtime: false },
    { date: daysAgo(1, 0, 0).split("T")[0], workMinutes: 480, lunchMinutes: 30, breakMinutes: 0, totalMinutes: 450, missingPunches: true, overtime: false },
  ],
  u8: [
    { date: daysAgo(1, 0, 0).split("T")[0], workMinutes: 485, lunchMinutes: 30, breakMinutes: 0, totalMinutes: 455, missingPunches: false, overtime: false },
  ],
}

// ── Weekly Hours (for reports charts) ──────────────────────
export const weeklyHoursChart = [
  { day: "Mon", hours: 8.2, overtime: 0.2 },
  { day: "Tue", hours: 7.8, overtime: 0 },
  { day: "Wed", hours: 8.5, overtime: 0.5 },
  { day: "Thu", hours: 7.5, overtime: 0 },
  { day: "Fri", hours: 8.0, overtime: 0 },
  { day: "Sat", hours: 0, overtime: 0 },
  { day: "Sun", hours: 0, overtime: 0 },
]

export const departmentHours = [
  { department: "Engineering", avgHours: 8.1, headcount: 3, overtimePercent: 12 },
  { department: "Marketing", avgHours: 7.6, headcount: 2, overtimePercent: 5 },
  { department: "Sales", avgHours: 8.3, headcount: 2, overtimePercent: 18 },
  { department: "HR", avgHours: 7.9, headcount: 1, overtimePercent: 3 },
]

// ── Default Settings ───────────────────────────────────────
export const defaultSettings: AppSettings = {
  companyName: "ClockFlow Inc.",
  timezone: "America/New_York",
  dateFormat: "MM/dd/yyyy",
  autoDeductLunch: false,
  lunchDurationMinutes: 30,
  maxBreakMinutes: 15,
  dailyOvertimeThreshold: 8,
  weeklyOvertimeThreshold: 40,
  overtimeMultiplier: 1.5,
  roundingMinutes: 5,
  lateGraceMinutes: 5,
  earlyDepartureGraceMinutes: 5,
  emailAlertsEnabled: true,
  missingPunchAlerts: true,
  overtimeAlerts: true,
}

// ── Helper functions ───────────────────────────────────────
export function getUserById(id: string): User | undefined {
  return users.find((u) => u.id === id)
}

export function getPunchesForUser(userId: string): Punch[] {
  return punches.filter((p) => p.userId === userId)
}

export function getTodayPunchesForUser(userId: string): Punch[] {
  const today = new Date().toDateString()
  return punches.filter(
    (p) => p.userId === userId && new Date(p.timestamp).toDateString() === today
  )
}

export function getCorrectionsForUser(userId: string): CorrectionRequest[] {
  return correctionRequests.filter((c) => c.userId === userId)
}

export function getEmployeeStatus(userId: string): "working" | "lunch" | "break" | "off" {
  const today = getTodayPunchesForUser(userId)
  if (today.length === 0) return "off"
  const last = today.sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  )[0]
  switch (last.type) {
    case "WORK_START":
    case "LUNCH_END":
    case "BREAK_END":
      return "working"
    case "LUNCH_START":
      return "lunch"
    case "BREAK_START":
      return "break"
    case "SHIFT_END":
      return "off"
    default:
      return "off"
  }
}
