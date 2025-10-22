import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

export default function SeparatorDemo() {
  return (
    <div>
      <div className="space-y-1">
        <h4 className="text-primary/90 font-mono text-sm tracking-[-0.03em]">
          Radix Primitives
        </h4>
        <p className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          An open-source UI component library.
        </p>
      </div>
      <HudSeparator className="my-4" />
      <div className="flex h-5 items-center space-x-4">
        <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Blog
        </div>
        <HudSeparator orientation="vertical" />
        <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Docs
        </div>
        <HudSeparator orientation="vertical" />
        <div className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Source
        </div>
      </div>
    </div>
  )
}
