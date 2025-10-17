"use client"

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
]

const SCALED_THEMES = [
  {
    name: "Default",
    value: "default-scaled",
  },
  {
    name: "Blue",
    value: "blue-scaled",
  },
]

const MONO_THEMES = [
  {
    name: "Mono",
    value: "mono-scaled",
  },
]

export function ThemeSelector() {
  const { activeTheme, setActiveTheme } = useThemeConfig()

  return (
    <div className="flex items-center gap-2">
      <HudLabel htmlFor="theme-selector" className="sr-only">
        Theme
      </HudLabel>
      <HudSelect value={activeTheme} onValueChange={setActiveTheme}>
        <HudSelectTrigger
          id="theme-selector"
          size="sm"
          className="justify-start *:data-[slot=select-value]:w-12"
        >
          <span className="text-muted-foreground hidden sm:block text-[11px] font-mono uppercase tracking-[-0.03em]">
            Select a theme:
          </span>
          <span className="text-muted-foreground block sm:hidden text-[11px] font-mono uppercase tracking-[-0.03em]">Theme</span>
          <HudSelectValue placeholder="Select a theme" />
        </HudSelectTrigger>
        <HudSelectContent align="end">
          <HudSelectGroup>
            <HudSelectLabel className="text-[11px] font-mono uppercase tracking-[-0.03em]">Default</HudSelectLabel>
            {DEFAULT_THEMES.map((theme) => (
              <HudSelectItem key={theme.name} value={theme.value} className="text-[11px] font-mono uppercase tracking-[-0.03em]">
                {theme.name}
              </HudSelectItem>
            ))}
          </HudSelectGroup>
          <HudSelectSeparator />
          <HudSelectGroup>
            <HudSelectLabel className="text-[11px] font-mono uppercase tracking-[-0.03em]">Scaled</HudSelectLabel>
            {SCALED_THEMES.map((theme) => (
              <HudSelectItem key={theme.name} value={theme.value} className="text-[11px] font-mono uppercase tracking-[-0.03em]">
                {theme.name}
              </HudSelectItem>
            ))}
          </HudSelectGroup>
          <HudSelectGroup>
            <HudSelectLabel className="text-[11px] font-mono uppercase tracking-[-0.03em]">Monospaced</HudSelectLabel>
            {MONO_THEMES.map((theme) => (
              <HudSelectItem key={theme.name} value={theme.value} className="text-[11px] font-mono uppercase tracking-[-0.03em]">
                {theme.name}
              </HudSelectItem>
            ))}
          </HudSelectGroup>
        </HudSelectContent>
      </HudSelect>
    </div>
  )
}