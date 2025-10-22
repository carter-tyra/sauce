"use client"

import * as React from "react"

import { getColorFormat, type Color } from "@/lib/colors"
import { cn } from "@/lib/utils"
import { useColors } from "@/hooks/use-colors"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
} from "@/registry/sauce/ui/hud-select"
import { HudSkeleton } from "@/registry/sauce/ui/hud-skeleton"

export function ColorFormatSelector({
  color,
  className,
  ...props
}: Omit<React.ComponentProps<typeof HudSelectTrigger>, "color"> & {
  color: Color
}) {
  const { format, setFormat, isLoading } = useColors()
  const formats = React.useMemo(() => getColorFormat(color), [color])

  if (isLoading) {
    return <ColorFormatSelectorSkeleton />
  }

  return (
    <HudSelect value={format} onValueChange={setFormat}>
      <HudSelectTrigger
        size="sm"
        className={cn(
          "bg-accent text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] border border-border shadow-none",
          className
        )}
        {...props}
      >
        <span className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">Format: </span>
        <span className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">{format}</span>
      </HudSelectTrigger>
      <HudSelectContent align="end" className="">
        {Object.entries(formats).map(([format, value]) => (
          <HudSelectItem
            key={format}
            value={format}
            className="gap-2  [&>span]:flex [&>span]:items-center [&>span]:gap-2"
          >
            <span className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">{format}</span>
            <span className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]">
              {value}
            </span>
          </HudSelectItem>
        ))}
      </HudSelectContent>
    </HudSelect>
  )
}

export function ColorFormatSelectorSkeleton({
  className,
  ...props
}: React.ComponentProps<typeof HudSkeleton>) {
  return (
    <HudSkeleton
      className={cn("h-8 w-[132px] gap-1.5 ", className)}
      {...props}
    />
  )
}
