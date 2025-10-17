"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"


const hudButtonVariantsTwo = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono text-sm font-medium uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 relative overflow-visible [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_0_10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] border border-primary",
        outline:
          "border border-foreground/50 bg-transparent hover:bg-foreground/10 hover:border-foreground hover:shadow-[0_0_10px_rgba(255,255,255,0.2)]",
        ghost: "hover:bg-accent hover:text-accent-foreground border border-transparent hover:border-foreground/30",
        link: "text-foreground underline-offset-4 hover:underline hover:text-hud-accent",
        destructive: "bg-destructive text-destructive-foreground border border-destructive hover:opacity-80",
        hud: "bg-background border border-foreground/30 hover:border-foreground hover:bg-foreground/5 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)]",
        chamfered:
          "bg-background border border-foreground/50 hover:border-foreground hover:bg-foreground/5 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]",
        reticle:
          "relative isolate px-20 py-14 text-md font-semibold uppercase tracking-[-0.03em] text-foreground transition-colors duration-200 bg-transparent hover:text-hud-accent focus-visible:outline-none focus-visible:ring-0",
      },
      size: {
        default: "h-9 px-4 py-2",
        sm: "h-8 px-3 text-xs hud-corner-sm",
        lg: "h-11 px-8 text-md hud-corner-lg",
        icon: "h-9 w-9",
      },
      corners: {
        none: "",
        all: "hud-corner-tl hud-corner-tr hud-corner-bl hud-corner-br",
        top: "hud-corner-tl hud-corner-tr",
        bottom: "hud-corner-bl hud-corner-br",
      },
      chamfer: {
        none: "",
        "top-right": "[clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]",
        "top-left": "[clip-path:polygon(16px_0,100%_0,100%_100%,0_100%,0_16px)]",
        "bottom-right": "[clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%)]",
        "bottom-left": "[clip-path:polygon(0_0,100%_0,100%_100%,16px_100%,0_calc(100%-16px))]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      corners: "none",
      chamfer: "none",
    },
  },
)

export interface HudButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof hudButtonVariants> {
  asChild?: boolean
}



const hudButtonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
  {
    variants: {
      variant: {
        default: "bg-primary text-primary-foreground hover:bg-primary/90",
        destructive:
          "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60",
        outline:
          "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:bg-input/30 dark:border-input dark:hover:bg-input/50",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
        link: "text-primary underline-offset-4 hover:underline",
        reticle: "border border-foreground/30 before:content-[''] before:absolute before:top-0 before:left-0 before:border-t before:border-t-border before:border-l before:border-l-border before:h-[4rem] before:w-[4rem] before:translate-x-[-1px] before:translate-y-[-1px] after:content-[''] after:absolute after:top-0 after:right-0 after:border-t after:border-t-border after:border-r after:border-r-border after:h-[4rem] after:w-[4rem] after:translate-x-[1px] after:translate-y-[1px]",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        lg: "h-10 px-6 has-[>svg]:px-4",
        icon: "size-9",
        "icon-sm": "size-8",
        "icon-lg": "size-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Vline({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span className={cn("before:content-[''] before:absolute before:bottom-0 before:left-0 before:border-b before:border-b-border before:border-l before:border-l-border before:h-[4rem] before:w-[4rem] before:translate-x-[-1px] before:translate-y-[-1px] after:content-[''] after:absolute after:bottom-0 after:right-0 after:border-b after:border-b-border after:border-r after:border-r-border after:h-[4rem] after:w-[4rem] after:translate-x-[1px] after:translate-y-[1px]", className)} {...props} />
  )
}

Vline.displayName = "Vline"

function HudButton({
  className,
  variant,
  size,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof hudButtonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      className={cn(hudButtonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { HudButton, hudButtonVariants }
