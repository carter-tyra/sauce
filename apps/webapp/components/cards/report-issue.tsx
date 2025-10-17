"use client"

import * as React from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

export function CardsReportIssue() {
  const id = React.useId()

  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Report an issue</HudCardTitle>
        <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">
          What area are you having problems with?
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-3">
            <HudLabel htmlFor={`area-${id}`} className="text-[12px] font-brut-bold uppercase -tracking-wide">Area</HudLabel>
            <HudSelect defaultValue="billing">
              <HudSelectTrigger
                id={`area-${id}`}
                aria-label="Area"
                className="w-full font-mono tracking-[-0.03em] text-foreground-secondary"
              >
                <HudSelectValue placeholder="Select" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="team" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Team</HudSelectItem>
                <HudSelectItem value="billing" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Billing</HudSelectItem>
                <HudSelectItem value="account" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Account</HudSelectItem>
                <HudSelectItem value="deployments" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Deployments</HudSelectItem>
                <HudSelectItem value="support" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Support</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
          </div>
          <div className="flex flex-col gap-3">
            <HudLabel htmlFor={`security-level-${id}`} className="text-[12px] font-brut-bold uppercase tracking-[-0.03em] text-primary/90">Security Level</HudLabel>
            <HudSelect defaultValue="2">
              <HudSelectTrigger
                id={`security-level-${id}`}
                className="w-full [&_span]:!block [&_span]:truncate font-mono tracking-[-0.03em] text-foreground-secondary"
                aria-label="Security Level"
              >
                <HudSelectValue placeholder="Select level" className="font-mono tracking-[-0.03em] text-foreground-secondary" />
              </HudSelectTrigger>
              <HudSelectContent className="space-y-2">
                <HudSelectItem value="1" className="font-mono tracking-[-0.03em] text-xs">Severity 1 (Highest)</HudSelectItem>
                <HudSelectItem value="2" className="font-mono tracking-[-0.03em] text-xs">Severity 2</HudSelectItem>
                <HudSelectItem value="3" className="font-mono tracking-[-0.03em] text-xs">Severity 3</HudSelectItem>
                <HudSelectItem value="4" className="font-mono tracking-[-0.03em] text-xs">Severity 4 (Lowest)</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
          </div>
        </div>
        <div className="flex flex-col gap-3">
          <HudLabel htmlFor={`subject-${id}`} className="text-[12px] font-brut-bold uppercase tracking-[-0.03em] text-primary/90">Subject</HudLabel>
          <HudInput id={`subject-${id}`} placeholder="I need help with..." className="text-[10px] font-mono tracking-[-0.03em] text-foreground-secondary" />
        </div>
        <div className="flex flex-col gap-3">
          <HudLabel htmlFor={`description-${id}`} className="text-[12px] font-brut-bold uppercase tracking-[-0.03em] text-primary/90">Description</HudLabel>
          <HudTextarea
            id={`description-${id}`}
            placeholder="Please include all information relevant to your issue."
            className="min-h-28 text-[10px] font-mono tracking-[-0.03em] text-foreground-secondary"
          />
        </div>
      </HudCardContent>
      <HudCardFooter className="justify-end gap-2">
        <HudButton variant="ghost" size="sm" className="text-[11px] font-mono uppercase tracking-[-0.03em]">
          Cancel
        </HudButton>
        <HudButton size="sm" className="text-[11px] font-mono uppercase tracking-[-0.03em]">Submit</HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
