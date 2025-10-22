"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { HudChatInput } from "./hud-chat-input"
import { HudChatMessage } from "./hud-chat-message"

export interface Message {
  id: string
  role: "user" | "assistant" | "system"
  content: string
  timestamp?: string
  className?: string
}

export interface HudChatInterfaceProps
  extends React.HTMLAttributes<HTMLDivElement> {
  messages?: Message[]
  onSendMessage?: (message: string) => void
  loading?: boolean
  header?: React.ReactNode
  corners?: boolean
  glow?: boolean
  className?: string
}

const HudChatInterface = React.forwardRef<
  HTMLDivElement,
  HudChatInterfaceProps
>(
  (
    {
      className,
      messages = [],
      onSendMessage,
      loading = false,
      header,
      corners = true,
      glow = false,
      ...props
    },
    ref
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
        className={cn(
          "border-hud-border bg-hud-bg flex h-full flex-col border-2",
          corners && "hud-corners",
          className
        )}
        {...props}
      >
        {/* Header */}
        {header && (
          <div className="border-hud-border flex-shrink-0 border-b-2 px-4 py-3">
            {header}
          </div>
        )}

        {/* Messages Area */}
        <div className="hud-scanline flex-1 space-y-4 overflow-y-auto p-4">
          {messages.length === 0 ? (
            <div className="flex h-full items-center justify-center">
              <p className="text-hud-text-secondary font-mono text-sm">
                No messages yet. Start a conversation.
              </p>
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
                          "flex h-8 w-8 items-center justify-center border-2 font-mono text-xs",
                          message.role === "user"
                            ? "border-hud-accent text-hud-accent"
                            : "border-hud-border text-hud-text"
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
        <div className="border-hud-border flex-shrink-0 border-t-2 p-4">
          <HudChatInput
            onSubmit={onSendMessage}
            loading={loading}
            corners={corners}
            glow={glow}
          />
        </div>
      </div>
    )
  }
)
HudChatInterface.displayName = "HudChatInterface"

export { HudChatInterface }
