import { HudTirePressure } from "@/registry/sauce/ui/hud-tire-pressure"

export default function TirePressureLowDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-48">
        <HudTirePressure
          pressure={20}
          maxPressure={50}
          label="LOW PRESSURE - 20 PSI"
          className="text-red-400"
        />
      </div>
    </div>
  )
}
