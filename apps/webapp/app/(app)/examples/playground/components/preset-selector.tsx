"use client"

import * as React from "react"
import { PopoverProps } from "@radix-ui/react-popover"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
  HudCommandSeparator,
} from "@/registry/sauce/ui/hud-command"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

import { Preset } from "../data/presets"

interface PresetSelectorProps extends PopoverProps {
  presets: Preset[]
}

export function PresetSelector({ presets, ...props }: PresetSelectorProps) {
  const [open, setOpen] = React.useState(false)
  const [selectedPreset, setSelectedPreset] = React.useState<Preset>()

  return (
    <HudPopover open={open} onOpenChange={setOpen} {...props}>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          role="combobox"
          aria-label="Load a preset..."
          aria-expanded={open}
          className="flex-1 justify-between md:max-w-[200px] lg:max-w-[300px]"
        >
          {selectedPreset ? selectedPreset.name : "Load a preset..."}
          <ChevronsUpDown className="opacity-50" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-[300px] p-0">
        <HudCommand>
          <HudCommandInput placeholder="Search presets..." />
          <HudCommandList>
            <HudCommandEmpty>No presets found.</HudCommandEmpty>
            <HudCommandGroup heading="Examples">
              {presets.map((preset) => (
                <HudCommandItem
                  key={preset.id}
                  onSelect={() => {
                    setSelectedPreset(preset)
                    setOpen(false)
                  }}
                >
                  {preset.name}
                  <Check
                    className={cn(
                      "ml-auto",
                      selectedPreset?.id === preset.id
                        ? "opacity-100"
                        : "opacity-0"
                    )}
                  />
                </HudCommandItem>
              ))}
            </HudCommandGroup>
            <HudCommandSeparator />
            <HudCommandGroup>
              <HudCommandItem>More examples</HudCommandItem>
            </HudCommandGroup>
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}
