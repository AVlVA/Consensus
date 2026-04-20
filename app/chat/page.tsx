"use client"

import { Shader, ChromaFlow, Swirl } from "shaders/react"
import { GrainOverlay } from "@/components/grain-overlay"
import { ChatMessage, type Message } from "@/components/chat/chat-message"
import { DayNightToggle } from "@/components/day-night-toggle"
import { ModelSelector } from "@/components/chat/model-selector"
import { AUTO_MODEL_ID } from "@/lib/models"
import { useThemeMode } from "@/hooks/use-theme-mode"
import Link from "next/link"
import { ArrowLeft, ArrowUp, ShieldCheck, Loader2 } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const SUGGESTIONS = [
  "What does recent research say about semaglutide for cardiovascular risk?",
  "Summarize the current state of fusion energy commercialization.",
  "Is there consensus on the efficacy of RLHF vs. DPO for alignment?",
  "What are the key holdings in Loper Bright v. Raimondo?",
]

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const [isVerifying, setIsVerifying] = useState(false)
  const [isVerifyActive, setIsVerifyActive] = useState(false)
  const [selectedModel, setSelectedModel] = useState<string>(AUTO_MODEL_ID)
  const scrollRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const { isNight, toggle: toggleNight } = useThemeMode()

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" })
    }
  }, [messages, isVerifying])

  const handleSend = async () => {
    const trimmed = input.trim()
    if (!trimmed || isVerifying) return

    const userMsg: Message = { id: crypto.randomUUID(), role: "user", content: trimmed }
    const nextMessages = [...messages, userMsg]
    setMessages(nextMessages)
    setInput("")
    setIsVerifying(true)

    // Build the plain {role, content} history the API expects.
    const history = nextMessages.map((m) => ({ role: m.role, content: m.content }))

    try {
      const endpoint = isVerifyActive ? "/api/verify" : "/api/chat"
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: history,
          // Model is only relevant for standard chat; verify uses a fixed panel.
          ...(isVerifyActive ? {} : { model: selectedModel }),
        }),
      })

      if (!res.ok) {
        const { error } = await res.json().catch(() => ({ error: "Request failed" }))
        throw new Error(error ?? "Request failed")
      }

      const data = await res.json()
      const assistantMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.content ?? "",
        ...(data.agreement ? { agreement: data.agreement } : {}),
        ...(data.models ? { models: data.models } : {}),
        ...(data.sources ? { sources: data.sources } : {}),
        ...(data.divergence ? { divergence: data.divergence } : {}),
      }
      setMessages((prev) => [...prev, assistantMsg])
    } catch (err) {
      console.log("[v0] chat error:", err)
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content:
            "Something went wrong while generating a response. Please try again in a moment.",
        },
      ])
    } finally {
      setIsVerifying(false)
      inputRef.current?.focus()
    }
  }

  const handleSuggestion = (text: string) => {
    setInput(text)
    inputRef.current?.focus()
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const hasMessages = messages.length > 0

  return (
    <main className="relative flex h-screen w-full flex-col overflow-hidden bg-background">
      {/* Shader background */}
      <div className="fixed inset-0 z-0" style={{ contain: "strict" }}>
        <Shader className="h-full w-full">
          <Swirl
            colorA={isNight ? "#2a1f19" : "#6e5243"}
            colorB={isNight ? "#6e5243" : "#f9e5d3"}
            speed={0.18}
            detail={0.45}
            blend={isNight ? 96 : 93}
            coarseX={10}
            coarseY={10}
            mediumX={12}
            mediumY={12}
            fineX={15}
            fineY={15}
          />
          <ChromaFlow
            baseColor={isNight ? "#2a1f19" : "#6e5243"}
            upColor={isNight ? "#f9e5d3" : "#3d2e26"}
            downColor={isNight ? "#f9e5d3" : "#3d2e26"}
            leftColor={isNight ? "#f9e5d3" : "#3d2e26"}
            rightColor={isNight ? "#f9e5d3" : "#3d2e26"}
            intensity={isNight ? 0.5 : 0.6}
            radius={1.4}
            momentum={25}
            maskType="alpha"
            opacity={isNight ? 0.7 : 0.85}
          />
        </Shader>
        <div
          className={`absolute inset-0 transition-colors duration-500 ${
            isNight ? "bg-[#1a120e]/75" : "bg-[#6e5243]/55"
          }`}
        />
      </div>
      <GrainOverlay />

      {/* Header */}
      <header className="relative z-20 flex items-center justify-between border-b border-foreground/10 px-6 py-5 backdrop-blur-sm md:px-12">
        <Link
          href="/"
          className="group flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] text-foreground/70 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
          <span>Back</span>
        </Link>

        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-foreground/15 backdrop-blur-md">
            <span className="font-sans text-sm font-bold text-foreground">C</span>
          </div>
          <span className="font-sans text-base font-semibold tracking-tight text-foreground">Consensus</span>
        </Link>

        <div className="flex items-center gap-4">
          <div
            className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.25em] transition-all duration-300"
            style={{
              color: isVerifyActive ? "#e8b07a" : "transparent",
              opacity: isVerifyActive ? 1 : 0,
              pointerEvents: isVerifyActive ? "auto" : "none",
            }}
            aria-hidden={!isVerifyActive}
          >
            <span
              className="h-1.5 w-1.5 rounded-full transition-colors duration-300"
              style={{ backgroundColor: "#e8b07a" }}
            />
            <span className="hidden md:inline">Truth Layer Active</span>
            <span className="md:hidden">Active</span>
          </div>
          <DayNightToggle isNight={isNight} onToggle={toggleNight} />
        </div>
      </header>

      {/* Chat viewport */}
      <div ref={scrollRef} className="relative z-10 flex-1 overflow-y-auto">
        <div className="mx-auto w-full max-w-3xl px-6 py-10 md:px-8 md:py-16">
          {!hasMessages ? (
            <EmptyState onSuggestion={handleSuggestion} />
          ) : (
            <div className="flex flex-col gap-10">
              {messages.map((m) => (
                <ChatMessage key={m.id} message={m} />
              ))}
              {isVerifying && (isVerifyActive ? <VerifyingIndicator /> : <ThinkingIndicator />)}
            </div>
          )}
        </div>
      </div>

      {/* Input dock */}
      <div className="relative z-20 border-t border-foreground/10 bg-background/40 px-4 py-5 backdrop-blur-md md:px-8 md:py-6">
        <div className="mx-auto w-full max-w-3xl">
          <div className="group relative rounded-2xl border border-foreground/15 bg-foreground/5 backdrop-blur-md transition-all focus-within:border-foreground/30 focus-within:bg-foreground/10">
            <textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isVerifyActive
                  ? "Ask anything. Consensus will route it across every model and return a verified answer."
                  : "Ask anything. Enable the Truth Layer to verify across multiple models."
              }
              rows={2}
              disabled={isVerifying}
              className="w-full resize-none bg-transparent px-5 py-4 pr-16 text-sm leading-relaxed text-foreground placeholder:text-foreground/40 focus:outline-none disabled:opacity-60 md:text-base"
            />
            <button
              onClick={handleSend}
              disabled={!input.trim() || isVerifying}
              aria-label={isVerifyActive ? "Verify" : "Send"}
              className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-xl bg-foreground text-background transition-all hover:scale-105 hover:bg-foreground/90 disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:scale-100"
            >
              {isVerifying ? <Loader2 className="h-4 w-4 animate-spin" /> : <ArrowUp className="h-4 w-4" />}
            </button>
          </div>

          <div className="mt-3 flex items-center justify-between gap-3 px-1">
            <ModelSelector
              value={selectedModel}
              onChange={setSelectedModel}
              disabled={isVerifying || isVerifyActive}
            />
            <button
              onClick={() => {
                setIsVerifyActive((v) => {
                  const next = !v
                  // When Truth Layer turns on, reset the pill back to Auto so it
                  // doesn't look like a single model is being used.
                  if (next) setSelectedModel(AUTO_MODEL_ID)
                  return next
                })
              }}
              aria-pressed={isVerifyActive}
              className="group flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.25em] backdrop-blur-md transition-all"
              style={{
                borderColor: isVerifyActive ? "#e8b07a66" : "rgba(255,255,255,0.2)",
                backgroundColor: isVerifyActive ? "#e8b07a1a" : "rgba(255,255,255,0.1)",
                color: isVerifyActive ? "#e8b07a" : undefined,
              }}
            >
              <ShieldCheck
                className="h-3.5 w-3.5 transition-transform"
                style={{
                  transform: isVerifyActive ? "scale(1.05)" : "scale(1)",
                }}
              />
              <span>{isVerifyActive ? "Truth Layer On" : "Verify"}</span>
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}

