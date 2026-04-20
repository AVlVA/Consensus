"use client"

const PARTNERS = [
  "OpenAI",
  "Anthropic",
  "Google DeepMind",
  "Meta AI",
  "Mistral",
  "xAI",
  "Cohere",
  "Perplexity",
  "DeepSeek",
  "Amazon Nova",
  "Microsoft",
  "Nvidia",
  "Ollama",
  "Local LLMs",
  "Hugging Face",
  "Llama.cpp",
]

export function PartnersCarousel() {
  // Duplicate the list for a seamless infinite marquee
  const loop = [...PARTNERS, ...PARTNERS]

  return (
    <div
      className="relative w-full overflow-hidden border-y border-foreground/10 py-5"
      style={{
        WebkitMaskImage:
          "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
        maskImage: "linear-gradient(to right, transparent 0%, black 12%, black 88%, transparent 100%)",
      }}
    >
      <div className="flex items-center gap-12 md:gap-16 animate-[marquee_40s_linear_infinite] whitespace-nowrap">
        {loop.map((name, i) => (
          <div key={i} className="flex items-center gap-12 md:gap-16">
            <span className="font-sans text-xl font-light tracking-tight text-foreground/70 md:text-2xl">
              {name}
            </span>
            <span className="h-1 w-1 shrink-0 rounded-full bg-foreground/30" />
          </div>
        ))}
      </div>

    </div>
  )
}
