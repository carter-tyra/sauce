"use client"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

export function CardsCookieSettings() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Cookie Settings</HudCardTitle>
        <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">Manage your cookie settings here.</HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="grid gap-6">
        <div className="flex items-center justify-between gap-4">
          <HudLabel htmlFor="necessary" className="flex flex-col items-start">
            <span className="text-[12px] font-brut-bold uppercase -tracking-wide">Strictly Necessary</span>
            <span className="text-muted-foreground leading-snug font-normal text-[10px] font-mono tracking-[-0.03em]">
              These cookies are essential in order to use the website and use
              its features.
            </span>
          </HudLabel>
          <HudSwitch id="necessary" defaultChecked aria-label="Necessary" className="border border-border" />
        </div>
        <div className="flex items-center justify-between gap-4">
          <HudLabel htmlFor="functional" className="flex flex-col items-start">
            <span className="text-[12px] font-brut-bold uppercase -tracking-wide">Functional Cookies</span>
            <span className="text-muted-foreground leading-snug font-normal text-[10px] font-mono tracking-[-0.03em]">
              These cookies allow the website to provide personalized
              functionality.
            </span>
          </HudLabel>
          <HudSwitch id="functional" aria-label="Functional" className="border border-border" />
        </div>
      </HudCardContent>
      <HudCardFooter>
        <HudButton variant="outline" className="w-full text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary">
          Save preferences
        </HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
