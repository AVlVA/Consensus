import { generateText } from "ai"
import { AUTO_MODEL_ID, AUTO_ROUTE_MAP, MODELS } from "@/lib/models"

export const maxDuration = 60

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

const VALID_IDS = new Set(MODELS.map((m) => m.id))

// Classify a user prompt into a routing category using a small fast model.
// Falls back to the default category on any failure so Auto never blocks.
async function classifyAndRoute(userMessage: string): Promise<string> {
  try {
    const { text } = await generateText({
      model: "openai/gpt-5-mini",
      system:
        "You are a routing classifier. Read the user's request and reply with EXACTLY one lowercase word from this set: reasoning, creative, coding, factual, fast. No punctuation, no explanation.",
      prompt: userMessage,
    })
    const category = text.trim().toLowerCase().replace(/[^a-z]/g, "")
    return AUTO_ROUTE_MAP[category] ?? AUTO_ROUTE_MAP.default
  } catch (err) {
    console.log("[v0] auto-route classify failed, falling back:", err)
    return AUTO_ROUTE_MAP.default
  }
}

export async function POST(req: Request) {
  try {
    const { messages, model } = (await req.json()) as {
      messages: ChatMessage[]
      model?: string
    }

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "No messages provided" }, { status: 400 })
    }

    // Resolve which model to use. Auto runs a classifier on the latest user turn.
    let resolvedModel: string
    if (!model || model === AUTO_MODEL_ID) {
      const lastUser = [...messages].reverse().find((m) => m.role === "user")
      resolvedModel = lastUser
        ? await classifyAndRoute(lastUser.content)
        : AUTO_ROUTE_MAP.default
    } else if (VALID_IDS.has(model)) {
      resolvedModel = model
    } else {
      resolvedModel = AUTO_ROUTE_MAP.default
    }

    const result = await generateText({
      model: resolvedModel,
      system:
        "You are Consensus, a helpful AI assistant. When the Truth Layer is not active, you answer plainly and concisely, acknowledging uncertainty when it exists. Use clear prose, avoid filler, and keep replies grounded. Do not invent citations.",
      messages,
    })

    return Response.json({
      content: result.text,
      model: resolvedModel,
      // Tell the client whether Auto was used so the UI can surface the choice.
      routed: !model || model === AUTO_MODEL_ID,
    })
  } catch (err) {
    console.log("[v0] /api/chat error:", err)
    return Response.json({ error: "Failed to generate response" }, { status: 500 })
  }
}
