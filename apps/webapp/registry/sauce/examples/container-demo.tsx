import { HudContainer } from "@/registry/sauce/ui/hud-container"

export default function ContainerDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudContainer variant="default" className="p-4">
        <p className="font-mono text-sm">
          Default container with standard styling
        </p>
      </HudContainer>
      <HudContainer variant="notched" className="p-4" glowEffect>
        <p className="font-mono text-sm">Notched container with glow effect</p>
      </HudContainer>
      <HudContainer variant="panel" label="System Status" className="p-4">
        <p className="font-mono text-sm">Panel container with label</p>
      </HudContainer>
      <HudContainer variant="angular" className="p-4" cornerSize="lg">
        <p className="font-mono text-sm">
          Angular container with large corners
        </p>
      </HudContainer>
    </div>
  )
}
