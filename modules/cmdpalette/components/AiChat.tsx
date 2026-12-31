"use client"

import { useChat } from "@ai-sdk/react"
import type { UIMessage } from "ai"
import { type FormEvent, useEffect, useRef, useState } from "react"
import {
  TbArrowLeft,
  TbArrowUp,
  TbPlayerStopFilled,
  TbRefresh,
  TbSparkles,
} from "react-icons/tb"
import { MAX_MESSAGES, MAX_QUESTION_LENGTH } from "@/common/constant/assistant"
import MarkdownRenderer from "@/components/blocks/MarkdownRenderer"
import { cn } from "@/lib/utils"

interface AiChatProps {
  question: string
  onBack: () => void
}

const messageText = (message: UIMessage) =>
  message.parts.map((part) => (part.type === "text" ? part.text : "")).join("")

const iconButton =
  "inline-flex size-8 shrink-0 items-center justify-center rounded-lg transition-colors outline-none focus-visible:ring-2 focus-visible:ring-brand disabled:pointer-events-none disabled:opacity-40"

function Message({ message }: { message: UIMessage }) {
  const text = messageText(message)
  if (message.role === "user") {
    return (
      <p className="bg-muted text-foreground ml-auto max-w-[85%] rounded-2xl rounded-br-md px-3.5 py-2 text-sm break-words whitespace-pre-wrap">
        {text}
      </p>
    )
  }
  if (!text) return null
  return (
    <div className="text-foreground/90 text-body">
      <MarkdownRenderer>{text}</MarkdownRenderer>
    </div>
  )
}

function Thinking() {
  return (
    <p className="text-muted-foreground flex items-center gap-2 text-sm">
      <TbSparkles size={16} className="text-brand motion-safe:animate-pulse" />
      Thinking…
    </p>
  )
}

function ErrorNotice({ onRetry }: { onRetry: () => void }) {
  return (
    <div className="border-destructive/30 bg-destructive/5 flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 text-sm">
      <span>The assistant couldn&apos;t answer right now.</span>
      <button
        type="button"
        onClick={onRetry}
        className="hover:bg-muted inline-flex items-center gap-1.5 rounded-lg px-2 py-1 font-medium"
      >
        <TbRefresh size={16} />
        Retry
      </button>
    </div>
  )
}

export default function AiChat({ question, onBack }: AiChatProps) {
  const { messages, sendMessage, status, error, stop, regenerate } = useChat()
  const [draft, setDraft] = useState("")
  const sentInitial = useRef(false)
  const bottomRef = useRef<HTMLDivElement>(null)

  const isBusy = status === "submitted" || status === "streaming"
  const isFull = messages.length >= MAX_MESSAGES

  // The palette hands over the question that opened the chat. The ref keeps
  // React's dev double-mount from sending it twice.
  useEffect(() => {
    if (sentInitial.current) return
    sentInitial.current = true
    sendMessage({ text: question })
  }, [question, sendMessage])

  const lastMessage = messages.at(-1)
  const lastText = lastMessage ? messageText(lastMessage) : ""
  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll as the answer streams in
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "nearest" })
  }, [lastText, status])

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const text = draft.trim()
    if (!text || isBusy || isFull) return
    sendMessage({ text })
    setDraft("")
  }

  return (
    <div className="flex max-h-[70vh] flex-col">
      <div className="border-border/70 flex items-center gap-2 border-b px-3 py-2.5">
        <button
          type="button"
          onClick={onBack}
          aria-label="Back to search"
          className={cn(iconButton, "hover:bg-muted text-muted-foreground")}
        >
          <TbArrowLeft size={18} />
        </button>
        <span className="text-foreground flex items-center gap-1.5 text-sm font-medium">
          <TbSparkles size={16} className="text-brand" />
          Ask about Prem
        </span>
      </div>

      <div
        role="log"
        aria-live="polite"
        aria-busy={isBusy}
        className="flex-1 space-y-4 overflow-y-auto px-5 py-4"
      >
        {messages.map((message) => (
          <Message key={message.id} message={message} />
        ))}
        {status === "submitted" && <Thinking />}
        {error && <ErrorNotice onRetry={() => regenerate()} />}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={handleSubmit}
        className="border-border/70 flex items-center gap-2 border-t px-3 py-2.5"
      >
        <input
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
          maxLength={MAX_QUESTION_LENGTH}
          disabled={isFull}
          placeholder={
            isFull ? "Go back to ask something new" : "Ask a follow-up…"
          }
          aria-label="Follow-up question"
          className="text-foreground placeholder:text-muted-foreground h-9 min-w-0 flex-1 bg-transparent px-2 text-sm outline-none disabled:cursor-not-allowed"
        />
        {isBusy ? (
          <button
            type="button"
            onClick={() => stop()}
            aria-label="Stop answering"
            className={cn(
              iconButton,
              "bg-muted text-foreground hover:bg-accent"
            )}
          >
            <TbPlayerStopFilled size={14} />
          </button>
        ) : (
          <button
            type="submit"
            disabled={!draft.trim() || isFull}
            aria-label="Send"
            className={cn(
              iconButton,
              "bg-brand text-brand-foreground hover:bg-brand-hover"
            )}
          >
            <TbArrowUp size={16} />
          </button>
        )}
      </form>
    </div>
  )
}
