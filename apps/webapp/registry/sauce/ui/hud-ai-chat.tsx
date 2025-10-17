"use client"

import * as React from "react"
import { motion, AnimatePresence } from "motion/react"
import { cn } from "@/lib/utils"
import { Send, Loader2, User, Bot, AlertCircle } from "lucide-react"
import { HudButton } from "./hud-button"
import { HudInput } from "./hud-input"
import { HudBadge } from "./hud-badge"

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
        "relative flex flex-col border border-hud-border bg-hud-background",
        glow && "shadow-[0_0_15px_rgba(0,255,255,0.3)]",
        className,
      )}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-hud-accent" />
          <div className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-hud-accent" />
          <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-hud-accent" />
          <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-hud-accent" />
        </>
      )}

      {/* Messages Container */}
      <div className="flex-1 space-y-4 overflow-y-auto p-4" style={{ maxHeight }}>
        <AnimatePresence initial={false}>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className={cn("flex gap-3", message.role === "user" ? "justify-end" : "justify-start")}
            >
              {message.role === "assistant" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-hud-border bg-hud-background">
                  <Bot className="h-4 w-4 text-hud-accent" />
                </div>
              )}

              <div className={cn("max-w-[80%] space-y-1", message.role === "user" && "text-right")}>
                <div
                  className={cn(
                    "inline-block rounded border px-4 py-2 font-mono text-sm",
                    message.role === "user"
                      ? "border-hud-accent bg-hud-accent/10 text-hud-text"
                      : "border-hud-border bg-hud-background text-hud-text",
                    message.status === "error" && "border-red-500 bg-red-500/10",
                  )}
                >
                  {message.content}
                </div>

                <div className="flex items-center gap-2 px-1 text-xs text-hud-text-secondary">
                  {showTimestamps && <span>{message.timestamp.toLocaleTimeString()}</span>}
                  {showTokens && message.tokens && (
                    <HudBadge variant="outline">
                      {message.tokens} tokens
                    </HudBadge>
                  )}
                  {message.status === "error" && (
                    <span className="flex items-center gap-1 text-red-500">
                      <AlertCircle className="h-3 w-3" />
                      Error
                    </span>
                  )}
                </div>
              </div>

              {message.role === "user" && (
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-hud-border bg-hud-background">
                  <User className="h-4 w-4 text-hud-text" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-hud-border bg-hud-background">
              <Bot className="h-4 w-4 text-hud-accent" />
            </div>
            <div className="flex items-center gap-2 rounded border border-hud-border bg-hud-background px-4 py-2">
              <Loader2 className="h-4 w-4 animate-spin text-hud-accent" />
              <span className="font-mono text-sm text-hud-text-secondary">Thinking...</span>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="flex gap-2 border-t border-hud-border p-4">
        <HudInput
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={placeholder}
          disabled={isLoading}
          className="flex-1"
        />
        <HudButton type="submit" disabled={!input.trim() || isLoading} corners="all">
          {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
        </HudButton>
      </form>
    </div>
  )
}
