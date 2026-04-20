"use client"

interface ScrollProgressProps {
  currentSection: number
  totalSections: number
  labels: string[]
  onNavigate: (index: number) => void
}

export function ScrollProgress({ currentSection, totalSections, labels, onNavigate }: ScrollProgressProps) {
  const progress = ((currentSection + 1) / totalSections) * 100

  return (
    <div className="fixed bottom-6 left-1/2 z-40 hidden -translate-x-1/2 md:block">
      <div className="flex items-center gap-4 rounded-full border border-foreground/15 bg-foreground/5 px-4 py-2 backdrop-blur-md">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">
          {String(currentSection + 1).padStart(2, "0")}
        </span>

        <div className="relative h-px w-40 overflow-hidden bg-foreground/15">
          <div
            className="absolute left-0 top-0 h-full bg-foreground/90 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex items-center gap-2">
          {labels.map((label, i) => (
            <button
              key={label}
              onClick={() => onNavigate(i)}
              aria-label={`Go to ${label} section`}
              className="group relative flex h-6 w-6 items-center justify-center"
            >
              <span
                className={`h-1 w-1 rounded-full transition-all duration-300 ${
                  currentSection === i
                    ? "w-3 bg-foreground"
                    : "bg-foreground/30 group-hover:bg-foreground/70"
                }`}
              />
            </button>
          ))}
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">
          {String(totalSections).padStart(2, "0")}
        </span>
      </div>
    </div>
  )
}
