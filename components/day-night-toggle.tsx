"use client"

import { Sun, Moon } from "lucide-react"

interface DayNightToggleProps {
  isNight: boolean
  onToggle: () => void
}

export function DayNightToggle({ isNight, onToggle }: DayNightToggleProps) {
  return (
    <button
      onClick={onToggle}
      className="relative flex h-8 w-16 items-center rounded-full border border-foreground/20 bg-foreground/15 p-1 backdrop-blur-md transition-all duration-300 hover:bg-foreground/25"
      aria-label={isNight ? "Switch to day mode" : "Switch to night mode"}
    >
      <div
        className={`absolute flex h-6 w-6 items-center justify-center rounded-full bg-foreground transition-transform duration-300 ${
          isNight ? "translate-x-8" : "translate-x-0"
        }`}
      >
        {isNight ? (
          <Moon className="h-3.5 w-3.5 text-background" />
        ) : (
          <Sun className="h-3.5 w-3.5 text-background" />
        )}
      </div>
      <span className="sr-only">{isNight ? "Night mode" : "Day mode"}</span>
    </button>
  )
}
