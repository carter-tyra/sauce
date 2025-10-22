import { HudDiagonalBackground } from "@/registry/sauce/ui/hud-diagonal-background"

export default function HudDiagonalBackgroundDemo() {
  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-lg border">
      <HudDiagonalBackground
        width={800}
        height={300}
        color="#ffffff"
        opacity={0.1}
        angle={45}
        frequency={2}
        spacing={20}
        offset={0}
        speed={1}
        direction="top-left"
      />
      <div className="relative z-10 flex h-full items-center justify-center">
        <p className="text-foreground-secondary font-mono text-sm">
          Diagonal Background Pattern
        </p>
      </div>
    </div>
  )
}
