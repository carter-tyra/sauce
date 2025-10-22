"use client"

import { useState } from "react"

import { HudChatInterface } from "@/registry/sauce/ui/hud-chat-interface"

export default function ChatInterfaceDemo() {
  const [messages, setMessages] = useState([
    {
      id: "1",
      role: "assistant" as const,
      content: "Hello! How can I help you today?",
      timestamp: "10:30 AM",
    },
    {
      id: "2",
      role: "user" as const,
      content: "I need help with my account.",
      timestamp: "10:31 AM",
    },
    {
      id: "3",
      role: "assistant" as const,
      content:
        "I'd be happy to help with your account. What specifically do you need assistance with?",
      timestamp: "10:32 AM",
    },
  ])

  const handleSend = (message: string) => {
    setMessages([
      ...messages,
      {
        id: String(messages.length + 1),
        role: "user",
        content: message,
        timestamp: new Date().toLocaleTimeString(),
      },
    ])
  }

  return (
    <HudChatInterface
      messages={messages}
      onSendMessage={handleSend}
      header={<div className="p-4 font-mono font-bold">Support Chat</div>}
      corners
      glow
    />
  )
}
