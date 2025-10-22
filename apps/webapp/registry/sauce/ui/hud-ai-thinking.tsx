"use client"

import { Brain, Cpu, Sparkles } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface HudAiThinkingProps {
  variant?: "dots" | "bars" | "pulse" | "scan"
  message?: string
  icon?: "brain" | "cpu" | "sparkles" | "none"
  size?: "sm" | "md" | "lg"
  corners?: boolean
  glow?: boolean
  className?: string
}

const iconMap = {
  brain: Brain,
  cpu: Cpu,
  sparkles: Sparkles,
  none: null,
}

export function HudAiThinking({
  variant = "dots",
  message = "AI is thinking...",
  icon = "brain",
  size = "md",
  corners = true,
  glow = false,
  className,
}: HudAiThinkingProps) {
  const Icon = icon !== "none" ? iconMap[icon] : null

  const sizeClasses = {
    sm: "px-3 py-2 text-xs",
    md: "px-4 py-3 text-sm",
    lg: "px-6 py-4 text-base",
  }

  return (
    <div
      className={cn(
        "relative inline-flex items-center gap-3 border font-mono",
        glow && "shadow-[0_0_15px_rgba(0,255,255,0.3)]",
        sizeClasses[size],
        className
      )}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="border-muted-foreground absolute top-0 left-0 size-2 border-t border-l" />
          <div className="border-muted-foreground absolute top-0 right-0 size-2 border-t border-r" />
          <div className="border-muted-foreground absolute bottom-0 left-0 size-2 border-b border-l" />
          <div className="border-muted-foreground absolute right-0 bottom-0 size-2 border-r border-b" />
        </>
      )}

      {/* Icon */}
      {Icon && (
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        >
          <Icon className="text-foreground size-3" />
        </motion.div>
      )}

      {/* Message */}
      <span className="font-sauce">{message}</span>

      {/* Animation Variants */}
      <div className="flex items-center gap-1">
        {variant === "dots" && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="bg-foreground h-2 w-2 rounded-full"
                animate={{
                  scale: [1, 1.5, 1],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.2,
                }}
              />
            ))}
          </>
        )}

        {variant === "bars" && (
          <>
            {[0, 1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="bg-foreground w-1 rounded-full"
                animate={{
                  height: ["8px", "20px", "8px"],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  delay: i * 0.1,
                }}
              />
            ))}
          </>
        )}

        {variant === "pulse" && (
          <div className="relative h-4 w-4">
            <motion.div
              className="bg-foreground absolute inset-0 rounded-full"
              animate={{
                scale: [0.5, 1.5],
                opacity: [1, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
              }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-foreground h-2 w-2 rounded-full" />
            </div>
          </div>
        )}

        {variant === "scan" && (
          <div className="border-border relative h-4 w-16 overflow-hidden rounded-none border">
            <motion.div
              className="bg-foreground absolute inset-y-0 w-1 shadow-[0_0_10px_rgba(0,255,255,0.8)]"
              animate={{
                x: [0, 60],
              }}
              transition={{
                duration: 1.5,
                repeat: Number.POSITIVE_INFINITY,
                ease: "linear",
              }}
            />
          </div>
        )}
      </div>
    </div>
  )
}
