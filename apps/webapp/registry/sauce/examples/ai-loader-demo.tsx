import { HudLoader } from "@/registry/sauce/ui/hud-ai-loader"

export default function AiLoaderDemo() {
  return (
    <div className="flex flex-col items-center gap-4">
      <HudLoader size={16} />
      <HudLoader size={24} />
      <HudLoader size={32} />
    </div>
  )
}
