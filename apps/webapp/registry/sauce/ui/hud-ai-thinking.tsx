"use client"
import { motion } from "motion/react"
import { cn } from "@/lib/utils"
import { Brain, Cpu, Sparkles } from "lucide-react"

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
        "relative inline-flex items-center gap-3 border border-hud-border bg-hud-background font-mono",
        glow && "shadow-[0_0_15px_rgba(0,255,255,0.3)]",
        sizeClasses[size],
        className,
      )}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="absolute left-0 top-0 h-3 w-3 border-l-2 border-t-2 border-hud-accent" />
          <div className="absolute right-0 top-0 h-3 w-3 border-r-2 border-t-2 border-hud-accent" />
          <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-hud-accent" />
          <div className="absolute bottom-0 right-0 h-3 w-3 border-b-2 border-r-2 border-hud-accent" />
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
          <Icon className="h-5 w-5 text-hud-accent" />
        </motion.div>
      )}

      {/* Message */}
      <span className="text-hud-text">{message}</span>

      {/* Animation Variants */}
      <div className="flex items-center gap-1">
        {variant === "dots" && (
          <>
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                className="h-2 w-2 rounded-full bg-hud-accent"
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
                className="w-1 rounded-full bg-hud-accent"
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
              className="absolute inset-0 rounded-full bg-hud-accent"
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
              <div className="h-2 w-2 rounded-full bg-hud-accent" />
            </div>
          </div>
        )}

        {variant === "scan" && (
          <div className="relative h-4 w-16 overflow-hidden rounded border border-hud-border">
            <motion.div
              className="absolute inset-y-0 w-1 bg-hud-accent shadow-[0_0_10px_rgba(0,255,255,0.8)]"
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
