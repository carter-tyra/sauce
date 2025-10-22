import { HudNoiseTexture } from "@/registry/sauce/ui/hud-noise-texture"

export default function NoiseTextureDemo() {
  return (
    <div className="relative h-96 w-96">
      <HudNoiseTexture width={400} height={400} />
    </div>
  )
}
