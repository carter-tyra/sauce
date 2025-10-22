import { HudSpinner } from "@/registry/sauce/ui/hud-spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-4">
      <HudSpinner className="h-4 w-4" />
      <HudSpinner className="h-6 w-6" />
      <HudSpinner className="h-8 w-8" />
      <HudSpinner className="h-12 w-12" />
    </div>
  )
}
