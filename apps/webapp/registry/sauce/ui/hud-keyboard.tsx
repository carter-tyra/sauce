"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface KeyConfig {
  label: string
  subLabel?: string
  icon?: React.ReactNode
  width?: number // 1 = standard, 1.5 = tab/caps, 2 = enter/shift, etc.
  variant?: "default" | "modifier" | "function" | "accent"
  action?: () => void
}

export interface HudKeyboardProps {
  layout?: "full" | "tenkeyless" | "compact"
  onKeyPress?: (key: string) => void
  showCorners?: boolean
  glowOnHover?: boolean
  className?: string
  customKeys?: KeyConfig[][]
}

const defaultFullLayout: KeyConfig[][] = [
  // Function row
  [
    { label: "esc", width: 1, variant: "modifier" },
    { label: "F1", width: 1, variant: "function" },
    { label: "F2", width: 1, variant: "function" },
    { label: "F3", width: 1, variant: "function" },
    { label: "F4", width: 1, variant: "function" },
    { label: "F5", width: 1, variant: "function" },
    { label: "F6", width: 1, variant: "function" },
    { label: "F7", width: 1, variant: "function" },
    { label: "F8", width: 1, variant: "function" },
    { label: "F9", width: 1, variant: "function" },
    { label: "F10", width: 1, variant: "function" },
    { label: "F11", width: 1, variant: "function" },
    { label: "F12", width: 1, variant: "function" },
    { label: "del", width: 1, variant: "accent" },
  ],
  // Number row
  [
    { label: "`", subLabel: "~", width: 1 },
    { label: "1", subLabel: "!", width: 1 },
    { label: "2", subLabel: "@", width: 1 },
    { label: "3", subLabel: "#", width: 1 },
    { label: "4", subLabel: "$", width: 1 },
    { label: "5", subLabel: "%", width: 1 },
    { label: "6", subLabel: "^", width: 1 },
    { label: "7", subLabel: "&", width: 1 },
    { label: "8", subLabel: "*", width: 1 },
    { label: "9", subLabel: "(", width: 1 },
    { label: "0", subLabel: ")", width: 1 },
    { label: "-", subLabel: "_", width: 1 },
    { label: "=", subLabel: "+", width: 1 },
    { label: "delete", width: 1.5, variant: "modifier" },
  ],
  // QWERTY row
  [
    { label: "tab", width: 1.5, variant: "modifier" },
    { label: "Q", width: 1 },
    { label: "W", width: 1 },
    { label: "E", width: 1 },
    { label: "R", width: 1 },
    { label: "T", width: 1 },
    { label: "Y", width: 1 },
    { label: "U", width: 1 },
    { label: "I", width: 1 },
    { label: "O", width: 1 },
    { label: "P", width: 1 },
    { label: "[", subLabel: "{", width: 1 },
    { label: "]", subLabel: "}", width: 1 },
    { label: "\\", subLabel: "|", width: 1.5 },
  ],
  // ASDF row
  [
    { label: "caps", width: 1.75, variant: "modifier" },
    { label: "A", width: 1 },
    { label: "S", width: 1 },
    { label: "D", width: 1 },
    { label: "F", width: 1 },
    { label: "G", width: 1 },
    { label: "H", width: 1 },
    { label: "J", width: 1 },
    { label: "K", width: 1 },
    { label: "L", width: 1 },
    { label: ";", subLabel: ":", width: 1 },
    { label: "'", subLabel: '"', width: 1 },
    { label: "return", width: 2.25, variant: "modifier" },
  ],
  // ZXCV row
  [
    { label: "shift", width: 2.25, variant: "modifier" },
    { label: "Z", width: 1 },
    { label: "X", width: 1 },
    { label: "C", width: 1 },
    { label: "V", width: 1 },
    { label: "B", width: 1 },
    { label: "N", width: 1 },
    { label: "M", width: 1 },
    { label: ",", subLabel: "<", width: 1 },
    { label: ".", subLabel: ">", width: 1 },
    { label: "/", subLabel: "?", width: 1 },
    { label: "shift", width: 2.75, variant: "modifier" },
  ],
  // Bottom row
  [
    { label: "fn", width: 1.25, variant: "modifier" },
    { label: "ctrl", width: 1.25, variant: "modifier" },
    { label: "alt", width: 1.25, variant: "modifier" },
    { label: "cmd", width: 1.25, variant: "modifier" },
    { label: "space", width: 6.25 },
    { label: "cmd", width: 1.25, variant: "modifier" },
    { label: "alt", width: 1.25, variant: "modifier" },
    { label: "←", width: 1 },
    { label: "↑", width: 1 },
    { label: "↓", width: 1 },
    { label: "→", width: 1 },
  ],
]

