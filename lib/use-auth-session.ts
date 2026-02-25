"use client"

import { useSyncExternalStore } from "react"
import {
  authSessionEventName,
  getSession,
  type AuthSession,
} from "@/lib/auth-session"

function subscribe(onStoreChange: () => void) {
  const onStorage = () => onStoreChange()
  window.addEventListener("storage", onStorage)
  window.addEventListener(authSessionEventName, onStorage)

  return () => {
    window.removeEventListener("storage", onStorage)
    window.removeEventListener(authSessionEventName, onStorage)
  }
}

function getSnapshot(): AuthSession | null {
  return getSession()
}

function getServerSnapshot(): undefined {
  return undefined
}

export function useAuthSession(): AuthSession | null | undefined {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}
