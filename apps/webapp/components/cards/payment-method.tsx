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
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudRadioGroup,
  HudRadioGroupItem,
} from "@/registry/sauce/ui/hud-radio-group"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"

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
    description: "Advanced features with more storage.",
    price: "$20",
  },
] as const

export function CardsPaymentMethod() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle>Payment Method</HudCardTitle>
        <HudCardDescription>
          Add a new payment method to your account.
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="flex flex-col gap-6">
        <div className="flex flex-col gap-3">
          <HudLabel htmlFor="name">Name</HudLabel>
          <HudInput id="name" placeholder="First Last" />
        </div>
        <fieldset className="flex flex-col gap-3">
          <legend className="text-sm font-medium">Plan</legend>
          <p className="text-muted-foreground text-sm">
            Select the plan that best fits your needs.
          </p>
          <HudRadioGroup defaultValue="starter" className="grid gap-3">
            {plans.map((plan) => (
              <HudLabel
                className="has-[[data-state=checked]]:border-ring has-[[data-state=checked]]:bg-primary/5 flex items-start gap-3  border p-3"
                key={plan.id}
              >
                <HudRadioGroupItem
                  value={plan.id}
                  id={plan.name}
                  className="data-[state=checked]:border-primary"
                />
                <div className="grid gap-1 font-normal">
                  <div className="font-medium">{plan.name}</div>
                  <div className="text-muted-foreground pr-2 text-xs leading-snug text-balance">
                    {plan.description}
                  </div>
                </div>
              </HudLabel>
            ))}
          </HudRadioGroup>
        </fieldset>
        <div className="flex flex-col gap-3">
          <HudLabel htmlFor="number">Card number</HudLabel>
          <HudInput id="number" placeholder="" />
        </div>
        <div className="grid grid-cols-3 gap-4">
          <div className="flex flex-col gap-3">
            <HudLabel htmlFor="month">Expires</HudLabel>
            <HudSelect>
              <HudSelectTrigger id="month" aria-label="Month" className="w-full">
                <HudSelectValue placeholder="Month" />
              </HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="1">January</HudSelectItem>
                <HudSelectItem value="2">February</HudSelectItem>
                <HudSelectItem value="3">March</HudSelectItem>
                <HudSelectItem value="4">April</HudSelectItem>
                <HudSelectItem value="5">May</HudSelectItem>
                <HudSelectItem value="6">June</HudSelectItem>
                <HudSelectItem value="7">July</HudSelectItem>
                <HudSelectItem value="8">August</HudSelectItem>
                <HudSelectItem value="9">September</HudSelectItem>
                <HudSelectItem value="10">October</HudSelectItem>
                <HudSelectItem value="11">November</HudSelectItem>
                <HudSelectItem value="12">December</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
          </div>
          <div className="flex flex-col gap-3">
            <HudLabel htmlFor="year">Year</HudLabel>
            <HudSelect>
              <HudSelectTrigger id="year" aria-label="Year" className="w-full">
                <HudSelectValue placeholder="Year" />
              </HudSelectTrigger>
              <HudSelectContent>
                {Array.from({ length: 10 }, (_, i) => (
                  <HudSelectItem key={i} value={`${new Date().getFullYear() + i}`}>
                    {new Date().getFullYear() + i}
                  </HudSelectItem>
                ))}
              </HudSelectContent>
            </HudSelect>
          </div>
          <div className="flex flex-col gap-3">
            <HudLabel htmlFor="cvc">CVC</HudLabel>
            <HudInput id="cvc" placeholder="CVC" />
          </div>
        </div>
      </HudCardContent>
      <HudCardFooter>
        <HudButton className="w-full">Continue</HudButton>
      </HudCardFooter>
    </HudCard>
  )
}
