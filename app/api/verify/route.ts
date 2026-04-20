import { generateText, Output } from "ai"
import { z } from "zod"

export const maxDuration = 120

type ChatMessage = {
  role: "user" | "assistant"
  content: string
}

type PanelModel = {
  id: string
  label: string
}

const PANEL: PanelModel[] = [
  { id: "openai/gpt-5", label: "GPT-5" },
  { id: "anthropic/claude-opus-4.7", label: "Claude Opus 4.7" },
  { id: "google/gemini-3-pro", label: "Gemini 3 Pro" },
]

const PANELIST_SYSTEM =
  "You are one of several frontier AI models being consulted in parallel by the Consensus truth layer. " +
  "Answer the user's question directly, concisely, and honestly. Acknowledge uncertainty when it exists. " +
  "Do not fabricate citations. If you reference a source, name it plainly (publication · year) without URLs. " +
  "Keep your answer under ~180 words so it can be reconciled with other models."

const SYNTHESIZER_SYSTEM =
  "You are the Consensus synthesizer. You receive a user question and answers from multiple frontier AI models. " +
  "Produce one verified response for the user.\n\n" +
  "Rules:\n" +
  "- Preserve claims that appear in the majority of answers.\n" +
  "- Down-weight or exclude claims that appear in only one model.\n" +
  "- If models materially disagree, describe the disagreement in the `divergence` field. Otherwise set divergence to null.\n" +
  "- `agreement` MUST be a string like 'N / M agree' reflecting how many models agreed on the core claim out of M panelists.\n" +
  "- `sources` lists real named references that appeared in multiple panelist answers (publication · year). " +
  "Use '#' for url when you do not have a verified URL. Return an empty array if no sources were cited.\n" +
  "- `answer` is the final verified response in clear prose, written directly to the user. Do NOT mention the panelists, the reconciliation process, or yourself. Write as if answering the user directly."

const consensusSchema = z.object({
  answer: z
    .string()
    .describe("The final verified answer, written directly to the user in clear prose."),
  agreement: z
    .string()
    .describe("Agreement ratio as a string, e.g. '3 / 3 agree' or '2 / 3 agree'."),
  divergence: z
    .string()
    .nullable()
    .describe(
      "Short description of material disagreement between models, or null if they agreed.",
    ),
  sources: z
    .array(
      z.object({
        label: z.string().describe("Short source label, e.g. 'Nature · 2025'."),
        url: z.string().describe("URL if available, otherwise '#'."),
      }),
    )
    .describe("Named references that appeared in multiple panelist answers. May be empty."),
})

export async function POST(req: Request) {
  try {
    const { messages } = (await req.json()) as { messages: ChatMessage[] }

    if (!Array.isArray(messages) || messages.length === 0) {
      return Response.json({ error: "No messages provided" }, { status: 400 })
    }

    // 1. Run all panel models in parallel on the same conversation.
    const panelResults = await Promise.allSettled(
      PANEL.map(async (m) => {
        const result = await generateText({
          model: m.id,
          system: PANELIST_SYSTEM,
          messages,
        })
        return { label: m.label, text: result.text }
      }),
    )

    const panelists = panelResults
      .map((r, i) => {
        if (r.status === "fulfilled") return r.value
        console.log(`[v0] panelist failed: ${PANEL[i].label}`, r.reason)
        return null
      })
      .filter((x): x is { label: string; text: string } => x !== null)

    if (panelists.length === 0) {
      return Response.json(
        { error: "All model panelists failed." },
        { status: 502 },
      )
    }

    // 2. Synthesize a single verified answer from all panelist outputs.
    const userQuestion =
      [...messages].reverse().find((m) => m.role === "user")?.content ?? ""

    const panelSummary = panelists
      .map(
        (p, i) => `--- Panelist ${i + 1}: ${p.label} ---\n${p.text.trim()}`,
      )
      .join("\n\n")

    const synthesis = await generateText({
      model: "openai/gpt-5-mini",
      system: SYNTHESIZER_SYSTEM,
      messages: [
        {
          role: "user",
          content:
            `User question:\n${userQuestion}\n\n` +
            `Answers from ${panelists.length} frontier models (out of ${PANEL.length} consulted):\n\n${panelSummary}\n\n` +
            `Reconcile these into a single verified response.`,
        },
      ],
      experimental_output: Output.object({ schema: consensusSchema }),
    })

    const consensus = synthesis.experimental_output

    return Response.json({
      content: consensus.answer,
      agreement: consensus.agreement,
      divergence: consensus.divergence ?? undefined,
      sources: consensus.sources,
      models: panelists.map((p) => p.label),
      totalModels: PANEL.length,
    })
  } catch (err) {
    console.log("[v0] /api/verify error:", err)
    return Response.json(
      { error: "Verification pipeline failed" },
      { status: 500 },
    )
  }
}
