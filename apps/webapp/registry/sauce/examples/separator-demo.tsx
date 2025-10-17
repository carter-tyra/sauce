import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

export default function SeparatorDemo() {
  return (
    <div>
      <div className="space-y-1">
        <h4 className="text-sm leading-none font-medium">Radix Primitives</h4>
        <p className="text-muted-foreground text-sm">
          An open-source UI component library.
        </p>
      </div>
      <HudSeparator className="my-4" />
      <div className="flex h-5 items-center space-x-4 text-sm">
        <div>Blog</div>
        <HudSeparator orientation="vertical" />
        <div>Docs</div>
        <HudSeparator orientation="vertical" />
        <div>Source</div>
      </div>
    </div>
  )
}
