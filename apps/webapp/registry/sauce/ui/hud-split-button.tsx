"use client"

import * as React from "react"
import { ChevronDown } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudButton } from "./hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "./hud-dropdown-menu"

export interface SplitButtonOption {
  label: string
  onClick: () => void
  disabled?: boolean
}

export interface HudSplitButtonProps {
  primary: string
  onPrimaryClick?: () => void
  options: SplitButtonOption[]
  variant?: "default" | "outline" | "ghost"
  size?: "default" | "sm" | "lg"
  className?: string
}

export function HudSplitButton({
  primary,
  onPrimaryClick,
  options,
  variant = "default",
  size = "default",
  className,
}: HudSplitButtonProps) {
  return (
    <div className={cn("inline-flex", className)}>
      {/* Primary Button */}
      <HudButton
        variant={variant}
        size={size}
        onClick={onPrimaryClick}
        className="rounded-r-none border-r-0"
      >
        {primary}
      </HudButton>

      {/* Dropdown Button */}
      <HudDropdownMenu>
        <HudDropdownMenuTrigger asChild>
          <HudButton
            variant={variant}
            size={size}
            className="border-foreground/20 rounded-l-none border-l px-2"
          >
            <ChevronDown className="h-4 w-4" />
          </HudButton>
        </HudDropdownMenuTrigger>
        <HudDropdownMenuContent align="end">
          {options.map((option, index) => (
            <HudDropdownMenuItem
              key={index}
              onClick={option.onClick}
              disabled={option.disabled}
            >
              {option.label}
            </HudDropdownMenuItem>
          ))}
        </HudDropdownMenuContent>
      </HudDropdownMenu>
    </div>
  )
}
