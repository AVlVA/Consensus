"use client"

import { VerifiedBadge } from "./verified-badge"

export type Source = {
  label: string
  url: string
}

export type Message = {
  id: string
  role: "user" | "assistant"
  content: string
  agreement?: string
  models?: string[]
  sources?: Source[]
  divergence?: string
}

export function ChatMessage({ message }: { message: Message }) {
  if (message.role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] rounded-2xl rounded-tr-sm bg-foreground/15 px-5 py-3 backdrop-blur-md md:max-w-[70%]">
          <p className="text-base leading-relaxed text-foreground md:text-lg">{message.content}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center gap-3">
        {message.agreement && <VerifiedBadge agreement={message.agreement} />}
        {message.models && message.models.length > 0 && (
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/50">
            {message.models.length} models
          </span>
        )}
      </div>

      <div className="max-w-[95%] md:max-w-[80%]">
        <p className="whitespace-pre-wrap text-base leading-relaxed text-foreground/95 md:text-lg">
          {message.content}
        </p>
      </div>

      {message.divergence && (
        <div className="max-w-[95%] rounded-lg border-l-2 border-foreground/30 bg-foreground/5 px-4 py-3 md:max-w-[80%]">
          <p className="mb-1 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">
            Divergence detected
          </p>
          <p className="text-sm leading-relaxed text-foreground/80">{message.divergence}</p>
        </div>
      )}

      {message.sources && message.sources.length > 0 && (
        <div className="max-w-[95%] md:max-w-[80%]">
          <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/50">Primary sources</p>
          <div className="flex flex-wrap gap-2">
            {message.sources.map((src, i) => (
              <a
                key={i}
                href={src.url}
                className="group flex items-center gap-2 rounded-full border border-foreground/15 bg-foreground/5 px-3 py-1.5 backdrop-blur-sm transition-all hover:border-foreground/30 hover:bg-foreground/10"
              >
                <span className="font-mono text-[10px] text-foreground/60 group-hover:text-foreground/80">
                  [{i + 1}]
                </span>
                <span className="text-xs text-foreground/85">{src.label}</span>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
