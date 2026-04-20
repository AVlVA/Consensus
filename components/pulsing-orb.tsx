"use client"

interface PulsingOrbProps {
  isNight: boolean
}

export function PulsingOrb({ isNight }: PulsingOrbProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none">
      <div
        className="rounded-full blur-3xl animate-pulse-orb"
        style={{
          backgroundColor: isNight ? "#f9e5d3" : "#6e5243",
          width: "40vw",
          height: "40vw",
          opacity: isNight ? 0.25 : 0.35,
          transition: "background-color 0.5s ease, opacity 0.5s ease",
        }}
      />
    </div>
  )
}
