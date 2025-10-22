import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center gap-2 md:flex-row">
      <HudButton className="font-mono text-xs tracking-[-0.03em] text-black">
        Button
      </HudButton>
    </div>
  )
}
