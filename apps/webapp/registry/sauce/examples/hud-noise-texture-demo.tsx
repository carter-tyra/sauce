import { HudNoiseTexture } from "@/registry/sauce/ui/hud-noise-texture"

export default function HudNoiseTextureDemo() {
  return (
    <div className="relative h-[300px] w-full overflow-hidden rounded-lg border">
      <HudNoiseTexture className="opacity-20" />
      <div className="relative z-[1001] flex h-full items-center justify-center">
        <p className="text-foreground-secondary font-mono text-sm">
          Noise Texture Overlay
        </p>
      </div>
    </div>
  )
}
