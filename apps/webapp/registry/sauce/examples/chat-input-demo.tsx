"use client"

import { useState } from "react"

import { HudChatInput } from "@/registry/sauce/ui/hud-chat-input"

export default function ChatInputDemo() {
  const [message, setMessage] = useState("")

  return (
    <div className="flex flex-col gap-4">
      <HudChatInput
        placeholder="Type a message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onSubmit={(msg) => {
          console.log("Sent:", msg)
          setMessage("")
        }}
        corners
      />
      <HudChatInput
        placeholder="With glow effect..."
        onSubmit={(msg) => console.log("Sent:", msg)}
        glow
      />
    </div>
  )
}
