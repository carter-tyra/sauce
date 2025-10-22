"use client"

import { Activity, AlertCircle, CheckCircle, Loader2, Zap } from "lucide-react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export type AiStatus = "idle" | "processing" | "online" | "error" | "offline"

export interface HudAiStatusProps {
  status: AiStatus
  label?: string
  showIcon?: boolean
  showPulse?: boolean
  size?: "sm" | "md" | "lg"
  corners?: boolean
  className?: string
}

const statusConfig = {
  idle: {
    icon: Activity,
    color: "text-hud-text-secondary",
    bgColor: "bg-hud-text-secondary/20",
    label: "Idle",
    animate: false,
  } as const,
  processing: {
    icon: Loader2,
    color: "text-hud-accent",
    bgColor: "bg-hud-accent/20",
    label: "Processing",
    animate: true,
  } as const,
  online: {
    icon: CheckCircle,
    color: "text-green-500",
    bgColor: "bg-green-500/20",
    label: "Online",
    animate: false,
  } as const,
  error: {
    icon: AlertCircle,
    color: "text-red-500",
    bgColor: "bg-red-500/20",
    label: "Error",
    animate: false,
  } as const,
  offline: {
    icon: Zap,
    color: "text-gray-500",
    bgColor: "bg-gray-500/20",
    label: "Offline",
    animate: false,
  } as const,
}

const sizeConfig = {
  sm: {
    container: "px-2 py-1 text-xs",
    icon: "h-3 w-3",
    pulse: "h-2 w-2",
  } as const,
  md: {
    container: "px-3 py-1.5 text-sm",
    icon: "h-4 w-4",
    pulse: "h-2.5 w-2.5",
  } as const,
  lg: {
    container: "px-4 py-2 text-base",
    icon: "h-5 w-5",
    pulse: "h-3 w-3",
  } as const,
}

export function HudAiStatus({
  status,
  label,
  showIcon = true,
  showPulse = true,
  size = "md",
  corners = true,
  className,
}: HudAiStatusProps) {
  const config = statusConfig[status]
  const sizeStyles = sizeConfig[size]
  const Icon = config.icon

  return (
    <div
      className={cn(
        "border-hud-border bg-hud-background relative inline-flex items-center gap-2 border font-mono tracking-wider uppercase",
        sizeStyles.container,
        className
      )}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="border-l-border border-t-border absolute top-0 left-0 h-2 w-2 border-t border-l" />
          <div className="border-r-border border-t-border absolute top-0 right-0 h-2 w-2 border-t border-r" />
          <div className="border-b-border border-l-border absolute bottom-0 left-0 h-2 w-2 border-b border-l" />
          <div className="border-b-border border-r-border absolute right-0 bottom-0 h-2 w-2 border-r border-b" />
        </>
      )}

      {/* Status Indicator */}
      {showPulse && (
        <div className="relative flex items-center justify-center">
          <div
            className={cn("rounded-full", config.bgColor, sizeStyles.pulse)}
          />
          {(status === "processing" || status === "online") && (
            <motion.div
              className={cn(
                "absolute rounded-full",
                config.bgColor,
                sizeStyles.pulse
              )}
              animate={{
                scale: [1, 2, 2],
                opacity: [0.5, 0, 0],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
                ease: "easeOut",
              }}
            />
          )}
        </div>
      )}

      {/* Icon */}
      {showIcon && (
        <Icon
          className={cn(
            sizeStyles.icon,
            config.color,
            config.animate ? "animate-spin" : ""
          )}
        />
      )}

      {/* Label */}
      <span className={cn("font-medium", config.color)}>
        {label || config.label}
      </span>
    </div>
  )
}
