import { HudSpectrumAnalyzer } from "@/registry/sauce/ui/hud-spectrum-analyzer"

export default function SpectrumAnalyzerDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudSpectrumAnalyzer bars={32} height={200} speed={50} mode="bars" />
      <HudSpectrumAnalyzer bars={64} height={150} speed={30} mode="line" />
      <HudSpectrumAnalyzer bars={24} height={200} mode="circular" />
    </div>
  )
}
