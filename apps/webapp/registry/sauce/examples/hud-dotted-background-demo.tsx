import { HudDottedBackground } from "@/registry/sauce/ui/hud-dotted-background"

export default function HudDottedBackgroundDemo() {
  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-lg border">
      <HudDottedBackground
        className="h-full w-full"
        color="var(--foreground)"
        density="normal"
      />
      <div className="relative z-10 flex h-full items-center justify-center">
        <p className="text-foreground-secondary font-mono text-sm">
          Dotted Background Pattern
        </p>
      </div>
    </div>
  )
}