function EmptyState({ onSuggestion }: { onSuggestion: (text: string) => void }) {
  return (
    <div className="flex flex-col items-start gap-10 pt-8 md:pt-16">
      <div className="inline-flex items-center gap-2 rounded-full border border-foreground/20 bg-foreground/10 px-3 py-1 backdrop-blur-md">
        <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
        <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/80">
          Verified inference
        </span>
      </div>

      <div>
        <h1 className="font-sans text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
          What would you like
          <br />
          <span className="text-foreground/50">to verify?</span>
        </h1>
        <p className="mt-5 max-w-xl text-sm leading-relaxed text-foreground/70 md:text-base">
          Your prompt is routed to a dozen frontier models in parallel. Consensus reconciles their answers, grounds
          every claim in primary sources, and returns a single verified response — with disagreement made visible.
        </p>
      </div>

      <div className="w-full">
        <p className="mb-4 font-mono text-[10px] uppercase tracking-[0.25em] text-foreground/50">
          Suggested verifications
        </p>
        <div className="flex flex-col gap-2">
          {SUGGESTIONS.map((s, i) => (
            <button
              key={i}
              onClick={() => onSuggestion(s)}
              className="group flex items-center justify-between gap-4 rounded-xl border border-foreground/10 bg-foreground/5 px-4 py-3.5 text-left backdrop-blur-sm transition-all hover:border-foreground/25 hover:bg-foreground/10"
            >
              <span className="text-sm text-foreground/85 transition-colors group-hover:text-foreground md:text-[15px]">
                {s}
              </span>
              <ArrowUp className="h-4 w-4 shrink-0 rotate-45 text-foreground/40 transition-all group-hover:rotate-0 group-hover:text-foreground/80" />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

function ThinkingIndicator() {
  return (
    <div className="flex items-center gap-2 self-start font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/60">
      <Loader2 className="h-3 w-3 animate-spin" />
      <span>Thinking</span>
    </div>
  )
}

function VerifyingIndicator() {
  const stages = [
    "Routing to 6 models",
    "Collecting primary sources",
    "Reconciling outputs",
    "Signing audit trail",
  ]

  return (
    <div className="flex flex-col gap-3">
      <div className="inline-flex items-center gap-2 self-start rounded-full border border-foreground/20 bg-foreground/10 px-3 py-1 backdrop-blur-md">
        <Loader2 className="h-3 w-3 animate-spin text-foreground" />
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-foreground/90">Verifying</span>
      </div>
      <div className="flex flex-col gap-1.5">
        {stages.map((stage, i) => (
          <div
            key={i}
            className="flex items-center gap-3 font-mono text-xs text-foreground/70"
            style={{
              animation: `stage-pulse 1.6s ease-in-out ${i * 0.3}s infinite`,
            }}
          >
            <span className="h-px w-4 bg-foreground/40" />
            <span>{stage}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
