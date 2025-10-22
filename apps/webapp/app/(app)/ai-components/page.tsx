"use client"

import * as React from "react"
import { motion } from "motion/react"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudAiChat, type Message } from "@/registry/sauce/ui/hud-ai-chat"
import { HudAiStatus, type AiStatus } from "@/registry/sauce/ui/hud-ai-status"
import { HudAiThinking } from "@/registry/sauce/ui/hud-ai-thinking"
import { HudAiMetrics, type AiMetric } from "@/registry/sauce/ui/hud-ai-metrics"
import { HudAiTokenUsage } from "@/registry/sauce/ui/hud-ai-token-usage"
import { HudAiStreamingText } from "@/registry/sauce/ui/hud-ai-streaming-text"
import { HudAiModelSelector, type AiModel } from "@/registry/sauce/ui/hud-ai-model-selector"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { Activity, Brain, Zap, DollarSign, Clock } from "lucide-react"
import { SauceText } from "@/components/sauce/text"

export default function AiComponentsPage() {
  // Chat state
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI assistant. How can I help you today?",
      timestamp: new Date(),
      status: "sent",
    },
  ])
  const [isLoading, setIsLoading] = React.useState(false)

  // AI status state
  const [aiStatus, setAiStatus] = React.useState<AiStatus>("online")

  // Token usage state
  const [tokenUsage, setTokenUsage] = React.useState({ used: 15420, limit: 100000 })

  // Model selector state
  const [selectedModel, setSelectedModel] = React.useState("gpt-4")

  // Streaming text state
  const [streamingText, setStreamingText] = React.useState(
    "Artificial intelligence is transforming how we interact with technology, enabling more natural and intuitive experiences.",
  )
  const [showStreaming, setShowStreaming] = React.useState(false)

  // AI models data
  const aiModels: AiModel[] = [
    { id: "gpt-4", name: "GPT-4", provider: "OpenAI", contextWindow: 128, costPer1kTokens: 0.03 },
    { id: "gpt-4-turbo", name: "GPT-4 Turbo", provider: "OpenAI", contextWindow: 128, costPer1kTokens: 0.01 },
    { id: "gpt-3.5-turbo", name: "GPT-3.5 Turbo", provider: "OpenAI", contextWindow: 16, costPer1kTokens: 0.002 },
    { id: "claude-3-opus", name: "Claude 3 Opus", provider: "Anthropic", contextWindow: 200, costPer1kTokens: 0.015 },
    {
      id: "claude-3-sonnet",
      name: "Claude 3 Sonnet",
      provider: "Anthropic",
      contextWindow: 200,
      costPer1kTokens: 0.003,
    },
    { id: "gemini-pro", name: "Gemini Pro", provider: "Google", contextWindow: 32, costPer1kTokens: 0.0005 },
    { id: "llama-3-70b", name: "Llama 3 70B", provider: "Meta", contextWindow: 8, costPer1kTokens: 0.0008 },
  ]

  // AI metrics data
  const aiMetrics: AiMetric[] = [
    { label: "Total Requests", value: "12,847", change: 12.5, icon: Activity, trend: "up" },
    { label: "Avg Latency", value: "342ms", change: -8.3, icon: Clock, trend: "down" },
    { label: "Total Cost", value: "$127.45", change: 15.2, icon: DollarSign, trend: "up" },
    { label: "Tokens Used", value: "1.2M", change: 22.1, icon: Zap, trend: "up" },
  ]

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      timestamp: new Date(),
      status: "sent",
    }

    setMessages((prev) => [...prev, userMessage])
    setIsLoading(true)
    setAiStatus("processing")

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content:
          "I understand your question. Let me help you with that. This is a simulated response from the AI assistant.",
        timestamp: new Date(),
        status: "sent",
        tokens: 42,
      }
      setMessages((prev) => [...prev, aiMessage])
      setIsLoading(false)
      setAiStatus("online")
      setTokenUsage((prev) => ({ ...prev, used: prev.used + 42 }))
    }, 2000)
  }

  const cycleStatus = () => {
    const statuses: AiStatus[] = ["idle", "processing", "online", "error", "offline"]
    const currentIndex = statuses.indexOf(aiStatus)
    const nextIndex = (currentIndex + 1) % statuses.length
    setAiStatus(statuses[nextIndex])
  }

  const restartStreaming = () => {
    setShowStreaming(false)
    setTimeout(() => setShowStreaming(true), 100)
  }

  return (
    <div className="min-h-screen p-8 pt-[100px]">
      <HudContainer
        title="AI Agent Components"
        label="Comprehensive AI & HUD Components for Modern Applications"
        cornerSize="sm"
        className="mx-auto max-w-7xl"
      >
        <div className="space-y-12 p-8">
          {/* Header */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4 text-center">
            <div className="flex items-center justify-center gap-3">
              <Brain className="h-8 w-8 text-primary" />
              <h1 className="font-mono tracking-[-0.03em] text-4xl">AI Component Showcase</h1>
            </div>
            <SauceText className="font-mono tracking-[-0.03em] text-[11px] uppercase text-foreground-secondary">
              Real-time AI interactions, status monitoring, and intelligent controls
            </SauceText>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <HudBadge variant="outline" className="bg-accent text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">7 Components</HudBadge>
              <HudBadge variant="outline" className="bg-accent text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Real-time Updates</HudBadge>
              <HudBadge variant="outline" className="bg-accent text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">TypeScript</HudBadge>
              <HudBadge variant="outline" className="bg-accent text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">Accessible</HudBadge>
            </div>
          </motion.div>

          {/* AI Status Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-mono tracking-[-0.03em] text-xl">AI Status Indicators</h2>
              <HudButton onClick={cycleStatus} size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase">
                Cycle Status
              </HudButton>
            </div>
            <div className="flex flex-wrap gap-4">
              <HudAiStatus status={aiStatus} showIcon showPulse corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" />
              <HudAiStatus status="idle" size="sm" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" />
              <HudAiStatus status="processing" size="md" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" />
              <HudAiStatus status="online" size="lg" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" />
              <HudAiStatus status="error" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" />
              <HudAiStatus status="offline" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] uppercase" />
            </div>
          </motion.section>

          {/* AI Thinking Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="space-y-4 bg-background/95 p-8 rounded-lg border border-border shadow-sm"
          >
            <h2 className="font-mono tracking-[-0.03em] text-xl">AI Thinking Indicators</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <HudAiThinking variant="dots" message="Processing request..." icon="brain" corners glow className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
              <HudAiThinking variant="bars" message="Analyzing data..." icon="cpu" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
              <HudAiThinking variant="pulse" message="Generating response..." icon="sparkles" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
              <HudAiThinking variant="scan" message="Scanning context..." icon="none" corners className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs uppercase" />
            </div>
          </motion.section>

          {/* AI Metrics Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-4"
          >
            <h2 className="font-mono tracking-[-0.03em] text-xl">AI Performance Metrics</h2>
            <HudAiMetrics metrics={aiMetrics} columns={4} animated corners />
          </motion.section>

          {/* Token Usage Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="space-y-4"
          >
            <h2 className="font-mono tracking-[-0.03em] text-xl">Token Usage Tracking</h2>
            <div className="grid gap-4 md:grid-cols-3">
              <HudAiTokenUsage
                used={tokenUsage.used}
                limit={tokenUsage.limit}
                variant="bar"
                corners
                glow
                className="md:col-span-2"
              />
              <HudAiTokenUsage used={tokenUsage.used} limit={tokenUsage.limit} variant="circular" />
            </div>
            <div className="flex gap-4">
              <HudAiTokenUsage used={45000} limit={100000} variant="compact" />
              <HudAiTokenUsage used={85000} limit={100000} variant="compact" />
              <HudAiTokenUsage used={99500} limit={100000} variant="compact" />
            </div>
          </motion.section>

          {/* Model Selector Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="space-y-4"
          >
            <h2 className="font-mono tracking-[-0.03em] text-xl">AI Model Selection</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <label className="font-mono tracking-[-0.03em] text-[11px] uppercase text-foreground-secondary">
                  With Provider Grouping
                </label>
                <HudAiModelSelector
                  models={aiModels}
                  value={selectedModel}
                  onValueChange={setSelectedModel}
                  groupByProvider
                  showDetails
                  corners
                  glow
                />
              </div>
              <div className="space-y-2">
                <label className="font-mono tracking-[-0.03em] text-[11px] uppercase text-foreground-secondary">
                  Simple List
                </label>
                <HudAiModelSelector
                  models={aiModels}
                  value={selectedModel}
                  onValueChange={setSelectedModel}
                  groupByProvider={false}
                  corners
                />
              </div>
            </div>
          </motion.section>

          {/* Streaming Text Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-mono tracking-[-0.03em] text-xl">AI Streaming Text</h2>
              <HudButton onClick={restartStreaming} size="sm">
                Restart Animation
              </HudButton>
            </div>
            <div className="rounded border border-border bg-background p-6">
              {showStreaming && (
                <HudAiStreamingText text={streamingText} speed={30} showCursor className="text-lg leading-relaxed" />
              )}
            </div>
          </motion.section>

          {/* AI Chat Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="space-y-4"
          >
            <h2 className="font-mono tracking-[-0.03em] text-xl">AI Chat Interface</h2>
            <HudAiChat
              messages={messages}
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              placeholder="Ask me anything..."
              maxHeight="500px"
              showTimestamps
              showTokens
              corners
              glow
            />
          </motion.section>

          {/* Documentation Section */}
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="space-y-4"
          >
            <h2 className="font-mono tracking-[-0.03em] text-xl">Component Features</h2>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              <div className="space-y-2 rounded border border-border bg-background p-4">
                <h3 className="font-mono tracking-[-0.03em] text-sm">Real-time Updates</h3>
                <SauceText className="font-mono text-xs text-foreground-secondary">
                  All components support real-time data updates with smooth animations and transitions.
                </SauceText>
              </div>
              <div className="space-y-2 rounded border border-border bg-background p-4">
                <h3 className="font-mono tracking-[-0.03em] text-sm">Customizable</h3>
                <SauceText className="font-mono text-xs text-foreground-secondary">
                  Extensive customization options including size, color, corners, and glow effects.
                </SauceText>
              </div>
              <div className="space-y-2 rounded border border-border bg-background p-4">
                <h3 className="font-mono tracking-[-0.03em] text-sm">Accessible</h3>
                <SauceText className="font-mono text-xs text-foreground-secondary">
                  Built with accessibility in mind, including ARIA labels and keyboard navigation.
                </SauceText>
              </div>
              <div className="space-y-2 rounded border border-border bg-background p-4">
                <h3 className="font-mono tracking-[-0.03em] text-sm">TypeScript</h3>
                <SauceText className="font-mono text-xs text-foreground-secondary">
                  Full TypeScript support with comprehensive type definitions for all props.
                </SauceText>
              </div>
              <div className="space-y-2 rounded border border-border bg-background p-4">
                <h3 className="font-mono tracking-[-0.03em] text-sm">Modular</h3>
                <SauceText className="font-mono text-xs text-foreground-secondary">
                  Composable components that can be easily integrated into any project structure.
                </SauceText>
              </div>
              <div className="space-y-2 rounded border border-border bg-background p-4">
                <h3 className="font-mono tracking-[-0.03em] text-sm">Performance</h3>
                <SauceText className="font-mono text-xs text-foreground-secondary">
                  Optimized for performance with efficient rendering and minimal re-renders.
                </SauceText>
              </div>
            </div>
          </motion.section>
        </div>
      </HudContainer>
    </div>
  )
}
