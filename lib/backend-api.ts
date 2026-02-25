export type BackendRole = "EMPLOYEE" | "ADMIN" | "SUPER_ADMIN"

type BackendPunchType =
  | "WORK_START"
  | "BREAK_START"
  | "BREAK_END"
  | "LUNCH_START"
  | "LUNCH_END"
  | "WORK_END"

export interface AuthResponse {
  accessToken: string
  tokenType: string
  role: BackendRole
}

export interface BackendPunchLog {
  id: number
  employeeId: number
  employeeUserId: number
  employeeName: string
  teamId: number
  teamName: string
  eventType: BackendPunchType
  timestamp: string
  source: string
  note?: string
}

export interface FrontendPunch {
  id: string
  userId: string
  type:
    | "WORK_START"
    | "LUNCH_START"
    | "LUNCH_END"
    | "BREAK_START"
    | "BREAK_END"
    | "SHIFT_END"
  timestamp: string
  source: "web" | "mobile" | "admin"
  note?: string
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080"

async function apiRequest<T>(
  path: string,
  init?: RequestInit & { token?: string }
): Promise<T> {
  const { token, headers, ...rest } = init || {}
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...rest,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(headers || {}),
    },
    cache: "no-store",
  })

  if (!response.ok) {
    let message = `Request failed (${response.status})`
    try {
      const payload = await response.json()
      if (payload?.message) {
        message = payload.message
      }
    } catch {
      // Keep generic message.
    }
    throw new Error(message)
  }

  return (await response.json()) as T
}

export async function loginRequest(email: string, password: string): Promise<AuthResponse> {
  return apiRequest<AuthResponse>("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password }),
  })
}

export async function createPunchRequest(
  token: string,
  type:
    | "WORK_START"
    | "LUNCH_START"
    | "LUNCH_END"
    | "BREAK_START"
    | "BREAK_END"
    | "SHIFT_END"
): Promise<BackendPunchLog> {
  const eventType: BackendPunchType = type === "SHIFT_END" ? "WORK_END" : type
  return apiRequest<BackendPunchLog>("/api/punches", {
    method: "POST",
    token,
    body: JSON.stringify({
      eventType,
      source: "web",
    }),
  })
}

export async function getMyPunchesRequest(token: string, from?: string, to?: string) {
  const query = new URLSearchParams()
  if (from) query.set("from", from)
  if (to) query.set("to", to)
  const qs = query.toString()
  return apiRequest<BackendPunchLog[]>(`/api/punches/me${qs ? `?${qs}` : ""}`, {
    token,
  })
}

export async function getTeamPunchesRequest(
  token: string,
  teamId: number,
  from?: string,
  to?: string
) {
  const query = new URLSearchParams()
  if (from) query.set("from", from)
  if (to) query.set("to", to)
  const qs = query.toString()
  return apiRequest<BackendPunchLog[]>(
    `/api/admin/teams/${teamId}/punches${qs ? `?${qs}` : ""}`,
    { token }
  )
}

export function mapBackendPunch(log: BackendPunchLog): FrontendPunch {
  return {
    id: String(log.id),
    userId: String(log.employeeUserId),
    type: log.eventType === "WORK_END" ? "SHIFT_END" : log.eventType,
    timestamp: log.timestamp,
    source: (log.source === "mobile" || log.source === "admin" ? log.source : "web") as
      | "web"
      | "mobile"
      | "admin",
    note: log.note,
  }
}
