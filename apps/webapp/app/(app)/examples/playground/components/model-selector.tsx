"use client"

import * as React from "react"
import { PopoverProps } from "@radix-ui/react-popover"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { useMutationObserver } from "@/hooks/use-mutation-observer"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCommand, HudCommandEmpty, HudCommandGroup, HudCommandInput, HudCommandItem, HudCommandList } from "@/registry/sauce/ui/hud-command"
import {
  HudHoverCard,
  HudHoverCardContent,
  HudHoverCardTrigger,
} from "@/registry/sauce/ui/hud-hover-card"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

import { Model, ModelType } from "../data/models"

interface ModelSelectorProps extends PopoverProps {
  types: readonly ModelType[]
  models: Model[]
}

export function ModelSelector({ models, types, ...props }: ModelSelectorProps) {
  const [open, setOpen] = React.useState(false)
  const [selectedModel, setSelectedModel] = React.useState<Model>(models[0])
  const [peekedModel, setPeekedModel] = React.useState<Model>(models[0])

  return (
    <div className="grid gap-3">
      <HudHoverCard openDelay={200}>
        <HudHoverCardTrigger asChild>
          <HudLabel htmlFor="model">Model</HudLabel>
        </HudHoverCardTrigger>
        <HudHoverCardContent
          align="start"
          className="w-[260px] text-xs text-foreground-secondary font-mono tracking-[-0.03em]"
          side="left"
        >
          The model which will generate the completion. Some models are suitable
          for natural language tasks, others specialize in code. Learn more.
        </HudHoverCardContent>
      </HudHoverCard>
      <HudPopover open={open} onOpenChange={setOpen} {...props}>
        <HudPopoverTrigger asChild>
          <HudButton
            variant="outline"
            role="combobox"
            aria-expanded={open}
            aria-label="Select a model"
            className="w-full justify-between text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
          >
            {selectedModel ? selectedModel.name : "Select a model..."}
            <ChevronsUpDown className="text-foreground-secondary" />
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent align="end" className="w-[250px] p-0">
          <HudHoverCard>
            <HudHoverCardContent
              side="left"
              align="start"
              forceMount
              className="min-h-[280px]"
            >
              <div className="grid gap-2">
                <h4 className="leading-none font-medium text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-sm">{peekedModel.name}</h4>
                <div className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-xs">
                  {peekedModel.description}
                </div>
                {peekedModel.strengths ? (
                  <div className="mt-4 grid gap-2">
                    <h5 className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-sm leading-none font-medium">
                      Strengths
                    </h5>
                    <ul className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-xs">
                      {peekedModel.strengths}
                    </ul>
                  </div>
                ) : null}
              </div>
            </HudHoverCardContent>
            <HudCommand loop>
              <HudCommandList className="h-(--cmdk-list-height) max-h-[400px]">
                <HudCommandInput placeholder="Search Models..." className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-xs" />
                <HudCommandEmpty className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-xs">No Models found.</HudCommandEmpty>
                <HudHoverCardTrigger />
                {types.map((type) => (
                  <HudCommandGroup key={type} heading={type}>
                    {models
                      .filter((model) => model.type === type)
                      .map((model) => (
                        <ModelItem
                          key={model.id}
                          model={model}
                          isSelected={selectedModel?.id === model.id}
                          onPeek={(model) => setPeekedModel(model)}
                          onSelect={() => {
                            setSelectedModel(model)
                            setOpen(false)
                          }}
                        />
                      ))}
                  </HudCommandGroup>
                ))}
              </HudCommandList>
            </HudCommand>
          </HudHoverCard>
        </HudPopoverContent>
      </HudPopover>
    </div>
  )
}

interface ModelItemProps {
  model: Model
  isSelected: boolean
  onSelect: () => void
  onPeek: (model: Model) => void
}

function ModelItem({ model, isSelected, onSelect, onPeek }: ModelItemProps) {
  const ref = React.useRef<HTMLDivElement>(null)

  useMutationObserver(ref, (mutations) => {
    mutations.forEach((mutation) => {
      if (
        mutation.type === "attributes" &&
        mutation.attributeName === "aria-selected" &&
        ref.current?.getAttribute("aria-selected") === "true"
      ) {
        onPeek(model)
      }
    })
  })

  return (
    <HudCommandItem
      key={model.id}
      onSelect={onSelect}
      ref={ref}
      className="data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground text-foreground-secondary font-mono tracking-[-0.03em] uppercase text-xs"
    >
      {model.name}
      <Check
        className={cn("ml-auto text-foreground-secondary", isSelected ? "opacity-100" : "opacity-0")}
      />
    </HudCommandItem>
  )
}
