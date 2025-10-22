import { HudWaveform } from "@/registry/sauce/ui/hud-waveform"

export default function WaveformDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudWaveform bars={32} height={100} animated />
      <HudWaveform bars={64} height={150} animated />
    </div>
  )
}
