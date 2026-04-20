"use client"

import { useEffect, useRef, useState } from "react"
import { Check, ChevronDown, Sparkles } from "lucide-react"
import { MODELS, getModel, AUTO_MODEL_ID, type ModelOption } from "@/lib/models"

type Props = {
  value: string
  onChange: (id: string) => void
  disabled?: boolean
}

export function ModelSelector({ value, onChange, disabled }: Props) {
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef<HTMLDivElement>(null)
  const current = getModel(value)

  useEffect(() => {
    if (!open) return
    const onDown = (e: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false)
    }
    window.addEventListener("mousedown", onDown)
    window.addEventListener("keydown", onKey)
    return () => {
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("keydown", onKey)
    }
  }, [open])

  // Group options by provider, keeping Auto pinned at the top as its own group.
  const auto = MODELS.find((m) => m.id === AUTO_MODEL_ID)!
  const grouped = MODELS.filter((m) => m.id !== AUTO_MODEL_ID).reduce<
    Record<string, ModelOption[]>
  >((acc, m) => {
    ;(acc[m.provider] ??= []).push(m)
    return acc
  }, {})

  const isAuto = current.id === AUTO_MODEL_ID

  return (
    <div ref={wrapperRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="group flex items-center gap-2 rounded-full border border-foreground/20 bg-foreground/10 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-foreground/90 backdrop-blur-md transition-all hover:border-foreground/40 hover:bg-foreground/20 disabled:cursor-not-allowed disabled:opacity-40"
      >
        {isAuto ? (
          <Sparkles className="h-3.5 w-3.5" style={{ color: current.accentColor }} />
        ) : (
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: current.accentColor }}
          />
        )}
        <span className="whitespace-nowrap">{current.label}</span>
        <ChevronDown
          className="h-3 w-3 text-foreground/60 transition-transform"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute bottom-full left-0 z-30 mb-2 w-[300px] overflow-hidden rounded-2xl border border-foreground/15 bg-[#2a1f19]/90 shadow-2xl backdrop-blur-xl"
        >
          <div className="p-1.5">
            <ModelRow
              option={auto}
              selected={isAuto}
              onSelect={() => {
                onChange(auto.id)
                setOpen(false)
              }}
              featured
            />
          </div>

          <div className="h-px w-full bg-foreground/10" />

          <div className="max-h-[420px] overflow-y-auto p-1.5">
            {Object.entries(grouped).map(([provider, options]) => (
              <div key={provider} className="mb-2 last:mb-0">
                <div className="px-3 pb-1.5 pt-2 font-mono text-[9px] uppercase tracking-[0.25em] text-foreground/45">
                  {provider}
                </div>
                {options.map((opt) => (
                  <ModelRow
                    key={opt.id}
                    option={opt}
                    selected={opt.id === current.id}
                    onSelect={() => {
                      onChange(opt.id)
                      setOpen(false)
                    }}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function ModelRow({
  option,
  selected,
  onSelect,
  featured,
}: {
  option: ModelOption
  selected: boolean
  onSelect: () => void
  featured?: boolean
}) {
  return (
    <button
      type="button"
      role="option"
      aria-selected={selected}
      onClick={onSelect}
      className="group flex w-full items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-foreground/10"
    >
      <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center">
        {featured ? (
          <Sparkles className="h-3.5 w-3.5" style={{ color: option.accentColor }} />
        ) : (
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: option.accentColor }}
          />
        )}
      </span>
      <span className="flex-1">
        <span className="flex items-center justify-between gap-2">
          <span className="font-sans text-sm font-medium text-foreground">{option.label}</span>
          {selected && <Check className="h-3.5 w-3.5 text-foreground/80" />}
        </span>
        <span className="mt-0.5 block text-[11px] leading-snug text-foreground/55">
          {option.description}
        </span>
      </span>
    </button>
  )
}
