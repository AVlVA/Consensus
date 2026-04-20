"use client"

import { useRef, useState, useEffect } from "react"

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

type Char = { value: string; decoded: boolean }

export function DecodingText({ text, className }: { text: string; className?: string }) {
  const [chars, setChars] = useState<Char[]>(() => text.split("").map((c) => ({ value: c, decoded: true })))
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const iteration = useRef(0)

  useEffect(() => {
    setChars(text.split("").map((c) => ({ value: c, decoded: true })))
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [text])

  const startDecode = () => {
    if (intervalRef.current) clearInterval(intervalRef.current)
    iteration.current = 0

    intervalRef.current = setInterval(() => {
      const next: Char[] = text.split("").map((char, idx) => {
        if (char === " ") return { value: " ", decoded: true }
        if (idx < iteration.current) return { value: text[idx], decoded: true }
        return { value: CHARS[Math.floor(Math.random() * CHARS.length)], decoded: false }
      })

      setChars(next)

      if (iteration.current >= text.length) {
        if (intervalRef.current) clearInterval(intervalRef.current)
      }
      iteration.current += 1 / 4
    }, 55)
  }

  return (
    <span
      onMouseEnter={startDecode}
      className={className}
      style={{ position: "relative", display: "inline-block", whiteSpace: "pre" }}
      aria-label={text}
    >
      {text.split("").map((finalChar, i) => {
        const c = chars[i]
        return (
          <span key={i} style={{ position: "relative", display: "inline-block" }}>
            {/* Per-letter width anchor using the final character (invisible) */}
            <span aria-hidden="true" style={{ visibility: "hidden" }}>
              {finalChar === " " ? "\u00A0" : finalChar}
            </span>
            {/* Live character centered over the anchor */}
            <span
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: c?.decoded ? "inherit" : "#e8b07a",
                transition: "color 120ms ease-out",
              }}
            >
              {c?.value ?? finalChar}
            </span>
          </span>
        )
      })}
    </span>
  )
}
