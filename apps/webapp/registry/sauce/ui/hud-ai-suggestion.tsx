"use client"

import type { ComponentProps } from "react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudScrollArea,
  HudScrollBar,
} from "@/registry/sauce/ui/hud-scroll-area"

export type SuggestionsProps = ComponentProps<typeof HudScrollArea>

export const Suggestions = ({
  className,
  children,
  ...props
}: SuggestionsProps) => (
  <HudScrollArea
    className="w-full overflow-x-auto whitespace-nowrap"
    {...props}
  >
    <div className={cn("flex w-max flex-nowrap items-center gap-2", className)}>
      {children}
    </div>
    <HudScrollBar className="hidden" orientation="horizontal" />
  </HudScrollArea>
)

export type SuggestionProps = Omit<
  ComponentProps<typeof HudButton>,
  "onClick"
> & {
  suggestion: string
  onClick?: (suggestion: string) => void
}

export const Suggestion = ({
  suggestion,
  onClick,
  className,
  variant = "outline",
  size = "sm",
  children,
  ...props
}: SuggestionProps) => {
  const handleClick = () => {
    onClick?.(suggestion)
  }

  return (
    <HudButton
      className={cn("cursor-pointer rounded-full px-4", className)}
      onClick={handleClick}
      size={size}
      type="button"
      variant={variant}
      {...props}
    >
      {children || suggestion}
    </HudButton>
  )
}
