"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"
import { motion } from "motion/react"

const hudTicketVariants = cva("relative inline-flex font-mono overflow-hidden transition-all duration-300", {
  variants: {
    variant: {
      default: "bg-[#d4ff00] text-black",
      primary: "bg-primary text-primary-foreground",
      secondary: "bg-secondary text-secondary-foreground",
      accent: "bg-accent text-accent-foreground",
      outline: "bg-transparent border-2 border-foreground text-foreground",
      cyan: "bg-cyan-400 text-black",
      red: "bg-red-500 text-white",
    },
    size: {
      sm: "h-16 min-w-[200px]",
      md: "h-20 min-w-[280px]",
      lg: "h-24 min-w-[360px]",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
})

export interface HudTicketProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title">,
    VariantProps<typeof hudTicketVariants> {
  title?: string
  price?: string
  subtitle?: string
  barcode?: boolean
  icon?: React.ReactNode
  animated?: boolean
  showPunchHole?: boolean
}

const HudTicket = React.forwardRef<HTMLDivElement, HudTicketProps>(
  (
    {
      className,
      variant,
      size,
      title = "VECTOR FILES",
      price = "US $34.50",
      subtitle = "DOWNLOAD DIGITAL",
      barcode = true,
      icon,
      animated = true,
      showPunchHole = true,
      ...props
    },
    ref,
  ) => {
    const animationProps = animated
      ? {
          whileHover: { scale: 1.02, y: -2 },
          whileTap: { scale: 0.98 },
          transition: { type: "spring", stiffness: 400, damping: 17 },
        }
      : {}

    const wrapperProps = {
      ref,
      className: cn(hudTicketVariants({ variant, size }), "rounded-lg", className),
      ...props,
    }

    return animated ? (
      <motion.div {...wrapperProps} {...(animationProps as any)}>
        {/* Ticket shape with notched edge using clip-path */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: `polygon(
              0% 0%, 
              calc(100% - 20px) 0%, 
              calc(100% - 15px) 8%, 
              calc(100% - 20px) 16%, 
              calc(100% - 15px) 24%, 
              calc(100% - 20px) 32%, 
              calc(100% - 15px) 40%, 
              calc(100% - 20px) 48%, 
              calc(100% - 15px) 56%, 
              calc(100% - 20px) 64%, 
              calc(100% - 15px) 72%, 
              calc(100% - 20px) 80%, 
              calc(100% - 15px) 88%, 
              calc(100% - 20px) 96%, 
              calc(100% - 20px) 100%, 
              0% 100%
            )`,
          }}
        />

        {/* Content container */}
        <div className="relative flex items-center justify-between w-full h-full px-4 py-2">
          {/* Left side - Price */}
          <div
            className="flex items-center justify-center h-full"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            <span className="text-xs font-bold tracking-widest uppercase">{price}</span>
          </div>

          {/* Center - Title and Barcode */}
          <div className="flex flex-col items-start justify-center flex-1 gap-1 px-4">
            <h3 className="text-xl font-black tracking-tight uppercase leading-none">{title}</h3>
            {barcode && (
              <div className="flex items-center gap-[1px] h-6">
                {Array.from({ length: 30 }).map((_, i) => {
                  const widthStep = i % 5
                  const heightStep = i % 4

                  const width = widthStep === 0 || widthStep === 3 ? "2px" : widthStep === 1 ? "1px" : "1.5px"
                  const height =
                    heightStep === 0 ? "60%" : heightStep === 1 ? "100%" : heightStep === 2 ? "90%" : "80%"

                  return (
                    <div
                      key={i}
                      className="bg-current"
                      style={{
                        width,
                        height,
                      }}
                    />
                  )
                })}
              </div>
            )}
          </div>

          {/* Right side - Icon and Subtitle */}
          <div className="flex items-center gap-3">
            {icon && <div className="flex items-center justify-center w-8 h-8">{icon}</div>}
            <div
              className="flex items-center justify-center h-full pr-4"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              <span className="text-[10px] font-bold tracking-widest uppercase">{subtitle}</span>
            </div>
          </div>
        </div>

        {/* Punch hole */}
        {showPunchHole && (
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-background border-2"
            style={{
              right: "8px",
              borderColor: "currentColor",
            }}
          />
        )}

        {/* Notched edge overlay for visual effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to right, transparent calc(100% - 25px), rgba(0,0,0,0.1) calc(100% - 20px))`,
          }}
        />
      </motion.div>
    ) : (
      <div {...wrapperProps}>
        {/* Ticket shape with notched edge using clip-path */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            clipPath: `polygon(
              0% 0%, 
              calc(100% - 20px) 0%, 
              calc(100% - 15px) 8%, 
              calc(100% - 20px) 16%, 
              calc(100% - 15px) 24%, 
              calc(100% - 20px) 32%, 
              calc(100% - 15px) 40%, 
              calc(100% - 20px) 48%, 
              calc(100% - 15px) 56%, 
              calc(100% - 20px) 64%, 
              calc(100% - 15px) 72%, 
              calc(100% - 20px) 80%, 
              calc(100% - 15px) 88%, 
              calc(100% - 20px) 96%, 
              calc(100% - 20px) 100%, 
              0% 100%
            )`,
          }}
        />

        {/* Content container */}
        <div className="relative flex items-center justify-between w-full h-full px-4 py-2">
          {/* Left side - Price */}
          <div
            className="flex items-center justify-center h-full"
            style={{
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            <span className="text-xs font-bold tracking-widest uppercase">{price}</span>
          </div>

          {/* Center - Title and Barcode */}
          <div className="flex flex-col items-start justify-center flex-1 gap-1 px-4">
            <h3 className="text-xl font-black tracking-tight uppercase leading-none">{title}</h3>
            {barcode && (
              <div className="flex items-center gap-[1px] h-6">
                {Array.from({ length: 30 }).map((_, i) => {
                  const widthStep = i % 5
                  const heightStep = i % 4

                  const width = widthStep === 0 || widthStep === 3 ? "2px" : widthStep === 1 ? "1px" : "1.5px"
                  const height =
                    heightStep === 0 ? "60%" : heightStep === 1 ? "100%" : heightStep === 2 ? "90%" : "80%"

                  return (
                    <div
                      key={i}
                      className="bg-current"
                      style={{
                        width,
                        height,
                      }}
                    />
                  )
                })}
              </div>
            )}
          </div>

          {/* Right side - Icon and Subtitle */}
          <div className="flex items-center gap-3">
            {icon && <div className="flex items-center justify-center w-8 h-8">{icon}</div>}
            <div
              className="flex items-center justify-center h-full pr-4"
              style={{
                writingMode: "vertical-rl",
                transform: "rotate(180deg)",
              }}
            >
              <span className="text-[10px] font-bold tracking-widest uppercase">{subtitle}</span>
            </div>
          </div>
        </div>

        {/* Punch hole */}
        {showPunchHole && (
          <div
            className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-background border-2"
            style={{
              right: "8px",
              borderColor: "currentColor",
            }}
          />
        )}

        {/* Notched edge overlay for visual effect */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `linear-gradient(to right, transparent calc(100% - 25px), rgba(0,0,0,0.1) calc(100% - 20px))`,
          }}
        />
      </div>
    )
  },
)

HudTicket.displayName = "HudTicket"

export { HudTicket, hudTicketVariants }
