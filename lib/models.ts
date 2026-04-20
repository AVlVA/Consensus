export type ModelOption = {
  id: string
  label: string
  provider: string
  description: string
  accentColor: string
}

export const AUTO_MODEL_ID = "auto"

// Brand accent colors kept within the warm earth-tone palette for cohesion.
const BRAND_ACCENT: Record<string, string> = {
  Consensus: "#e8b07a",
  OpenAI: "#a3c9a8",
  Anthropic: "#e0a988",
  Google: "#d4b87a",
  xAI: "#e8dcc8",
  Meta: "#b8a68a",
  Mistral: "#c9826a",
  DeepSeek: "#b5c4a8",
  Cohere: "#d8c89a",
  Perplexity: "#a8bfb8",
}

export const MODELS: ModelOption[] = [
  {
    id: AUTO_MODEL_ID,
    label: "Auto",
    provider: "Consensus",
    description: "Intelligently routes each prompt to the best model",
    accentColor: BRAND_ACCENT.Consensus,
  },

  // OpenAI
  {
    id: "openai/gpt-5",
    label: "GPT-5",
    provider: "OpenAI",
    description: "Flagship model for advanced reasoning and coding",
    accentColor: BRAND_ACCENT.OpenAI,
  },
  {
    id: "openai/gpt-5-mini",
    label: "GPT-5 Mini",
    provider: "OpenAI",
    description: "Fast, efficient general-purpose workhorse",
    accentColor: BRAND_ACCENT.OpenAI,
  },
  {
    id: "openai/gpt-5-nano",
    label: "GPT-5 Nano",
    provider: "OpenAI",
    description: "Lowest latency for short replies and classification",
    accentColor: BRAND_ACCENT.OpenAI,
  },
  {
    id: "openai/o4",
    label: "o4",
    provider: "OpenAI",
    description: "Deep step-by-step reasoning for hard problems",
    accentColor: BRAND_ACCENT.OpenAI,
  },

  // Anthropic
  {
    id: "anthropic/claude-opus-4.7",
    label: "Claude Opus 4.7",
    provider: "Anthropic",
    description: "Latest Opus — strongest long-form reasoning and writing",
    accentColor: BRAND_ACCENT.Anthropic,
  },
  {
    id: "anthropic/claude-sonnet-4.5",
    label: "Claude Sonnet 4.5",
    provider: "Anthropic",
    description: "Balanced speed and quality for everyday work",
    accentColor: BRAND_ACCENT.Anthropic,
  },
  {
    id: "anthropic/claude-haiku-4",
    label: "Claude Haiku 4",
    provider: "Anthropic",
    description: "Fastest Claude for high-volume lightweight tasks",
    accentColor: BRAND_ACCENT.Anthropic,
  },

  // Google
  {
    id: "google/gemini-3-pro",
    label: "Gemini 3 Pro",
    provider: "Google",
    description: "Top-tier multimodal reasoning with long context",
    accentColor: BRAND_ACCENT.Google,
  },
  {
    id: "google/gemini-3-flash",
    label: "Gemini 3 Flash",
    provider: "Google",
    description: "Multimodal and lightning fast",
    accentColor: BRAND_ACCENT.Google,
  },
  {
    id: "google/gemini-3-flash-lite",
    label: "Gemini 3 Flash Lite",
    provider: "Google",
    description: "Ultra-low latency for high-throughput pipelines",
    accentColor: BRAND_ACCENT.Google,
  },

  // xAI
  {
    id: "xai/grok-4",
    label: "Grok 4",
    provider: "xAI",
    description: "Frontier reasoning with real-time knowledge",
    accentColor: BRAND_ACCENT.xAI,
  },
  {
    id: "xai/grok-4-mini",
    label: "Grok 4 Mini",
    provider: "xAI",
    description: "Compact Grok for faster conversational turns",
    accentColor: BRAND_ACCENT.xAI,
  },

  // Meta
  {
    id: "meta/llama-4-maverick",
    label: "Llama 4 Maverick",
    provider: "Meta",
    description: "Open-weight flagship — strong reasoning and tool use",
    accentColor: BRAND_ACCENT.Meta,
  },
  {
    id: "meta/llama-4-scout",
    label: "Llama 4 Scout",
    provider: "Meta",
    description: "Lightweight open-weight model for edge and self-hosting",
    accentColor: BRAND_ACCENT.Meta,
  },

  // Mistral
  {
    id: "mistral/mistral-large-2",
    label: "Mistral Large 2",
    provider: "Mistral",
    description: "European frontier model with strong multilingual skills",
    accentColor: BRAND_ACCENT.Mistral,
  },
  {
    id: "mistral/codestral",
    label: "Codestral",
    provider: "Mistral",
    description: "Specialized for code generation and completion",
    accentColor: BRAND_ACCENT.Mistral,
  },

  // DeepSeek
  {
    id: "deepseek/deepseek-v3",
    label: "DeepSeek V3",
    provider: "DeepSeek",
    description: "Efficient open-weight model with broad capabilities",
    accentColor: BRAND_ACCENT.DeepSeek,
  },
  {
    id: "deepseek/deepseek-r1",
    label: "DeepSeek R1",
    provider: "DeepSeek",
    description: "Reasoning-tuned model with transparent chain-of-thought",
    accentColor: BRAND_ACCENT.DeepSeek,
  },

  // Cohere
  {
    id: "cohere/command-r-plus",
    label: "Command R+",
    provider: "Cohere",
    description: "Retrieval-augmented generation and enterprise RAG",
    accentColor: BRAND_ACCENT.Cohere,
  },

  // Perplexity
  {
    id: "perplexity/sonar-pro",
    label: "Sonar Pro",
    provider: "Perplexity",
    description: "Web-grounded answers with live citations",
    accentColor: BRAND_ACCENT.Perplexity,
  },
]

export function getModel(id: string): ModelOption {
  return MODELS.find((m) => m.id === id) ?? MODELS[0]
}

// Auto router: maps a prompt category to the best model for that task.
// Updated to the latest flagships across brands.
export const AUTO_ROUTE_MAP: Record<string, string> = {
  reasoning: "anthropic/claude-opus-4.7",
  creative: "anthropic/claude-opus-4.7",
  coding: "openai/gpt-5",
  factual: "perplexity/sonar-pro",
  fast: "openai/gpt-5-mini",
  default: "openai/gpt-5-mini",
}
