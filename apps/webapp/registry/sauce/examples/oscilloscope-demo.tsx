import { HudOscilloscope } from "@/registry/sauce/ui/hud-oscilloscope"

export default function OscilloscopeDemo() {
  return (
    <div className="flex flex-col gap-6">
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Sine Wave
        </h4>
        <HudOscilloscope channels={1} height={120} waveform="sine" />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Square Wave
        </h4>
        <HudOscilloscope channels={1} height={120} waveform="square" />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Sawtooth Wave
        </h4>
        <HudOscilloscope channels={1} height={120} waveform="sawtooth" />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Triangle Wave
        </h4>
        <HudOscilloscope channels={1} height={120} waveform="triangle" />
      </div>
      <div className="space-y-2">
        <h4 className="text-muted-foreground font-mono text-xs uppercase">
          Dual Channel
        </h4>
        <HudOscilloscope channels={2} height={120} waveform="sine" />
      </div>
    </div>
  )
}
