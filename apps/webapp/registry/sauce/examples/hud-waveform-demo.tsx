import { HudWaveform } from "@/registry/sauce/ui/hud-waveform"

export default function HudWaveformDemo() {
  return (
    <div className="rounded-lg border p-8">
      <HudWaveform height={100} animated bars={50} />
    </div>
  )
}
