"use client"

export function RefinedFooter() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-8 border-t border-foreground/15 pt-6 md:mt-12 md:pt-8">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between md:gap-8">
        <div className="flex items-end gap-3">
          <span className="font-sans text-[clamp(2.5rem,7vw,5rem)] font-light leading-none tracking-tight text-foreground">
            Consensus
          </span>
          <span className="mb-2 h-1.5 w-1.5 rounded-full bg-foreground md:mb-3" />
        </div>

        <div className="flex flex-col gap-3 md:items-end md:gap-2">
          <p className="max-w-xs text-xs leading-relaxed text-foreground/70 md:text-right md:text-sm">
            The truth layer for AI. Neutral by design. Accountable by default.
          </p>
          <div className="flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/50">
            <span>{year}</span>
            <span className="h-px w-6 bg-foreground/30" />
            <span>Consensus Labs, Inc.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