const HudKey: React.FC<{
  config: KeyConfig
  onPress?: (key: string) => void
  showCorners?: boolean
  glowOnHover?: boolean
}> = ({ config, onPress, showCorners = true, glowOnHover = true }) => {
  const [isPressed, setIsPressed] = useState(false)

  const handlePress = () => {
    setIsPressed(true)
    setTimeout(() => setIsPressed(false), 150)
    if (config.action) {
      config.action()
    }
    if (onPress) {
      onPress(config.label)
    }
  }

  const keyWidth = `${config.width || 1}rem`
  const baseWidth = 3.5 // rem

  return (
    <motion.button
      onClick={handlePress}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          handlePress()
        }
      }}
      whileHover={glowOnHover ? { scale: 1.02 } : {}}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "relative flex flex-col items-center justify-center",
        "h-14 rounded-md",
        "border border-white/20 bg-black/80",
        "font-mono tracking-wider text-white uppercase",
        "transition-all duration-200",
        "focus:ring-2 focus:ring-white/50 focus:outline-none",
        glowOnHover &&
          "hover:border-white/40 hover:shadow-[0_0_10px_rgba(255,255,255,0.3)]",
        isPressed &&
          "border-white/60 bg-white/10 shadow-[0_0_15px_rgba(255,255,255,0.5)]",
        config.variant === "modifier" && "text-xs",
        config.variant === "function" && "text-xs",
        config.variant === "accent" &&
          "border-red-500/50 bg-red-900/50 hover:border-red-500/70"
      )}
      style={{ width: `${baseWidth * (config.width || 1)}rem` }}
      aria-label={config.label}
    >
      {/* Corner brackets */}
      {showCorners && (
        <>
          <div className="absolute top-0 left-0 h-2 w-2 border-t border-l border-white/40" />
          <div className="absolute top-0 right-0 h-2 w-2 border-t border-r border-white/40" />
          <div className="absolute bottom-0 left-0 h-2 w-2 border-b border-l border-white/40" />
          <div className="absolute right-0 bottom-0 h-2 w-2 border-r border-b border-white/40" />
        </>
      )}

      {/* Key content */}
      <div className="flex flex-col items-center justify-center gap-0.5">
        {config.subLabel && (
          <span className="text-[10px] text-white/60">{config.subLabel}</span>
        )}
        {config.icon ? (
          <div className="h-4 w-4">{config.icon}</div>
        ) : (
          <span
            className={cn(
              config.width && config.width > 1.5 ? "text-xs" : "text-sm"
            )}
          >
            {config.label}
          </span>
        )}
      </div>

      {/* Glow effect on press */}
      {isPressed && (
        <motion.div
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.3 }}
          className="absolute inset-0 rounded-md border-2 border-white/50"
        />
      )}
    </motion.button>
  )
}

export const HudKeyboard: React.FC<HudKeyboardProps> = ({
  layout = "full",
  onKeyPress,
  showCorners = true,
  glowOnHover = true,
  className,
  customKeys,
}) => {
  const keyLayout = customKeys || defaultFullLayout

  return (
    <div
      className={cn(
        "relative inline-block rounded-lg p-6",
        "bg-gradient-to-br from-black via-gray-900 to-black",
        "border border-white/20",
        className
      )}
    >
      {/* Outer corner brackets */}
      <div className="absolute top-0 left-0 h-6 w-6 border-t-2 border-l-2 border-white/40" />
      <div className="absolute top-0 right-0 h-6 w-6 border-t-2 border-r-2 border-white/40" />
      <div className="absolute bottom-0 left-0 h-6 w-6 border-b-2 border-l-2 border-white/40" />
      <div className="absolute right-0 bottom-0 h-6 w-6 border-r-2 border-b-2 border-white/40" />

      {/* Keyboard layout */}
      <div className="flex flex-col gap-2">
        {keyLayout.map((row, rowIndex) => (
          <div key={rowIndex} className="flex gap-2">
            {row.map((key, keyIndex) => (
              <HudKey
                key={`${rowIndex}-${keyIndex}`}
                config={key}
                onPress={onKeyPress}
                showCorners={showCorners}
                glowOnHover={glowOnHover}
              />
            ))}
          </div>
        ))}
      </div>

      {/* Scanline effect */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-lg">
        <div className="animate-scan absolute inset-0 bg-gradient-to-b from-transparent via-white/[0.02] to-transparent" />
      </div>
    </div>
  )
}
