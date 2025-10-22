import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const hudBadgeVariants = cva(
  "inline-flex items-center justify-center border px-2 py-0.5 text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-all overflow-hidden relative",
  {
    variants: {
      variant: {
        default:
          "border-transparent bg-primary text-primary-foreground [a&]:hover:bg-primary/90 rounded-md",
        secondary:
          "border-transparent bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90 rounded-md",
        destructive:
          "border-transparent bg-destructive text-white [a&]:hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 dark:bg-destructive/60 rounded-md",
        outline:
          "text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground rounded-md",
        hud: "bg-background border-foreground/30 text-foreground [a&]:hover:border-foreground [a&]:hover:bg-foreground/5 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)] font-mono tracking-wider rounded-none",
        ghost:
          "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground border-transparent text-foreground rounded-md",
        scanline:
          "bg-background border-foreground/30 text-foreground [a&]:hover:border-foreground font-mono tracking-wider rounded-none before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:via-foreground/10 before:to-transparent before:animate-[scan_2s_ease-in-out_infinite]",
        bracketed:
          "bg-background border-foreground/20 text-foreground [a&]:hover:border-foreground/40 font-mono tracking-wider rounded-none before:absolute before:top-0 before:left-0 before:w-2 before:h-2 before:border-l before:border-t before:border-foreground/60 [a&]:hover:before:border-foreground after:absolute after:bottom-0 after:right-0 after:w-2 after:h-2 after:border-r after:border-b after:border-foreground/60 [a&]:hover:after:border-foreground",
        hologram:
          "bg-background/50 backdrop-blur-sm border-foreground/30 text-foreground [a&]:hover:border-foreground/50 font-mono tracking-wider rounded-none before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-foreground/5 before:to-transparent before:animate-[shimmer_2s_ease-in-out_infinite]",
        terminal:
          "font-mono bg-black border-l-2 border-l-green-500/50 border-y border-r border-foreground/20 [a&]:hover:border-l-green-500 text-green-500 tracking-wider rounded-none",
        notched:
          "[clip-path:polygon(4px_0,100%_0,100%_calc(100%-4px),calc(100%-4px)_100%,0_100%,0_4px)] bg-background border-foreground/40 text-foreground [a&]:hover:border-foreground font-mono tracking-wider",
        grid: "bg-background border-foreground/30 text-foreground [a&]:hover:border-foreground font-mono tracking-wider rounded-none before:absolute before:inset-0 before:bg-[linear-gradient(90deg,transparent_calc(100%-1px),rgba(255,255,255,0.03)_calc(100%-1px)),linear-gradient(rgba(255,255,255,0.03)_calc(100%-1px),transparent_calc(100%-1px))] before:bg-[size:4px_4px] before:pointer-events-none",
        pulse:
          "bg-background border-foreground/40 text-foreground [a&]:hover:border-foreground animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(255,255,255,0.1)] font-mono tracking-wider rounded-none",
        segmented:
          "bg-background border-y border-foreground/30 text-foreground [a&]:hover:border-foreground/50 font-mono tracking-wider rounded-none before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-foreground/40 [a&]:hover:before:bg-foreground after:absolute after:right-0 after:top-0 after:bottom-0 after:w-0.5 after:bg-foreground/40 [a&]:hover:after:bg-foreground",
        tactical:
          "font-mono tracking-widest bg-background border-foreground/40 text-foreground [a&]:hover:border-foreground rounded-none before:absolute before:left-1 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-1 before:bg-red-500 before:rounded-full before:shadow-[0_0_6px_rgba(239,68,68,0.8)] pl-3",
        glitch:
          "bg-background border-foreground/30 text-foreground [a&]:hover:border-foreground [a&]:hover:[text-shadow:1px_0_0_rgba(255,0,0,0.3),-1px_0_0_rgba(0,255,255,0.3)] font-mono tracking-wider rounded-none",
        wireframe:
          "bg-transparent border-foreground/40 text-foreground [a&]:hover:border-foreground [box-shadow:inset_2px_2px_0_rgba(255,255,255,0.05),inset_-2px_-2px_0_rgba(0,0,0,0.05)] [a&]:hover:[box-shadow:inset_2px_2px_0_rgba(255,255,255,0.1),inset_-2px_-2px_0_rgba(0,0,0,0.1)] font-mono tracking-wider rounded-none",
        cornered:
          "bg-transparent border-transparent text-foreground [a&]:hover:bg-foreground/5 font-mono tracking-wider rounded-none",
        chamfered:
          "bg-background border-foreground/50 text-foreground [a&]:hover:border-foreground [a&]:hover:bg-foreground/5 font-mono tracking-wider [clip-path:polygon(0_0,calc(100%-8px)_0,100%_8px,100%_100%,0_100%)]",
        status:
          "bg-background/50 border-foreground/20 text-foreground backdrop-blur-sm font-mono text-[10px] tracking-widest rounded-none",
        dot: "bg-transparent border-transparent text-foreground font-mono text-[10px] tracking-widest rounded-full before:content-[''] before:inline-block before:w-1.5 before:h-1.5 before:rounded-full before:bg-current before:mr-1.5",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
)

function HudBadge({
  className,
  variant,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof hudBadgeVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <Comp
      data-slot="badge"
      className={cn(hudBadgeVariants({ variant }), className)}
      {...props}
    />
  )
}

function CorneredBadge({
  className,
  children,
  asChild = false,
  ...props
}: React.ComponentProps<"span"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : "span"

  return (
    <span className="group relative inline-flex">
      <Comp
        data-slot="badge"
        className={cn(hudBadgeVariants({ variant: "cornered" }), className)}
        {...props}
      >
        {children}
      </Comp>
      {/* Top-left corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute top-0 left-0 h-1.5 w-1.5 border-t border-l transition-colors" />
      {/* Top-right corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute top-0 right-0 h-1.5 w-1.5 border-t border-r transition-colors" />
      {/* Bottom-left corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute bottom-0 left-0 h-1.5 w-1.5 border-b border-l transition-colors" />
      {/* Bottom-right corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute right-0 bottom-0 h-1.5 w-1.5 border-r border-b transition-colors" />
    </span>
  )
}

CorneredBadge.displayName = "CorneredBadge"

export { HudBadge, CorneredBadge, hudBadgeVariants }
