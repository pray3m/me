import type { ModelMessage } from "ai"
import { createUIMessageStreamResponse } from "ai"
import { checkBotId } from "botid/server"
import { z } from "zod"
import {
  MAX_ANSWER_LENGTH,
  MAX_MESSAGES,
  MAX_QUESTION_LENGTH,
} from "@/common/constant/assistant"
import { logger } from "@/lib/logger"
import { streamAssistantReply } from "@/services/assistant"

// Total budget for one answer; the model call itself times out at 25s.
export const maxDuration = 30

/**
 * `useChat` posts the whole UI conversation. Only the text of each message is
 * kept: any other part type (files, tool calls, reasoning) is dropped, so a
 * hand-crafted request can't smuggle anything else to the model.
 */
const messageSchema = z
  .object({
    role: z.enum(["user", "assistant"]),
    parts: z.array(z.looseObject({ type: z.string() })),
  })
  .transform(({ role, parts }) => ({
    role,
    content: parts
      .map((part) => (part.type === "text" ? part.text : undefined))
      .filter((text): text is string => typeof text === "string")
      .join("")
      .trim(),
  }))
  .refine(({ content }) => content.length > 0, "Message is empty.")
  .refine(
    ({ role, content }) =>
      content.length <=
      (role === "user" ? MAX_QUESTION_LENGTH : MAX_ANSWER_LENGTH),
    "Message is too long."
  )

const requestSchema = z.object({
  messages: z
    .array(messageSchema)
    .min(1)
    .transform((messages) => messages.slice(-MAX_MESSAGES))
    .refine(
      (messages) => messages.at(-1)?.role === "user",
      "The last message must be a question."
    ),
})

const jsonError = (status: number, error: string) =>
  Response.json({ error }, { status })

const readJson = async (req: Request): Promise<unknown> => {
  try {
    return await req.json()
  } catch {
    return undefined
  }
}

export async function POST(req: Request) {
  // BotID only works on Vercel, where `VERCEL` is set (previews included).
  // Elsewhere (`next start` locally, CI) it would throw, so treat it as dev.
  const verification = await checkBotId({
    developmentOptions: { isDevelopment: !process.env.VERCEL },
  })
  if (verification.isBot) return jsonError(403, "Access denied.")

  const body = await readJson(req)
  if (body === undefined) return jsonError(400, "Expected a JSON body.")

  const parsed = requestSchema.safeParse(body)
  if (!parsed.success) {
    return jsonError(400, parsed.error.issues[0]?.message ?? "Invalid request.")
  }

  const result = streamAssistantReply({
    messages: parsed.data.messages satisfies ModelMessage[],
    abortSignal: req.signal,
  })

  return createUIMessageStreamResponse({
    stream: result.toUIMessageStream({
      sendReasoning: false,
      onError: (error) => {
        logger.error("assistant stream failed", {
          error: error instanceof Error ? error.message : String(error),
        })
        // Generic on purpose: provider errors can carry internal detail.
        return "The assistant couldn't answer right now. Please try again."
      },
    }),
  })
}
