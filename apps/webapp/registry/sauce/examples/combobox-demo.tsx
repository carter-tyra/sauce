"use client"

import * as React from "react"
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

export default function ComboboxDemo() {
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
            : "HudSelect framework..."}
          <ChevronsUpDown className="opacity-50" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-[200px] p-0">
        <HudCommand>
          <HudCommandInput placeholder="Search framework..." className="h-9" />
          <HudCommandList>
            <HudCommandEmpty>No framework found.</HudCommandEmpty>
            <HudCommandGroup>
              {frameworks.map((framework) => (
                <HudCommandItem
                  key={framework.value}
                  value={framework.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  {framework.label}
                  <Check
                    className={cn(
                      "ml-auto",
                      value === framework.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </HudCommandItem>
              ))}
            </HudCommandGroup>
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}
