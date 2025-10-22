"use client"

import * as React from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface HudCalloutProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?:
    | "line"
    | "box"
    | "banner"
    | "data"
    | "circular"
    | "progress"
    | "pointer"
  position?: "top" | "right" | "bottom" | "left"
  lineLength?: number
  label?: string
  sublabel?: string
  value?: string | number
  icon?: React.ReactNode
  showNode?: boolean
  showGlow?: boolean
  lineStyle?: "solid" | "dotted" | "dashed"
  progress?: number
  pattern?: "none" | "stripes" | "dots" | "grid"
  size?: "sm" | "md" | "lg"
}

const HudCallout = React.forwardRef<HTMLDivElement, HudCalloutProps>(
  (
    {
      className,
      variant = "line",
      position = "right",
      lineLength = 100,
      label,
      sublabel,
      value,
      icon,
      showNode = true,
      showGlow = true,
      lineStyle = "solid",
      progress = 0,
      pattern = "none",
      size = "md",
      children,
      ...props
    },
    ref
  ) => {
    const sizeClasses = {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    }

    const lineStyleClasses = {
      solid: "",
      dotted: "stroke-dasharray-2",
      dashed: "stroke-dasharray-4",
    }

    // Line variant - simple line with label
    if (variant === "line") {
      return (
        <motion.div
          ref={ref}
          className={cn("relative inline-flex items-center gap-2", className)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          {...props}
        >
          {showNode && (
            <motion.div
              className={cn(
                "h-2 w-2 rounded-full border border-white bg-black",
                showGlow && "shadow-[0_0_8px_rgba(255,255,255,0.6)]"
              )}
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            />
          )}
          <svg width={lineLength} height="2" className="overflow-visible">
            <motion.line
              x1="0"
              y1="1"
              x2={lineLength}
              y2="1"
              stroke="white"
              strokeWidth="1"
              className={lineStyleClasses[lineStyle]}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div
            className={cn(
              "font-mono tracking-wider text-white uppercase",
              sizeClasses[size]
            )}
          >
            {label}
            {sublabel && (
              <div className="mt-0.5 text-xs text-white/60">{sublabel}</div>
            )}
          </div>
        </motion.div>
      )
    }

    // Box variant - rectangular box with corner brackets
    if (variant === "box") {
      return (
        <motion.div
          ref={ref}
          className={cn("relative inline-block", className)}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          {...props}
        >
          <div
            className={cn(
              "relative border border-white bg-black px-4 py-2",
              showGlow && "shadow-[0_0_12px_rgba(255,255,255,0.3)]"
            )}
          >
            {/* Corner brackets */}
            <div className="absolute top-0 left-0 h-3 w-3 border-t-2 border-l-2 border-white" />
            <div className="absolute top-0 right-0 h-3 w-3 border-t-2 border-r-2 border-white" />
            <div className="absolute bottom-0 left-0 h-3 w-3 border-b-2 border-l-2 border-white" />
            <div className="absolute right-0 bottom-0 h-3 w-3 border-r-2 border-b-2 border-white" />

            <div
              className={cn(
                "font-mono tracking-wider text-white uppercase",
                sizeClasses[size]
              )}
            >
              {icon && <div className="mb-1">{icon}</div>}
              {label}
              {value && <div className="mt-1 text-lg font-bold">{value}</div>}
              {sublabel && (
                <div className="mt-1 text-xs text-white/60">{sublabel}</div>
              )}
              {children}
            </div>
          </div>
        </motion.div>
      )
    }

    // Banner variant - angled banner style
    if (variant === "banner") {
      return (
        <motion.div
          ref={ref}
          className={cn("relative inline-block", className)}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          {...props}
        >
          <div
            className={cn(
              "relative border border-white bg-black px-6 py-2",
              showGlow && "shadow-[0_0_12px_rgba(255,255,255,0.3)]"
            )}
            style={{
              clipPath: "polygon(0 0, calc(100% - 20px) 0, 100% 100%, 0 100%)",
            }}
          >
            {pattern === "stripes" && (
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(45deg, white 0, white 2px, transparent 2px, transparent 8px)",
                }}
              />
            )}
            <div
              className={cn(
                "relative z-10 font-mono tracking-wider text-white uppercase",
                sizeClasses[size]
              )}
            >
              {label}
              {value && <span className="ml-3 font-bold">{value}</span>}
            </div>
          </div>
        </motion.div>
      )
    }

    // Data variant - data panel with content area
    if (variant === "data") {
      return (
        <motion.div
          ref={ref}
          className={cn("relative inline-block", className)}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          {...props}
        >
          <div
            className={cn(
              "relative border border-white bg-black",
              showGlow && "shadow-[0_0_12px_rgba(255,255,255,0.3)]"
            )}
          >
            {/* Header with stripes */}
            <div className="relative overflow-hidden border-b border-white px-3 py-1">
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, white 0, white 2px, transparent 2px, transparent 6px)",
                }}
              />
              <div
                className={cn(
                  "relative z-10 font-mono tracking-wider text-white uppercase",
                  sizeClasses[size]
                )}
              >
                {label}
              </div>
            </div>

            {/* Content area */}
            <div className="p-3">
              {pattern === "grid" && (
                <div
                  className="absolute inset-0 opacity-10"
                  style={{
                    backgroundImage:
                      "linear-gradient(white 1px, transparent 1px), linear-gradient(90deg, white 1px, transparent 1px)",
                    backgroundSize: "10px 10px",
                  }}
                />
              )}
              <div className="relative z-10 space-y-1 font-mono text-xs text-white">
                {children || (
                  <>
                    <div>STATUS: ACTIVE</div>
                    <div>
                      ID:{" "}
                      {Math.random().toString(36).substr(2, 9).toUpperCase()}
                    </div>
                    <div>TIME: {new Date().toLocaleTimeString()}</div>
                  </>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )
    }

    // Circular variant - circular indicator
    if (variant === "circular") {
      return (
        <motion.div
          ref={ref}
          className={cn("relative inline-flex items-center gap-4", className)}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          {...props}
        >
          <div className="relative">
            <svg width="80" height="80" className="overflow-visible">
              {/* Outer dotted circle */}
              <motion.circle
                cx="40"
                cy="40"
                r="35"
                fill="none"
                stroke="white"
                strokeWidth="1"
                strokeDasharray="2 4"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{
                  duration: 20,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "linear",
                }}
              />
              {/* Inner circle with pattern */}
              <circle
                cx="40"
                cy="40"
                r="25"
                fill="black"
                stroke="white"
                strokeWidth="1"
              />
              {pattern === "stripes" && (
                <defs>
                  <pattern
                    id="stripePattern"
                    patternUnits="userSpaceOnUse"
                    width="8"
                    height="8"
                    patternTransform="rotate(45)"
                  >
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="8"
                      stroke="white"
                      strokeWidth="2"
                      opacity="0.3"
                    />
                  </pattern>
                </defs>
              )}
              {pattern === "stripes" && (
                <circle cx="40" cy="40" r="25" fill="url(#stripePattern)" />
              )}
            </svg>
            {showGlow && (
              <div className="absolute inset-0 rounded-full bg-white/20 blur-md" />
            )}
          </div>
          <div
            className={cn(
              "font-mono tracking-wider text-white uppercase",
              sizeClasses[size]
            )}
          >
            {label}
            {sublabel && (
              <div className="mt-1 text-xs text-white/60">{sublabel}</div>
            )}
          </div>
        </motion.div>
      )
    }

    // Progress variant - progress bar style
    if (variant === "progress") {
      return (
        <motion.div
          ref={ref}
          className={cn("relative inline-block w-full max-w-xs", className)}
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.5 }}
          {...props}
        >
          <div className="space-y-2">
            {label && (
              <div
                className={cn(
                  "flex justify-between font-mono tracking-wider text-white uppercase",
                  sizeClasses[size]
                )}
              >
                <span>{label}</span>
                <span>{progress}%</span>
              </div>
            )}
            <div className="relative h-2 overflow-hidden border border-white bg-black">
              {/* Striped pattern background */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(-45deg, white 0, white 2px, transparent 2px, transparent 8px)",
                }}
              />
              {/* Progress fill */}
              <motion.div
                className={cn(
                  "absolute inset-y-0 left-0 bg-white",
                  showGlow && "shadow-[0_0_8px_rgba(255,255,255,0.8)]"
                )}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            </div>
          </div>
        </motion.div>
      )
    }

    // Pointer variant - pointer with connecting line
    if (variant === "pointer") {
      const isVertical = position === "top" || position === "bottom"
      const lineProps = isVertical
        ? { x1: lineLength / 2, y1: 0, x2: lineLength / 2, y2: lineLength }
        : { x1: 0, y1: lineLength / 2, x2: lineLength, y2: lineLength / 2 }

      return (
        <motion.div
          ref={ref}
          className={cn(
            "relative inline-flex",
            isVertical ? "flex-col items-center" : "items-center gap-2",
            className
          )}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          {...props}
        >
          {position === "bottom" || position === "right" ? (
            <>
              <div
                className={cn(
                  "font-mono tracking-wider text-white uppercase",
                  sizeClasses[size]
                )}
              >
                {label}
              </div>
              <svg
                width={isVertical ? lineLength : lineLength}
                height={isVertical ? lineLength : lineLength}
                className="overflow-visible"
              >
                <motion.line
                  {...lineProps}
                  stroke="white"
                  strokeWidth="1"
                  className={lineStyleClasses[lineStyle]}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </svg>
              {showNode && (
                <motion.div
                  className={cn(
                    "h-2 w-2 rounded-full border border-white bg-black",
                    showGlow && "shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                  )}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              )}
            </>
          ) : (
            <>
              {showNode && (
                <motion.div
                  className={cn(
                    "h-2 w-2 rounded-full border border-white bg-black",
                    showGlow && "shadow-[0_0_8px_rgba(255,255,255,0.6)]"
                  )}
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                />
              )}
              <svg
                width={isVertical ? lineLength : lineLength}
                height={isVertical ? lineLength : lineLength}
                className="overflow-visible"
              >
                <motion.line
                  {...lineProps}
                  stroke="white"
                  strokeWidth="1"
                  className={lineStyleClasses[lineStyle]}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              </svg>
              <div
                className={cn(
                  "font-mono tracking-wider text-white uppercase",
                  sizeClasses[size]
                )}
              >
                {label}
              </div>
            </>
          )}
        </motion.div>
      )
    }

    return null
  }
)

HudCallout.displayName = "HudCallout"

export { HudCallout }
