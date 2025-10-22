"use client"

import { cn } from "@/lib/utils"

import {
  HudSelect,
  HudSelectContent,
  HudSelectGroup,
  HudSelectItem,
  HudSelectLabel,
  HudSelectTrigger,
  HudSelectValue,
} from "./hud-select"

export interface AiModel {
  id: string
  name: string
  provider: string
  contextWindow: number
  costPer1kTokens: number
}

export interface HudAiModelSelectorProps {
  models: AiModel[]
  value?: string
  onValueChange?: (value: string) => void
  groupByProvider?: boolean
  showDetails?: boolean
  corners?: boolean
  glow?: boolean
  className?: string
}

export function HudAiModelSelector({
  models,
  value,
  onValueChange,
  groupByProvider = true,
  showDetails = true,
  className,
}: HudAiModelSelectorProps) {
  const selectedModel = models.find((m) => m.id === value)

  if (groupByProvider) {
    const groupedModels = models.reduce(
      (acc, model) => {
        if (!acc[model.provider]) {
          acc[model.provider] = []
        }
        acc[model.provider].push(model)
        return acc
      },
      {} as Record<string, AiModel[]>
    )

    return (
      <HudSelect value={value} onValueChange={onValueChange}>
        <HudSelectTrigger className={cn("font-sauce border-border", className)}>
          <HudSelectValue
            className="font-sauce border-border"
            placeholder="Select AI Model"
          >
            {selectedModel && (
              <div className="flex items-center justify-between gap-2">
                <span>{selectedModel.name}</span>
                {showDetails && (
                  <span className="text-hud-text-secondary text-xs">
                    {selectedModel.contextWindow.toLocaleString()}k context
                  </span>
                )}
              </div>
            )}
          </HudSelectValue>
        </HudSelectTrigger>
        <HudSelectContent>
          {Object.entries(groupedModels).map(([provider, providerModels]) => (
            <HudSelectGroup key={provider}>
              <HudSelectLabel className="font-sauce border-border text-primary/90">
                {provider}
              </HudSelectLabel>
              {providerModels.map((model) => (
                <HudSelectItem
                  key={model.id}
                  value={model.id}
                  className="font-sauce border-border"
                >
                  <div className="flex w-full items-center justify-between gap-4">
                    <span>{model.name}</span>
                    {showDetails && (
                      <span className="text-hud-text-secondary text-xs">
                        ${model.costPer1kTokens}/1k
                      </span>
                    )}
                  </div>
                </HudSelectItem>
              ))}
            </HudSelectGroup>
          ))}
        </HudSelectContent>
      </HudSelect>
    )
  }

  return (
    <HudSelect value={value} onValueChange={onValueChange}>
      <HudSelectTrigger className={className}>
        <HudSelectValue placeholder="Select AI Model">
          {selectedModel?.name}
        </HudSelectValue>
      </HudSelectTrigger>
      <HudSelectContent>
        {models.map((model) => (
          <HudSelectItem key={model.id} value={model.id}>
            {model.name}
          </HudSelectItem>
        ))}
      </HudSelectContent>
    </HudSelect>
  )
}
