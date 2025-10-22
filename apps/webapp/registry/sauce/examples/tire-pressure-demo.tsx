import { HudTirePressure } from "@/registry/sauce/ui/hud-tire-pressure"

export default function TirePressureDemo() {
  return (
    <div className="flex items-center justify-center gap-8 p-8">
      <div className="w-48">
        <HudTirePressure pressure={35} maxPressure={50} label="FRONT LEFT" />
      </div>
      <div className="w-48">
        <HudTirePressure pressure={42} maxPressure={50} label="FRONT RIGHT" />
      </div>
      <div className="w-48">
        <HudTirePressure pressure={38} maxPressure={50} label="REAR LEFT" />
      </div>
      <div className="w-48">
        <HudTirePressure pressure={40} maxPressure={50} label="REAR RIGHT" />
      </div>
    </div>
  )
}
