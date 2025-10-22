"use client"

import * as React from "react"
import { ChevronsUpDown } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"

export default function CollapsibleDemo() {
  const [isOpen, setIsOpen] = React.useState(false)

  return (
    <HudCollapsible
      open={isOpen}
      onOpenChange={setIsOpen}
      className="flex w-[350px] flex-col gap-2"
    >
      <div className="flex items-center justify-between gap-4 px-4">
        <h4 className="text-foreground-secondary font-mono text-sm font-semibold tracking-[-0.03em]">
          @peduarte starred{" "}
          <span className="font-mono text-sm tracking-[-0.03em] text-green-200">
            3 repositories
          </span>
        </h4>
        <HudCollapsibleTrigger asChild>
          <HudButton variant="ghost" size="icon" className="size-8">
            <ChevronsUpDown className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]" />
            <span className="sr-only">Toggle</span>
          </HudButton>
        </HudCollapsibleTrigger>
      </div>
      <div className="rounded-none border px-4 py-2 font-mono text-xs">
        @radix-ui/primitives
      </div>
      <HudCollapsibleContent className="flex flex-col gap-2">
        <div className="rounded-none border px-4 py-2 font-mono text-xs">
          @radix-ui/colors
        </div>
        <div className="rounded-none border px-4 py-2 font-mono text-xs">
          @stitches/react
        </div>
      </HudCollapsibleContent>
    </HudCollapsible>
  )
}
