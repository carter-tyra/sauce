"use client"

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const hudButtonVariantsV2 = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-mono text-sm font-medium uppercase tracking-wider transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 relative overflow-visible [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-[0_0_10px_rgba(255,255,255,0.3)] hover:shadow-[0_0_20px_rgba(255,255,255,0.5)] border border-primary",
        outline:
          "border border-foreground/50 bg-transparent hover:bg-foreground/10 hover:border-foreground hover:shadow-[0_0_10px_rgba(255,255,255,0.2)]",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80",
        ghost:
          "hover:bg-accent hover:text-accent-foreground border border-transparent hover:border-foreground/30",
        link: "text-foreground underline-offset-4 hover:underline hover:text-hud-accent",
        destructive:
          "bg-destructive text-destructive-foreground border border-destructive hover:opacity-80",
        hud: "bg-background border border-foreground/30 hover:border-foreground hover:bg-foreground/5 shadow-[inset_0_0_10px_rgba(255,255,255,0.05)]",
        cornered:
          "bg-transparent border border-transparent hover:bg-foreground/5 text-foreground",
        chamfered:
          "bg-background border border-foreground/50 hover:border-foreground hover:bg-foreground/5 hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]",
        reticle:
          "relative isolate px-20 py-14 text-md font-semibold uppercase tracking-[-0.03em] text-foreground transition-colors duration-200 bg-transparent hover:text-hud-accent focus-visible:outline-none focus-visible:ring-0",
        framed:
          "relative bg-transparent font-mono uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:text-primary hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] focus-visible:ring-0 border border-dashed border-foreground/40 hover:border-foreground/70 before:content-[''] before:absolute before:top-[-3px] before:left-[-3px] before:w-[4px] before:h-[4px] before:bg-foreground/60 hover:before:bg-foreground before:transition-colors before:shadow-[0_0_6px_rgba(255,255,255,0.3)] after:content-[''] after:absolute after:top-[-3px] after:right-[-3px] after:w-[4px] after:h-[4px] after:bg-foreground/60 hover:after:bg-foreground after:transition-colors after:shadow-[0_0_6px_rgba(255,255,255,0.3)]",
        scanline:
          "relative bg-background border border-foreground/30 hover:border-foreground overflow-hidden before:absolute before:inset-0 before:bg-gradient-to-b before:from-transparent before:via-foreground/10 before:to-transparent before:h-full before:w-full before:animate-[scan_2s_ease-in-out_infinite]",
        bracketed:
          "relative bg-background border border-foreground/20 hover:border-foreground/40 before:absolute before:top-0 before:left-0 before:w-3 before:h-3 before:border-l-2 before:border-t-2 before:border-foreground/60 hover:before:border-foreground before:transition-colors after:absolute after:bottom-0 after:right-0 after:w-3 after:h-3 after:border-r-2 after:border-b-2 after:border-foreground/60 hover:after:border-foreground after:transition-colors",
        hologram:
          "relative bg-background/50 backdrop-blur-sm border border-foreground/30 hover:border-foreground/50 before:absolute before:inset-0 before:bg-gradient-to-r before:from-transparent before:via-foreground/5 before:to-transparent before:animate-[shimmer_2s_ease-in-out_infinite] overflow-hidden",
        terminal:
          "font-mono bg-black border-l-4 border-l-green-500/50 border-y border-r border-foreground/20 hover:border-l-green-500 hover:bg-black/80 after:content-['▊'] after:ml-1 after:animate-pulse after:text-green-500",
        notched:
          "[clip-path:polygon(8px_0,100%_0,100%_calc(100%-8px),calc(100%-8px)_100%,0_100%,0_8px)] bg-background border border-foreground/40 hover:border-foreground hover:shadow-[inset_0_0_20px_rgba(255,255,255,0.05)]",
        grid: "relative bg-background border border-foreground/30 hover:border-foreground before:absolute before:inset-0 before:bg-[linear-gradient(90deg,transparent_calc(100%-1px),rgba(255,255,255,0.03)_calc(100%-1px)),linear-gradient(rgba(255,255,255,0.03)_calc(100%-1px),transparent_calc(100%-1px))] before:bg-[size:8px_8px] before:pointer-events-none",
        pulse:
          "relative bg-background border border-foreground/40 hover:border-foreground animate-[pulse_2s_ease-in-out_infinite] shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_20px_rgba(255,255,255,0.3)]",
        segmented:
          "relative bg-background border-y-2 border-foreground/30 hover:border-foreground/50 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-1 before:bg-foreground/40 hover:before:bg-foreground before:transition-colors after:absolute after:right-0 after:top-0 after:bottom-0 after:w-1 after:bg-foreground/40 hover:after:bg-foreground after:transition-colors",
        hexagonal:
          "[clip-path:polygon(25%_0%,75%_0%,100%_50%,75%_100%,25%_100%,0%_50%)] bg-background border-0 hover:bg-foreground/10 shadow-[0_0_0_1px_rgba(255,255,255,0.3)] hover:shadow-[0_0_0_2px_rgba(255,255,255,0.5)] px-8",
        tactical:
          "relative font-mono uppercase tracking-widest bg-background border border-foreground/40 hover:border-foreground before:absolute before:left-2 before:top-1/2 before:-translate-y-1/2 before:w-1.5 before:h-1.5 before:bg-red-500 before:rounded-full before:shadow-[0_0_8px_rgba(239,68,68,0.8)] pl-6",
        glitch:
          "relative bg-background border border-foreground/30 hover:border-foreground hover:[text-shadow:2px_0_0_rgba(255,0,0,0.3),-2px_0_0_rgba(0,255,255,0.3)] transition-all duration-100",
        wireframe:
          "relative bg-transparent border border-foreground/40 hover:border-foreground [box-shadow:inset_4px_4px_0_rgba(255,255,255,0.05),inset_-4px_-4px_0_rgba(0,0,0,0.05)] hover:[box-shadow:inset_4px_4px_0_rgba(255,255,255,0.1),inset_-4px_-4px_0_rgba(0,0,0,0.1)]",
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
        "top-right":
          "[clip-path:polygon(0_0,calc(100%-16px)_0,100%_16px,100%_100%,0_100%)]",
        "top-left":
          "[clip-path:polygon(16px_0,100%_0,100%_100%,0_100%,0_16px)]",
        "bottom-right":
          "[clip-path:polygon(0_0,100%_0,100%_calc(100%-16px),calc(100%-16px)_100%,0_100%)]",
        "bottom-left":
          "[clip-path:polygon(0_0,100%_0,100%_100%,16px_100%,0_calc(100%-16px))]",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      corners: "none",
      chamfer: "none",
    },
  }
)

