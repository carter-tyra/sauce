import { HudHolographicCard } from "@/registry/sauce/ui/hud-holographic-card"

export default function HolographicCardDemo() {
  return (
    <div className="flex gap-4">
      <HudHolographicCard layers={3} intensity={10} className="p-8">
        <h3 className="font-mono text-lg font-bold">Holographic Card</h3>
        <p className="mt-2 font-mono text-sm">
          Move your mouse over the card to see the effect
        </p>
      </HudHolographicCard>
      <HudHolographicCard layers={5} intensity={15} className="p-8">
        <h3 className="font-mono text-lg font-bold">Enhanced Effect</h3>
        <p className="mt-2 font-mono text-sm">
          More layers for a stronger effect
        </p>
      </HudHolographicCard>
    </div>
  )
}
