"use client"

import * as React from "react"
import { AlertCircle, Bot, Loader2, Send, User } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

import { HudBadge } from "./hud-badge"
import { HudButton } from "./hud-button"
import { HudInput } from "./hud-input"

export interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp: Date
  status?: "sending" | "sent" | "error"
  tokens?: number
}

export interface HudAiChatProps {
  messages: Message[]
  onSendMessage?: (message: string) => void
  isLoading?: boolean
  placeholder?: string
  maxHeight?: string
  showTimestamps?: boolean
  showTokens?: boolean
  corners?: boolean
  glow?: boolean
  className?: string
}

export function HudAiChat({
  messages,
  onSendMessage,
  isLoading = false,
  placeholder = "Type your message...",
  maxHeight = "600px",
  showTimestamps = false,
  showTokens = false,
  corners = true,
  glow = false,
  className,
}: HudAiChatProps) {
  const [input, setInput] = React.useState("")
  const messagesEndRef = React.useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  React.useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading && onSendMessage) {
      onSendMessage(input)
      setInput("")
    }
  }

  return (
    <div
      className={cn(
        "border-hud-border bg-hud-background relative flex flex-col border",
        glow && "shadow-[0_0_15px_rgba(0,255,255,0.3)]",
        className
      )}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="border-secondary-foreground absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2" />
          <div className="border-secondary-foreground absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2" />
          <div className="border-secondary-foreground absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2" />
          <div className="border-secondary-foreground absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2" />
        </>
      )}

      {/* Messages Container */}
      <div
        className="flex-1 space-y-4 overflow-y-auto p-4"
        style={{ maxHeight }}
      >
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "flex gap-3",
                message.role === "user" ? "justify-end" : "justify-start"
              )}
            >
              {message.role === "assistant" && (
                <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded border">
                  <Bot className="text-hud-accent size-3" />
                </div>
              )}

              <div
                className={cn(
                  "max-w-[80%] space-y-1",
                  message.role === "user" && "text-right"
                )}
              >
                <div
                  className={cn(
                    "inline-block rounded border px-4 py-2 font-mono text-xs",
                    message.role === "user"
                      ? "border-border bg-background text-foreground font-sauce"
                      : "border-hud-border bg-hud-background text-hud-text",
                    message.status === "error" && "border-red-500 bg-red-500/10"
                  )}
                >
                  {message.content}
                </div>

                <div className="text-foreground-secondary flex items-center gap-2 px-1 text-xs">
                  {showTimestamps && (
                    <span className="font-xxs">
                      {message.timestamp.toLocaleTimeString()}
                    </span>
                  )}
                  {showTokens && message.tokens && (
                    <HudBadge variant="outline">
                      {message.tokens} tokens
                    </HudBadge>
                  )}
                  {message.status === "error" && (
                    <span className="flex items-center gap-1 text-red-500">
                      <AlertCircle className="size-3" />
                      Error
                    </span>
                  )}
                </div>
              </div>

              {message.role === "user" && (
                <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded border">
                  <User className="text-foreground size-3" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="border-border bg-background flex size-8 shrink-0 items-center justify-center rounded border">
              <Bot className="text-foreground size-3" />
            </div>
            <div className="border-border bg-background flex items-center gap-2 rounded border px-4 py-2">
              <Loader2 className="text-foreground size-3 animate-spin" />
              <span className="text-foreground-secondary font-mono text-sm">
                Thinking...
              </span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form
        onSubmit={handleSubmit}
        className="border-hud-border flex gap-2 border-t p-4"
      >
        <HudInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          disabled={isLoading}
          className="flex-1"
        />
        <HudButton
          type="submit"
          disabled={!input.trim() || isLoading}
          corners="all"
          variant="hologram"
          className="font-sauce"
        >
          {isLoading ? (
            <Loader2 className="size-3 animate-spin" />
          ) : (
            <Send className="size-3" />
          )}
        </HudButton>
      </form>
    </div>
  )
}
