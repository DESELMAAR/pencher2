import type { BackendRole } from "@/lib/backend-api"

const AUTH_STORAGE_KEY = "clockflow_auth"
const AUTH_SESSION_EVENT = "clockflow-auth-session-change"

export interface AuthSession {
  token: string
  role: BackendRole
  email?: string
  userId?: string
}

let cachedRawSession: string | null | undefined
let cachedParsedSession: AuthSession | null = null

function decodeJwtPayload(token: string): Record<string, unknown> | null {
  try {
    const payload = token.split(".")[1]
    if (!payload) return null
    const normalized = payload.replace(/-/g, "+").replace(/_/g, "/")
    const decoded = atob(normalized)
    return JSON.parse(decoded) as Record<string, unknown>
  } catch {
    return null
  }
}

export function buildSession(token: string, role: BackendRole): AuthSession {
  const payload = decodeJwtPayload(token)
  return {
    token,
    role,
    email: typeof payload?.email === "string" ? payload.email : undefined,
    userId: typeof payload?.sub === "string" ? payload.sub : undefined,
  }
}

export function saveSession(session: AuthSession) {
  if (typeof window === "undefined") return
  const raw = JSON.stringify(session)
  window.localStorage.setItem(AUTH_STORAGE_KEY, raw)
  cachedRawSession = raw
  cachedParsedSession = session
  window.dispatchEvent(new Event(AUTH_SESSION_EVENT))
}

export function getSession(): AuthSession | null {
  if (typeof window === "undefined") return null
  const raw = window.localStorage.getItem(AUTH_STORAGE_KEY)
  if (raw === cachedRawSession) return cachedParsedSession

  if (!raw) {
    cachedRawSession = raw
    cachedParsedSession = null
    return null
  }

  try {
    const parsed = JSON.parse(raw) as AuthSession
    cachedRawSession = raw
    cachedParsedSession = parsed
    return parsed
  } catch {
    cachedRawSession = raw
    cachedParsedSession = null
    return null
  }
}

export function clearSession() {
  if (typeof window === "undefined") return
  window.localStorage.removeItem(AUTH_STORAGE_KEY)
  cachedRawSession = null
  cachedParsedSession = null
  window.dispatchEvent(new Event(AUTH_SESSION_EVENT))
}

export const authSessionEventName = AUTH_SESSION_EVENT
