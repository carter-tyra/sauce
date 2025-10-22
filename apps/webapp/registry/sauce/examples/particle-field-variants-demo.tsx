import { HudParticleField } from "@/registry/sauce/ui/hud-particle-field"

export default function ParticleFieldVariantsDemo() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Sparse (30 particles)
        </h4>
        <HudParticleField
          particleCount={30}
          connectionDistance={150}
          particleSize={2}
          speed={0.5}
          interactive
          height={250}
        />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Dense (100 particles)
        </h4>
        <HudParticleField
          particleCount={100}
          connectionDistance={100}
          particleSize={1.5}
          speed={0.3}
          interactive
          height={250}
        />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Fast Movement
        </h4>
        <HudParticleField
          particleCount={50}
          connectionDistance={120}
          particleSize={2}
          speed={1.2}
          interactive
          height={250}
        />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Non-Interactive
        </h4>
        <HudParticleField
          particleCount={50}
          connectionDistance={150}
          particleSize={2}
          speed={0.5}
          interactive={false}
          height={250}
        />
      </div>
    </div>
  )
}
