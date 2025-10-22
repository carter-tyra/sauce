import { HudAiModelSelector } from "@/registry/sauce/ui/hud-ai-model-selector"

export default function AiModelSelectorDemo() {
  const models = [
    {
      id: "gpt-4",
      name: "GPT-4",
      provider: "OpenAI",
      contextWindow: 8192,
      costPer1kTokens: 0.03,
    },
    {
      id: "claude-3",
      name: "Claude 3 Opus",
      provider: "Anthropic",
      contextWindow: 200000,
      costPer1kTokens: 0.015,
    },
    {
      id: "gemini-pro",
      name: "Gemini Pro",
      provider: "Google",
      contextWindow: 32768,
      costPer1kTokens: 0.00125,
    },
  ]

  return (
    <HudAiModelSelector
      models={models}
      groupByProvider
      showDetails
      corners
      glow
      className="font-sauce border-border"
    />
  )
}
