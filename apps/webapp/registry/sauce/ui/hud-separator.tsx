"use client"

import * as React from "react"
import * as SeparatorPrimitive from "@radix-ui/react-separator"
import { cva, VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const HudSeparatorVariants = cva(
  "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
  {
    variants: {
      variant: {
        default: "bg-border",
      },
      size: {
        default: "h-px w-full",
        sm: "h-0.5 w-full",
        md: "h-1 w-full",
        lg: "h-2 w-full",
        xl: "h-3 w-full",
        "2xl": "h-4 w-full",
      },
      style: {
        default: "border-border/50",
        dashed: "border-dashed",
        dotted: "border-dotted",
        double: "border-double",
        groove: "border-groove",
        ridge: "border-ridge",
        inset: "border-inset",
      },
      orientation: {
        horizontal: "w-full",
        vertical: "h-full",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function HudSeparator({
  className,
  orientation = "horizontal",
  decorative = true,
  variant = "default",
  size = "default",
  style = "default",
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root> &
  VariantProps<typeof HudSeparatorVariants> & {
    variant?:
      | "default"
      | "dashed"
      | "dotted"
      | "double"
      | "groove"
      | "ridge"
      | "inset"
    size?: "default" | "sm" | "md" | "lg" | "xl" | "2xl"
    style?:
      | "default"
      | "dashed"
      | "dotted"
      | "double"
      | "groove"
      | "ridge"
      | "inset"
    orientation?: "horizontal" | "vertical"
  }) {
  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        "bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px",
        HudSeparatorVariants({ variant, size, style, orientation }),
        className
      )}
      {...props}
    />
  )
}

export { HudSeparator, HudSeparatorVariants }
