"use client"

import * as React from "react"
import { cn } from "@/lib/utils"
import { HudChatMessage } from "./hud-chat-message"
import { HudChatInput } from "./hud-chat-input"

export interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp?: string
  className?: string
}

export interface HudChatInterfaceProps extends React.HTMLAttributes<HTMLDivElement> {
  messages?: Message[]
  onSendMessage?: (message: string) => void
  loading?: boolean
  header?: React.ReactNode
  corners?: boolean
  glow?: boolean
  className?: string
}

const HudChatInterface = React.forwardRef<HTMLDivElement, HudChatInterfaceProps>(
  (
    { className, messages = [], onSendMessage, loading = false, header, corners = true, glow = false, ...props },
    ref,
  ) => {
    const messagesEndRef = React.useRef<HTMLDivElement>(null)

    const scrollToBottom = () => {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
    }

    React.useEffect(() => {
      scrollToBottom()
    }, [messages])

    return (
      <div
        ref={ref}
        className={cn("flex flex-col h-full border-2 border-hud-border bg-hud-bg", corners && "hud-corners", className)}
        {...props}
      >
        {/* Header */}
        {header && <div className="flex-shrink-0 px-4 py-3 border-b-2 border-hud-border">{header}</div>}

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 hud-scanline">
          {messages.length === 0 ? (
            <div className="flex items-center justify-center h-full">
              <p className="text-sm font-mono text-hud-text-secondary">No messages yet. Start a conversation.</p>
            </div>
          ) : (
            <>
              {messages.map((message) => (
                <HudChatMessage
                  key={message.id}
                  role={message.role}
                  content={message.content}
                  timestamp={message.timestamp}
                  avatar={
                    message.role !== "system" ? (
                      <div
                        className={cn(
                          "w-8 h-8 border-2 flex items-center justify-center text-xs font-mono",
                          message.role === "user"
                            ? "border-hud-accent text-hud-accent"
                            : "border-hud-border text-hud-text",
                        )}
                      >
                        {message.role === "user" ? "U" : "AI"}
                      </div>
                    ) : undefined
                  }
                  corners={corners}
                  glow={glow}
                />
              ))}
              <div ref={messagesEndRef} />
            </>
          )}
        </div>

        {/* Input Area */}
        <div className="flex-shrink-0 p-4 border-t-2 border-hud-border">
          <HudChatInput onSubmit={onSendMessage} loading={loading} corners={corners} glow={glow} />
        </div>
      </div>
    )
  },
)
HudChatInterface.displayName = "HudChatInterface"

export { HudChatInterface }