export interface HudButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof hudButtonVariantsV2> {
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
        reticle:
          "border border-foreground/30 before:content-[''] before:absolute before:top-0 before:left-0 before:border-t before:border-t-border before:border-l before:border-l-border before:h-[4rem] before:w-[4rem] before:translate-x-[-1px] before:translate-y-[-1px] after:content-[''] after:absolute after:top-0 after:right-0 after:border-t after:border-t-border after:border-r after:border-r-border after:h-[4rem] after:w-[4rem] after:translate-x-[1px] after:translate-y-[1px]",
        framed:
          "relative bg-transparent font-mono uppercase tracking-[0.2em] text-foreground transition-all duration-300 hover:text-primary hover:shadow-[0_0_20px_rgba(255,255,255,0.1)] focus-visible:ring-0 border-[1px] border-dashed border-foreground/40 hover:border-foreground/70 before:content-[''] before:absolute before:top-[-3px] before:left-[-3px] before:w-[4px] before:h-[4px] before:bg-foreground/60 hover:before:bg-foreground before:transition-colors before:shadow-[0_0_6px_rgba(255,255,255,0.3)] after:content-[''] after:absolute after:top-[-3px] after:right-[-3px] after:w-[6px] after:h-[4px] after:bg-foreground/60 hover:after:bg-foreground after:transition-colors after:shadow-[0_0_6px_rgba(255,255,255,0.3)]",
      },
      size: {
        default: "h-9 px-4 py-2 has-[>svg]:px-3",
        sm: "h-8 gap-1.5 px-3 has-[>svg]:px-2.5",
        xs: "h-7 gap-1 px-2 has-[>svg]:px-1.5",
        md: "h-9 px-5 has-[>svg]:px-3.5",
        lg: "h-10 px-6 has-[>svg]:px-4",
        xl: "h-11 px-7 has-[>svg]:px-5",
        xxl: "h-12 px-8 has-[>svg]:px-6",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Vline({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "before:border-b-border before:border-l-border after:border-b-border after:border-r-border before:absolute before:bottom-0 before:left-0 before:h-[4rem] before:w-[4rem] before:translate-x-[-1px] before:translate-y-[-1px] before:border-b before:border-l before:content-[''] after:absolute after:right-0 after:bottom-0 after:h-[4rem] after:w-[4rem] after:translate-x-[1px] after:translate-y-[1px] after:border-r after:border-b after:content-['']",
        className
      )}
      {...props}
    />
  )
}

