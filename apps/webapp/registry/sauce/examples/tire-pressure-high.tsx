import { HudTirePressure } from "@/registry/sauce/ui/hud-tire-pressure"

export default function TirePressureHighDemo() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-48">
        <HudTirePressure
          pressure={48}
          maxPressure={50}
          label="HIGH PRESSURE - 48 PSI"
          className="text-yellow-400"
        />
      </div>
    </div>
  )
}
