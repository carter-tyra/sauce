"use client"

import * as React from "react"
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
} from "@/registry/sauce/ui/hud-command"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

const frameworks = [
  {
    value: "next.js",
    label: "Next.js",
  },
  {
    value: "sveltekit",
    label: "SvelteKit",
  },
  {
    value: "nuxt.js",
    label: "Nuxt.js",
  },
  {
    value: "remix",
    label: "Remix",
  },
  {
    value: "astro",
    label: "Astro",
  },
]

export function HudComboboxDemo() {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")

  return (
    <HudPopover open={open} onOpenChange={setOpen}>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-[200px] justify-between"
        >
          {value
            ? frameworks.find((framework) => framework.value === value)?.label
            : "Select framework..."}
          <ChevronsUpDownIcon className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-[200px] p-0">
        <HudCommand>
          <HudCommandInput placeholder="Search framework..." className="text-[10px] font-mono uppercase tracking-[-0.03em]" />
          <HudCommandList>
            <HudCommandEmpty className="text-[10px] font-mono uppercase tracking-[-0.03em]">No framework found.</HudCommandEmpty>
            <HudCommandGroup>
              {frameworks.map((framework) => (
                <HudCommandItem
                  key={framework.value}
                  value={framework.value}
                  onSelect={(currentValue: string) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  <CheckIcon
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === framework.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                  {framework.label}
                </HudCommandItem>
              ))}
            </HudCommandGroup>
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}