import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudRadioGroup,
  HudRadioGroupItem,
} from "@/registry/sauce/ui/hud-radio-group"

const plans = [
  {
    id: "starter",
    name: "Starter Plan",
    description:
      "Perfect for small businesses getting started with our platform",
    price: "$10",
  },
  {
    id: "pro",
    name: "Pro Plan",
    description: "Advanced features for growing businesses with higher demands",
    price: "$20",
  },
] as const

export function RadioGroupDemo() {
  return (
    <div className="flex flex-col gap-6">
      <HudRadioGroup defaultValue="comfortable">
        <div className="flex items-center gap-3">
          <HudRadioGroupItem value="default" id="r1" />
          <HudLabel htmlFor="r1">Default</HudLabel>
        </div>
        <div className="flex items-center gap-3">
          <HudRadioGroupItem value="comfortable" id="r2" />
          <HudLabel htmlFor="r2">Comfortable</HudLabel>
        </div>
        <div className="flex items-center gap-3">
          <HudRadioGroupItem value="compact" id="r3" />
          <HudLabel htmlFor="r3">Compact</HudLabel>
        </div>
      </HudRadioGroup>
      <HudRadioGroup defaultValue="starter" className="max-w-sm">
        {plans.map((plan) => (
          <HudLabel
            className="hover:bg-accent/50 flex items-start gap-3  border p-4 has-[[data-state=checked]]:border-green-600 has-[[data-state=checked]]:bg-green-50 dark:has-[[data-state=checked]]:border-green-900 dark:has-[[data-state=checked]]:bg-green-950"
            key={plan.id}
          >
            <HudRadioGroupItem
              value={plan.id}
              id={plan.name}
              className="shadow-none data-[state=checked]:border-green-600 data-[state=checked]:bg-green-600 *:data-[slot=radio-group-indicator]:[&>svg]:fill-white *:data-[slot=radio-group-indicator]:[&>svg]:stroke-white"
            />
            <div className="grid gap-1 font-normal">
              <div className="font-medium">{plan.name}</div>
              <div className="text-muted-foreground leading-snug">
                {plan.description}
              </div>
            </div>
          </HudLabel>
        ))}
      </HudRadioGroup>
    </div>
  )
}
