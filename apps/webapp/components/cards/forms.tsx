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
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudRadioGroup,
  HudRadioGroupItem,
} from "@/registry/sauce/ui/hud-radio-group"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"

const plans = [
  {
    id: "starter",
    name: "Starter Plan",
    description: "Perfect for small businesses.",
    price: "$10",
  },
  {
    id: "pro",
    name: "Pro Plan",
    description: "More features and storage.",
    price: "$20",
  },
] as const

export function CardsForms() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-[12px] font-brut-bold uppercase -tracking-wide mb-0 pb-[4px]">Upgrade your subscription</HudCardTitle>
        <HudCardDescription className="text-balance text-xs font-mono tracking-[-0.03em] text-foreground-secondary">
          You are currently on the free plan. Upgrade to the pro plan to get
          access to all features.
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent>
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-3 md:flex-row">
            <div className="flex flex-1 flex-col gap-2">
              <HudLabel htmlFor="name" className="text-[11px] font-mono uppercase tracking-[-0.03em] text-primary/90">Name</HudLabel>
              <HudInput id="name" placeholder="Evil Rabbit" />
            </div>
            <div className="flex flex-1 flex-col gap-2">
              <HudLabel htmlFor="email" className="text-[11px] font-mono uppercase tracking-[-0.03em] text-primary/90">Email</HudLabel>
              <HudInput id="email" placeholder="example@acme.com" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <HudLabel htmlFor="card-number" className="text-[11px] font-mono uppercase tracking-[-0.03em] text-primary/90">Card Number</HudLabel>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-[1fr_80px_60px]">
              <HudInput
                id="card-number"
                placeholder="1234 1234 1234 1234"
                className="col-span-2 md:col-span-1"
              />
              <HudInput id="card-number-expiry" placeholder="MM/YY" className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary" />
              <HudInput id="card-number-cvc" placeholder="CVC" className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary" />
            </div>
          </div>
          <fieldset className="flex flex-col gap-3">
            <legend className="text-xs font-mono uppercase tracking-[-0.03em] text-primary/90">Plan</legend>
            <p className="text-foreground-secondary text-xs font-mono tracking-[-0.03em]">
              Select the plan that best fits your needs.
            </p>
            <HudRadioGroup
              defaultValue="starter"
              className="grid gap-3 md:grid-cols-2"
            >
              {plans.map((plan) => (
                <HudLabel
                  className="has-[[data-state=checked]]:border-primary/30 has-[[data-state=checked]]:border-dotted has-[[data-state=checked]]:bg-input/20 flex items-start gap-3 border p-3"
                  key={plan.id}
                >
                  <HudRadioGroupItem
                    value={plan.id}
                    id={plan.name}
                    className="data-[state=checked]:border-primary"
                  />
                  <div className="grid gap-1 font-normal">
                    <div className="text-[11px] font-brut-bold uppercase tracking-[-0.03em] text-primary/90">{plan.name}</div>
                    <div className="text-foreground-secondary text-[10px] leading-snug text-balance font-mono tracking-[-0.03em]">
                      {plan.description}
                    </div>
                  </div>
                </HudLabel>
              ))}
            </HudRadioGroup>
          </fieldset>
          <div className="flex flex-col gap-2">
            <HudLabel htmlFor="notes" className="text-[11px] font-mono uppercase tracking-[-0.03em] text-primary/90">Notes</HudLabel>
            <HudTextarea id="notes" placeholder="Enter notes" className="text-[10px] font-mono tracking-[-0.03em] text-foreground-secondary" />
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <HudCheckbox id="terms" />
              <HudLabel htmlFor="terms" className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">
                I agree to the terms and conditions
              </HudLabel>
            </div>
            <div className="flex items-center gap-2">
              <HudCheckbox id="newsletter" defaultChecked />
              <HudLabel htmlFor="newsletter" className="font-normal text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">
                Allow us to send you emails
              </HudLabel>
            </div>
          </div>
        </div>
      </HudCardContent>
      <HudCardFooter className="flex justify-between">
        <HudButton variant="outline" size="sm" className="text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary border border-border">
          Cancel
        </HudButton>
        <HudButton size="sm" className="text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary border border-border">Upgrade Plan</HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
