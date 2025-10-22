import { HudMeter } from "@/registry/sauce/ui/hud-meter"

export default function MeterDemo() {
  return (
    <div className="flex flex-col gap-8">
      <HudMeter
        value={65}
        label="Speed"
        unit="mph"
        variant="horizontal"
        segments={10}
      />
      <div className="flex gap-8">
        <HudMeter
          value={45}
          label="CPU"
          unit="%"
          variant="vertical"
          segments={10}
        />
        <HudMeter value={72} label="Memory" unit="%" variant="circular" />
      </div>
    </div>
  )
}