Vline.displayName = "Vline"

function FramedButton({
  className,
  size,
  children,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof hudButtonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <div className="group relative inline-flex">
      <Comp
        data-slot="button"
        className={cn(
          hudButtonVariants({ variant: "framed", size, className })
        )}
        {...props}
      >
        {children}
      </Comp>
      <span className="bg-foreground/60 group-hover:bg-foreground pointer-events-none absolute bottom-[-3px] left-[-3px] h-[4px] w-[4px] shadow-[0_0_6px_rgba(255,255,255,0.3)] transition-colors" />
      <span className="bg-foreground/60 group-hover:bg-foreground pointer-events-none absolute right-[-3px] bottom-[-3px] h-[4px] w-[4px] shadow-[0_0_6px_rgba(255,255,255,0.3)] transition-colors" />
    </div>
  )
}

FramedButton.displayName = "FramedButton"

function CorneredButton({
  className,
  size,
  children,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof hudButtonVariantsV2> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <div className="group relative inline-flex">
      <Comp
        data-slot="button"
        className={cn(
          hudButtonVariantsV2({ variant: "cornered", size, className })
        )}
        {...props}
      >
        {children}
      </Comp>
      {/* Top-left corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute top-0 left-0 h-3 w-3 border-t border-l transition-colors" />
      {/* Top-right corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute top-0 right-0 h-3 w-3 border-t border-r transition-colors" />
      {/* Bottom-left corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute bottom-0 left-0 h-3 w-3 border-b border-l transition-colors" />
      {/* Bottom-right corner bracket */}
      <span className="border-foreground/60 group-hover:border-foreground pointer-events-none absolute right-0 bottom-0 h-3 w-3 border-r border-b transition-colors" />
    </div>
  )
}

CorneredButton.displayName = "CorneredButton"

function HudButton({
  className,
  variant,
  size,
  corners,
  chamfer,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof hudButtonVariantsV2> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"
  const ref = React.useRef<HTMLDivElement>(null)
  const [dimensions, setDimensions] = React.useState({ width: 0, height: 0 })

  // For chamfered buttons with border variants, wrap in a container with SVG border
  const needsChamferBorder =
    chamfer &&
    chamfer !== "none" &&
    (variant === "outline" || variant === "hud" || variant === "chamfered")

  React.useLayoutEffect(() => {
    if (!needsChamferBorder || !ref.current) return

    const updateDimensions = () => {
      if (ref.current) {
        const { width, height } = ref.current.getBoundingClientRect()
        setDimensions({ width, height })
      }
    }

    // Initial measurement
    updateDimensions()

    // Use ResizeObserver for better performance
    const resizeObserver = new ResizeObserver(updateDimensions)
    resizeObserver.observe(ref.current)

    return () => {
      resizeObserver.disconnect()
    }
  }, [needsChamferBorder])

  if (needsChamferBorder) {
    const chamferSize = 16
    const { width, height } = dimensions

    let pathData = ""
    if (chamfer === "top-right") {
      pathData = `M 0,0 L ${width - chamferSize},0 L ${width},${chamferSize} L ${width},${height} L 0,${height} Z`
    } else if (chamfer === "top-left") {
      pathData = `M ${chamferSize},0 L ${width},0 L ${width},${height} L 0,${height} L 0,${chamferSize} Z`
    } else if (chamfer === "bottom-right") {
      pathData = `M 0,0 L ${width},0 L ${width},${height - chamferSize} L ${width - chamferSize},${height} L 0,${height} Z`
    } else if (chamfer === "bottom-left") {
      pathData = `M 0,0 L ${width},0 L ${width},${height} L ${chamferSize},${height} L 0,${height - chamferSize} Z`
    }

    return (
      <div ref={ref} className="relative inline-flex">
        <Comp
          data-slot="button"
          className={cn(
            hudButtonVariantsV2({ variant, size, corners, chamfer, className }),
            "border-0"
          )}
          {...props}
        />
        {width > 0 && (
          <svg
            className="pointer-events-none absolute inset-0"
            width={width}
            height={height}
          >
            <path
              d={pathData}
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        )}
      </div>
    )
  }

  return (
    <Comp
      data-slot="button"
      className={cn(
        hudButtonVariantsV2({ variant, size, corners, chamfer, className })
      )}
      {...props}
    />
  )
}

export {
  HudButton,
  hudButtonVariants,
  hudButtonVariantsV2,
  FramedButton,
  CorneredButton,
  Vline,
}
