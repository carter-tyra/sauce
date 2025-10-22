import type { HTMLAttributes } from "react"

import { cn } from "@/lib/utils"

export interface HudToolbarProps extends HTMLAttributes<HTMLDivElement> {
  position?: "top" | "bottom" | "left" | "right"
}

export const HudToolbar = ({
  className,
  position = "bottom",
  ...props
}: HudToolbarProps) => (
  <div
    className={cn(
      "bg-background flex items-center gap-1 rounded-sm border p-1.5",
      className
    )}
    data-position={position}
    {...props}
  />
)
