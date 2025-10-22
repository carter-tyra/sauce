import { HudSvgLoader } from "@/registry/sauce/ui/hud-svg-loader"

export default function SvgLoaderDemo() {
  return (
    <div className="flex gap-8">
      <HudSvgLoader
        width={200}
        height={200}
        svgSize={80}
        fillColor="currentColor"
        strokeColor="currentColor"
      />
      <HudSvgLoader
        width={150}
        height={150}
        svgSize={60}
        frameDuration="3s"
        elementDuration="4s"
      />
    </div>
  )
}
