"use client"

import { useCallback, useEffect, useState } from "react"

const STORAGE_KEY = "consensus:theme-mode"
const EVENT_NAME = "consensus:theme-change"

type ThemeMode = "day" | "night"

function readStoredMode(): ThemeMode {
  if (typeof window === "undefined") return "day"
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    if (stored === "day" || stored === "night") return stored
  } catch {
    // ignore storage errors (private mode, etc.)
  }
  return "day"
}

export function useThemeMode() {
  const [isNight, setIsNight] = useState(false)
  const [isHydrated, setIsHydrated] = useState(false)

  // Hydrate from storage on mount
  useEffect(() => {
    setIsNight(readStoredMode() === "night")
    setIsHydrated(true)
  }, [])

  // Sync across tabs and across components on the same page
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY && (e.newValue === "day" || e.newValue === "night")) {
        setIsNight(e.newValue === "night")
      }
    }
    const handleCustom = (e: Event) => {
      const detail = (e as CustomEvent<ThemeMode>).detail
      if (detail === "day" || detail === "night") {
        setIsNight(detail === "night")
      }
    }
    window.addEventListener("storage", handleStorage)
    window.addEventListener(EVENT_NAME, handleCustom)
    return () => {
      window.removeEventListener("storage", handleStorage)
      window.removeEventListener(EVENT_NAME, handleCustom)
    }
  }, [])

  const setMode = useCallback((next: boolean) => {
    setIsNight(next)
    if (typeof window === "undefined") return
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? "night" : "day")
    } catch {
      // ignore
    }
    window.dispatchEvent(new CustomEvent<ThemeMode>(EVENT_NAME, { detail: next ? "night" : "day" }))
  }, [])

  const toggle = useCallback(() => {
    setMode(!isNight)
  }, [isNight, setMode])

  return { isNight, toggle, setMode, isHydrated }
}
