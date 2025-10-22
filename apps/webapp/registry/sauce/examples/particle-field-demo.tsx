import { HudParticleField } from "@/registry/sauce/ui/hud-particle-field"

export default function ParticleFieldDemo() {
  return (
    <HudParticleField
      particleCount={50}
      connectionDistance={150}
      particleSize={2}
      speed={0.5}
      interactive
      height={400}
    />
  )
}
