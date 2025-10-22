"use client"

import type React from "react"
import { motion, type Variants } from "motion/react"

import { cn } from "@/lib/utils"

export interface HudLanyardProps {
  // Header
  logo?: React.ReactNode
  date?: string

  // Main content
  mainText?: string
  mainTextSize?: "sm" | "md" | "lg" | "xl"
  subtitle?: string

  // Name section
  name: string
  title?: string

  // Footer
  footer?: string
  qrCode?: boolean

  // Styling
  variant?: "badge" | "id" | "access"
  showLanyard?: boolean
  lanyardText?: string
  className?: string

  // Animation
  animated?: boolean
  particleEffect?: boolean
}

export function HudLanyard({
  logo,
  date,
  mainText,
  mainTextSize = "xl",
  subtitle,
  name,
  title,
  footer,
  qrCode = false,
  showLanyard = true,
  lanyardText = "SAUCEUI",
  className,
  animated = true,
  particleEffect = false,
}: HudLanyardProps) {
  const cardVariants = {
    initial: { opacity: 0, y: 20, rotateX: -10 },
    animate: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
    hover: {
      y: -5,
      rotateX: 5,
      transition: { duration: 0.3 },
    },
  }

  const lanyardVariants = {
    initial: { opacity: 0, y: -20 },
    animate: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.4, delay: 0.2 },
    },
  }

  const particleVariants = {
    animate: {
      scale: [1, 1.2, 1],
      opacity: [0.5, 1, 0.5],
      transition: {
        duration: 2,
        repeat: Number.POSITIVE_INFINITY,
        ease: "easeInOut",
      },
    },
  }

  const mainTextSizes = {
    sm: "text-4xl",
    md: "text-6xl",
    lg: "text-8xl",
    xl: "text-9xl",
  }

  return (
    <div className={cn("flex flex-col items-center", className)}>
      {/* Lanyard Strap */}
      {showLanyard && (
        <motion.div
          variants={animated ? lanyardVariants : undefined}
          initial={animated ? "initial" : undefined}
          animate={animated ? "animate" : undefined}
          className="relative mb-4"
        >
          {/* Lanyard fabric */}
          <div className="relative h-24 w-12 overflow-hidden rounded-sm bg-gradient-to-b from-zinc-800 to-zinc-900">
            {/* Stitching effect */}
            <div className="absolute inset-0 border-r border-l border-zinc-700/50" />

            {/* Text on lanyard */}
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="rotate-180 font-mono text-[8px] tracking-widest text-white/70 [writing-mode:vertical-lr]">
                {lanyardText}
              </span>
            </div>
          </div>

          {/* Metal ring */}
          <div className="absolute -bottom-2 left-1/2 h-8 w-8 -translate-x-1/2 rounded-full border-2 border-zinc-600 bg-gradient-to-br from-zinc-700 to-zinc-800 shadow-lg">
            <div className="absolute inset-1 rounded-full border border-zinc-500/50" />
          </div>

          {/* Clip attachment */}
          <div className="absolute -bottom-6 left-1/2 h-6 w-4 -translate-x-1/2 rounded-b-sm border border-zinc-700 bg-zinc-800">
            <div className="absolute top-1 left-1/2 h-3 w-1 -translate-x-1/2 rounded-full bg-zinc-600" />
          </div>
        </motion.div>
      )}

      {/* Badge Card */}
      <motion.div
        variants={animated ? (cardVariants as Variants) : undefined}
        initial={animated ? "initial" : undefined}
        animate={animated ? "animate" : undefined}
        whileHover={animated ? "hover" : undefined}
        className="relative h-[28rem] w-80 overflow-hidden rounded-lg bg-gradient-to-br from-zinc-900 to-black"
        style={{ perspective: 1000 }}
      >
        {/* Corner brackets */}
        <div className="absolute top-2 left-2 h-4 w-4 border-t-2 border-l-2 border-white/30" />
        <div className="absolute top-2 right-2 h-4 w-4 border-t-2 border-r-2 border-white/30" />
        <div className="absolute bottom-2 left-2 h-4 w-4 border-b-2 border-l-2 border-white/30" />
        <div className="absolute right-2 bottom-2 h-4 w-4 border-r-2 border-b-2 border-white/30" />

        {/* Scanline effect */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(0deg,transparent_50%,rgba(255,255,255,0.02)_50%)] bg-[length:100%_4px]" />

        {/* Content */}
        <div className="relative flex h-full flex-col p-6">
          {/* Header */}
          <div className="mb-8 flex items-start justify-between">
            <div className="text-white">{logo}</div>
            {date && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="font-mono text-xs tracking-wider text-white/70"
              >
                {date}
              </motion.div>
            )}
          </div>

          {/* Main Content */}
          <div className="relative flex flex-1 flex-col items-center justify-center">
            {mainText && (
              <div className="relative">
                <motion.h2
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className={cn(
                    "leading-none font-bold tracking-tight text-white",
                    mainTextSizes[mainTextSize]
                  )}
                  style={{ fontFamily: "var(--font-geist-sans)" }}
                >
                  {mainText}
                </motion.h2>

                {/* Particle effect */}
                {particleEffect && (
                  <motion.div
                    variants={particleVariants as Variants}
                    animate="animate"
                    className="absolute top-1/2 -right-8 h-16 w-16 -translate-y-1/2"
                  >
                    <svg viewBox="0 0 100 100" className="h-full w-full">
                      {Array.from({ length: 30 }).map((_, i) => {
                        const angle = (i / 30) * Math.PI * 2
                        const radius = 20 + Math.random() * 20
                        const x = 50 + Math.cos(angle) * radius
                        const y = 50 + Math.sin(angle) * radius
                        const size = 1 + Math.random() * 2
                        return (
                          <circle
                            key={i}
                            cx={x}
                            cy={y}
                            r={size}
                            fill="white"
                            opacity={0.3 + Math.random() * 0.4}
                          />
                        )
                      })}
                    </svg>
                  </motion.div>
                )}
              </div>
            )}

            {subtitle && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-4 font-mono text-sm tracking-wider text-white/60"
              >
                {subtitle}
              </motion.p>
            )}
          </div>

          {/* Name Section */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="mb-6"
          >
            <h3
              className="mb-1 text-2xl font-bold text-white"
              style={{ fontFamily: "var(--font-geist-sans)" }}
            >
              {name}
            </h3>
            {title && (
              <p className="font-mono text-xs tracking-widest text-white/70 uppercase">
                {title}
              </p>
            )}
          </motion.div>

          {/* Footer */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-end justify-between"
          >
            {footer && (
              <div className="font-mono text-xs tracking-wider text-white/60">
                {footer}
              </div>
            )}
            {qrCode && (
              <div className="flex h-12 w-12 items-center justify-center rounded-sm bg-white/90">
                <div className="h-10 w-10 rounded-sm bg-black/10" />
              </div>
            )}
          </motion.div>
        </div>

        {/* Glow effect on hover */}
        <motion.div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/5 to-transparent opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </div>
  )
}
