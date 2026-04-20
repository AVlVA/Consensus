"use client"

import { useEffect, useState } from "react"

export function LoadingIntro({ isLoaded }: { isLoaded: boolean }) {
  const [phase, setPhase] = useState<"letters" | "slide" | "done">("letters")

  useEffect(() => {
    if (!isLoaded) return
    const t1 = setTimeout(() => setPhase("slide"), 900)
    const t2 = setTimeout(() => setPhase("done"), 1800)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [isLoaded])

  if (phase === "done") return null

  const letters = "CONSENSUS".split("")

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#6e5243] transition-transform duration-[900ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === "slide" ? "-translate-y-full" : "translate-y-0"
      }`}
    >
      <div className="flex items-end gap-2">
        <div className="flex overflow-hidden">
          {letters.map((letter, i) => (
            <span
              key={i}
              className="inline-block font-sans text-3xl font-light tracking-[-0.02em] text-[#f9e5d3] md:text-6xl lg:text-7xl"
              style={{
                animation: "letter-rise 0.7s cubic-bezier(0.22, 1, 0.36, 1) forwards",
                animationDelay: `${i * 55}ms`,
                transform: "translateY(110%)",
                opacity: 0,
              }}
            >
              {letter}
            </span>
          ))}
        </div>
        <div
          className="mb-3 h-1.5 w-1.5 rounded-full bg-[#f9e5d3]"
          style={{
            animation: "letter-rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards",
            animationDelay: `${letters.length * 55 + 80}ms`,
            transform: "translateY(110%)",
            opacity: 0,
          }}
        />
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#f9e5d3]/60">
          <span className="h-px w-8 bg-[#f9e5d3]/40" />
          <span>The Truth Layer for AI</span>
          <span className="h-px w-8 bg-[#f9e5d3]/40" />
        </div>
      </div>
    </div>
  )
}
