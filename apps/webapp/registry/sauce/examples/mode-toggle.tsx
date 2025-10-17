"use client"

import * as React from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

export default function ModeToggle() {
  const { setTheme } = useTheme()

  return (
    <HudDropdownMenu>
      <HudDropdownMenuTrigger asChild>
        <HudButton variant="outline" size="icon">
          <Sun className="h-[1.2rem] w-[1.2rem] scale-100 rotate-0 transition-all dark:scale-0 dark:-rotate-90" />
          <Moon className="absolute h-[1.2rem] w-[1.2rem] scale-0 rotate-90 transition-all dark:scale-100 dark:rotate-0" />
          <span className="sr-only">Toggle theme</span>
        </HudButton>
      </HudDropdownMenuTrigger>
      <HudDropdownMenuContent align="end">
        <HudDropdownMenuItem onClick={() => setTheme("light")}>
          Light
        </HudDropdownMenuItem>
        <HudDropdownMenuItem onClick={() => setTheme("dark")}>
          Dark
        </HudDropdownMenuItem>
        <HudDropdownMenuItem onClick={() => setTheme("system")}>
          System
        </HudDropdownMenuItem>
      </HudDropdownMenuContent>
    </HudDropdownMenu>
  )
}
