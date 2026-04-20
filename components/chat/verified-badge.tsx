"use client"

import { ShieldCheck } from "lucide-react"

export function VerifiedBadge({ agreement }: { agreement: string }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-foreground/10 px-3 py-1 backdrop-blur-md">
      <ShieldCheck className="h-3 w-3 text-foreground" />
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/90">
        Verified · {agreement}
      </span>
    </div>
  )
}
