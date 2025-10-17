"use client"

import * as React from "react"
import { ChevronsUpDown } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"

export function CollapsibleDemo() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <HudCollapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="flex w-full flex-col gap-2 md:w-[350px]"
    >
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="line-clamp-1 text-sm font-semibold">
          @peduarte starred 3 repositories
        </h4>
        <HudCollapsibleTrigger asChild>
          <HudButton variant="ghost" size="sm">
            <ChevronsUpDown className="h-4 w-4" />
            <span className="sr-only">Toggle</span>
          </HudButton>
        </HudCollapsibleTrigger>
      </div>
      <div className=" border px-4 py-2 font-mono text-sm shadow-xs">
        @radix-ui/primitives
      </div>
      <HudCollapsibleContent className="flex flex-col gap-2">
        <div className=" border px-4 py-2 font-mono text-sm shadow-xs">
          @radix-ui/colors
        </div>
        <div className=" border px-4 py-2 font-mono text-sm shadow-xs">
          @stitches/react
        </div>
      </HudCollapsibleContent>
    </HudCollapsible>
  )
}
