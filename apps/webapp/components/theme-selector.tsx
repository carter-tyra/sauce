"use client"

import { cn } from "@/lib/utils"
import { useThemeConfig } from "@/components/active-theme"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSelect,
  HudSelectContent,
  HudSelectGroup,
  HudSelectItem,
  HudSelectLabel,
  HudSelectSeparator,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

const DEFAULT_THEMES = [
  {
    name: "Default",
    value: "default",
  },
  {
    name: "Scaled",
    value: "scaled",
  },
  {
    name: "Mono",
    value: "mono",
  },
]

const COLOR_THEMES = [
  {
    name: "Blue",
    value: "blue",
  },
  {
    name: "Green",
    value: "green",
  },
  {
    name: "Amber",
    value: "amber",
  },
  {
    name: "Rose",
    value: "rose",
  },
  {
    name: "Purple",
    value: "purple",
  },
  {
    name: "Orange",
    value: "orange",
  },
  {
    name: "Teal",
    value: "teal",
  },
]

export function ThemeSelector({ className }: React.ComponentProps<"div">) {
  const { activeTheme, setActiveTheme } = useThemeConfig()

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <HudLabel htmlFor="theme-selector" className="sr-only text-xs font-mono uppercase tracking-[-0.03em]">
        Theme
      </HudLabel>
      <HudSelect value={activeTheme} onValueChange={setActiveTheme}>
        <HudSelectTrigger
          id="theme-selector"
          size="sm"
          className="bg-secondary text-secondary-foreground border border-border justify-start shadow-none *:data-[slot=select-value]:w-12 text-xs font-mono uppercase tracking-[-0.03em]"
        >
          <span className="text-xs font-mono uppercase tracking-[-0.03em] text-foreground-secondary">Theme:</span>
          <HudSelectValue placeholder="Select a theme" className="text-xs font-mono uppercase tracking-[-0.03em] text-foreground-secondary" />
        </HudSelectTrigger>
        <HudSelectContent align="end">
          <HudSelectGroup>
            {DEFAULT_THEMES.map((theme) => (
              <HudSelectItem
                key={theme.name}
                value={theme.value}
                className="data-[state=checked]:opacity-50 text-xs font-mono uppercase tracking-[-0.03em] text-foreground-secondary"
              >
                {theme.name}
              </HudSelectItem>
            ))}
          </HudSelectGroup>
          <HudSelectSeparator />
          <HudSelectGroup>
            <HudSelectLabel className="text-xs font-mono uppercase tracking-[-0.03em] text-foreground-secondary">Colors</HudSelectLabel>
            {COLOR_THEMES.map((theme) => (
              <HudSelectItem
                key={theme.name}
                value={theme.value}
                className="data-[state=checked]:opacity-50 text-xs font-mono uppercase tracking-[-0.03em] text-foreground-secondary"
              >
                {theme.name}
              </HudSelectItem>
            ))}
          </HudSelectGroup>
        </HudSelectContent>
      </HudSelect>
    </div>
  )
}