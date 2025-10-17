"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCollapsible,
  HudCollapsibleContent,
  HudCollapsibleTrigger,
} from "@/registry/sauce/ui/hud-collapsible"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

export function CodeCollapsibleWrapper({
  className,
  children,
  ...props
}: React.ComponentProps<typeof HudCollapsible>) {
  const [isOpened, setIsOpened] = React.useState(false)

  return (
    <HudCollapsible
      open={isOpened}
      onOpenChange={setIsOpened}
      className={cn("group/collapsible relative md:-mx-1", className)}
      {...props}
    >
      <HudCollapsibleTrigger asChild>
        <div className="absolute top-1.5 right-9 z-10 flex items-center">
          <HudButton
            variant="ghost"
            size="sm"
            className="text-muted-foreground h-7  px-2"
          >
            {isOpened ? "Collapse" : "Expand"}
          </HudButton>
          <HudSeparator orientation="vertical" className="mx-1.5 !h-4" />
        </div>
      </HudCollapsibleTrigger>
      <HudCollapsibleContent
        forceMount
        className="relative mt-6 overflow-hidden data-[state=closed]:max-h-64 [&>figure]:mt-0 [&>figure]:md:!mx-0"
      >
        {children}
      </HudCollapsibleContent>
      <HudCollapsibleTrigger className="from-code/70 to-code text-muted-foreground absolute inset-x-0 -bottom-2 flex h-20 items-center justify-center rounded-b-lg bg-gradient-to-b text-sm group-data-[state=open]/collapsible:hidden">
        {isOpened ? "Collapse" : "Expand"}
      </HudCollapsibleTrigger>
    </HudCollapsible>
  )
}