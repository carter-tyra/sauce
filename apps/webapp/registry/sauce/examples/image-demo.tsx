import { HudImage } from "@/registry/sauce/ui/hud-image"

export default function ImageDemo() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <HudImage
        src="/placeholder.svg"
        alt="Default"
        variant="default"
        size="md"
      />
      <HudImage
        src="/placeholder.svg"
        alt="Framed"
        variant="framed"
        size="md"
        corners
      />
      <HudImage
        src="/placeholder.svg"
        alt="Scanlines"
        variant="scanline"
        size="md"
        scanlines
      />
      <HudImage
        src="/placeholder.svg"
        alt="With Glow"
        variant="default"
        size="md"
        glow
      />
    </div>
  )
}
