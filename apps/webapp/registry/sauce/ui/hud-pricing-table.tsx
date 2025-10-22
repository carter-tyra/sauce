"use client"

import * as React from "react"
import { Check, X } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudBadge } from "./hud-badge"
import { HudButton } from "./hud-button"

export interface PricingFeature {
  name: string
  included?: boolean | string
  tooltip?: string
}

export interface PricingPlan {
  name: string
  description?: string
  price: {
    amount: number | string
    currency?: string
    period?: string
  }
  badge?: string
  features: PricingFeature[]
  cta: {
    label: string
    onClick?: () => void
    href?: string
  }
  highlighted?: boolean
}

export interface HudPricingTableProps {
  plans: PricingPlan[]
  columns?: 2 | 3 | 4
  className?: string
}

export function HudPricingTable({
  plans,
  columns = 3,
  className,
}: HudPricingTableProps) {
  const gridCols = {
    2: "md:grid-cols-2",
    3: "md:grid-cols-3",
    4: "md:grid-cols-4",
  }

  return (
    <div className={cn("w-full", className)}>
      <div className={cn("grid gap-6 md:gap-8", gridCols[columns])}>
        {plans.map((plan, index) => (
          <PricingCard key={index} plan={plan} />
        ))}
      </div>
    </div>
  )
}

function PricingCard({ plan }: { plan: PricingPlan }) {
  return (
    <div
      className={cn(
        "bg-background relative flex flex-col border p-6 transition-all",
        plan.highlighted
          ? "border-foreground shadow-[0_0_20px_rgba(255,255,255,0.1)]"
          : "border-foreground/20 hover:border-foreground/40"
      )}
    >
      {/* Badge */}
      {plan.badge && (
        <div className="absolute -top-3 left-6">
          <HudBadge variant="hud" className="text-[10px]">
            {plan.badge}
          </HudBadge>
        </div>
      )}

      {/* Header */}
      <div className="mb-6">
        <h3 className="text-foreground font-mono text-lg tracking-wider uppercase">
          {plan.name}
        </h3>
        {plan.description && (
          <p className="text-foreground/60 mt-2 text-sm">{plan.description}</p>
        )}
      </div>

      {/* Price */}
      <div className="mb-6">
        <div className="flex items-baseline gap-1">
          {plan.price.currency && (
            <span className="text-foreground/60 font-mono text-sm">
              {plan.price.currency}
            </span>
          )}
          <span className="text-foreground font-mono text-4xl font-bold">
            {plan.price.amount}
          </span>
          {plan.price.period && (
            <span className="text-foreground/60 font-mono text-sm">
              /{plan.price.period}
            </span>
          )}
        </div>
      </div>

      {/* CTA */}
      <div className="mb-6">
        <HudButton
          variant={plan.highlighted ? "default" : "outline"}
          className="w-full"
          onClick={plan.cta.onClick}
          asChild={!!plan.cta.href}
        >
          {plan.cta.href ? (
            <a href={plan.cta.href}>{plan.cta.label}</a>
          ) : (
            plan.cta.label
          )}
        </HudButton>
      </div>

      {/* Features */}
      <div className="border-foreground/10 flex-1 space-y-3 border-t pt-6">
        {plan.features.map((feature, featureIndex) => (
          <div key={featureIndex} className="flex items-start gap-3">
            <div className="mt-0.5">
              {feature.included === false ? (
                <X className="text-foreground/30 h-4 w-4" />
              ) : (
                <Check className="text-foreground h-4 w-4" />
              )}
            </div>
            <div className="flex-1">
              <span className="text-foreground/80 text-sm">{feature.name}</span>
              {typeof feature.included === "string" && (
                <span className="text-foreground/60 ml-2 font-mono text-xs">
                  {feature.included}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
