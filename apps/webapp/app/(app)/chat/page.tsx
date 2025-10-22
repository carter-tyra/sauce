"use client"

import { useState } from "react"
import { HudChatMessage } from "@/registry/sauce/ui/hud-chat-message"
import { HudChatInput } from "@/registry/sauce/ui/hud-chat-input"
import { HudChatInterface, type Message } from "@/registry/sauce/ui/hud-chat-interface"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { OpenInV0Button } from "@/components/open-in-v0"

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "system",
      content: "Secure communication channel established",
      timestamp: "14:23:01",
    },
    {
      id: "2",
      role: "assistant",
      content: "HUD AI Assistant online. How can I assist with your mission today?",
      timestamp: "14:23:05",
    },
  ])
  const [loading, setLoading] = useState(false)

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
    }

    setMessages((prev) => [...prev, userMessage])
    setLoading(true)

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Message received. Processing your request...",
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
      }
      setMessages((prev) => [...prev, aiMessage])
      setLoading(false)
    }, 1000)
  }

  const handleClearChat = () => {
    setMessages([
      {
        id: "1",
        role: "system",
        content: "Chat history cleared",
        timestamp: new Date().toLocaleTimeString("en-US", { hour12: false }),
      },
    ])
  }

  return (
    <div className="min-h-screen p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <h1 className="text-4xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">AI Chat Interface</h1>
        <p className="text-xs text-foreground-secondary font-mono uppercase tracking-[-0.03em] mt-1 mb-6">
          HUD-inspired chat components for AI interactions
        </p>

        <div className="space-y-8">
          {/* Individual Components */}
          <h1 className="text-2xl font-mono tracking-[-0.03em] text-foreground-secondary dark:text-foreground">Default Chat</h1>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <HudContainer variant="default" label="Chat Messages">
              <div className="space-y-4">
                <HudChatMessage
                  role="user"
                  content="What is the current mission status?"
                  timestamp="14:25:30"
                  avatar={
                    <div className="w-8 h-8 border border-border text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] flex items-center justify-center">
                      U
                    </div>
                  }
                  corners
                  glow
                  className="text-[11px] text-foreground-secondary font-mono tracking-[-0.03em]"
                /> 

                <HudChatMessage
                  role="assistant"
                  content="Mission Alpha is currently in progress. All agents are operational and on schedule."
                  timestamp="14:25:35"
                  avatar={
                    <div className="w-8 h-8 border border-border text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] flex items-center justify-center">
                      AI
                    </div>
                  }
                  corners
                  className="text-xs"
                />

                <HudChatMessage role="system" content="New intelligence data received" timestamp="14:25:40" />

                <HudChatMessage
                  role="user"
                  content="Provide detailed analysis of the new intelligence data."
                  timestamp="14:25:45"
                  avatar={
                    <div className="w-8 h-8 border-1 border-hud-border text-hud-accent flex items-center justify-center text-xs font-mono">
                      U
                    </div>
                  }
                  corners
                  glow
                />
              </div>
            </HudContainer>


            <div className="flex flex-col gap-4">
              <h1 className="text-2xl font-brut text-hud-text uppercase tracking-wider">Chat Input</h1>

              <HudContainer variant="panel" label="Chat Input">
                <div className="space-y-6">
                  <div>
                    <p className="text-xs font-mono text-hud-text-secondary mb-3 uppercase">Default Input</p>
                    <HudChatInput onSubmit={(msg) => console.log("Sent:", msg)} corners glow className="text-xs" />
                  </div>

                  <div>
                    <p className="text-xs font-mono text-hud-text-secondary mb-3 uppercase">Loading State</p>
                    <HudChatInput onSubmit={(msg) => console.log("Sent:", msg)} loading corners className="text-xs" />
                  </div>

                  <div>
                    <p className="text-xs font-mono text-hud-text-secondary mb-3 uppercase">With Placeholder</p>
                    <HudChatInput
                      onSubmit={(msg) => console.log("Sent:", msg)}
                      placeholder="Enter secure message..."
                      corners
                      glow
                      className="text-xs"
                    />
                  </div>
                </div>
              </HudContainer>
            </div>
          </div>

          {/* Full Chat Interface */}
          <div className="flex flex-col flex-1 gap-8">
            <h1 className="text-2xl font-brut text-hud-text uppercase tracking-wider">Full Chat Interface</h1>

            <div className="flex flex-col gap-4 border rounded-lg p-4 min-h-[450px] relative">
              <div className="flex items-center justify-between">
                <h2 className="text-sm text-muted-foreground sm:pl-3 font-mono uppercase">
                  A simple HUD AI chat interface component
                </h2>
                <OpenInV0Button name="hud-chat-interface-single" className="w-fit bg-black/95 border border-border" />
              </div>
              <div className="flex items-center justify-center min-h-[400px] relative">

                <HudContainer variant="tabbed" label="Complete Chat Interface">
                  <div className="h-[600px]">
                    <HudChatInterface
                      messages={messages}
                      onSendMessage={handleSendMessage}
                      loading={loading}
                      header={
                        <div className="flex items-center justify-between">
                          <div>
                            <h3 className="text-xs text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase">HUD AI Assistant</h3>
                            <p className="text-xs text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">Status: Online</p>
                          </div>
                          <HudButton variant="outline" size="sm" onClick={handleClearChat} className="text-xs bg-black/95 border border-border">
                            Clear
                          </HudButton>
                        </div>
                      }
                      corners
                      glow
                    />
                  </div>
                </HudContainer>
              </div>
            </div>
          </div>


          {/* Multiple Chat Windows */}
          <div className="flex flex-col flex-1 gap-8">
            <div className="flex flex-col gap-4 border rounded-lg p-4 min-h-[450px] relative">
              <div className="flex items-center justify-between">
                <h2 className="text-sm text-muted-foreground sm:pl-3">
                  A simple HUD AI chat interface component with multiple chat windows
                </h2>
                <OpenInV0Button name="hud-chat-interface-multiple" className="w-fit" />
              </div>
              <div className="flex items-center justify-center min-h-[400px] relative">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <HudContainer variant="angular" label="Mission Command Chat">
                    <div className="h-[400px]">
                      <HudChatInterface
                        messages={[
                          {
                            id: "1",
                            role: "system",
                            content: "Mission Command channel active",
                            timestamp: "15:00:00",
                            className: "text-xs",
                          },
                          {
                            id: "2",
                            role: "assistant",
                            content: "Standing by for mission directives.",
                            timestamp: "15:00:05",
                            className: "text-xs",
                          },
                        ]}
                        onSendMessage={(msg) => console.log("Command:", msg)}
                        header={<h3 className="text-xs font-mono text-hud-accent uppercase">Mission Command</h3>}
                        corners
                        glow
                      />
                    </div>
                  </HudContainer>

                  <HudContainer variant="striped" label="Intelligence Analysis">
                    <div className="h-[400px]">
                      <HudChatInterface
                        messages={[
                          {
                            id: "1",
                            role: "system",
                            content: "Intelligence analysis system ready",
                            timestamp: "15:00:00",
                            className: "text-xs",
                          },
                          {
                            id: "2",
                            role: "assistant",
                            content: "Ready to analyze intelligence data and provide insights.",
                            timestamp: "15:00:05",
                            className: "text-xs",
                          },
                        ]}
                        onSendMessage={(msg) => console.log("Intel:", msg)}
                        header={<h3 className="text-xs font-mono text-hud-text uppercase">Intel Analysis</h3>}
                        corners
                        className="text-xs"
                      />
                    </div>
                  </HudContainer>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
