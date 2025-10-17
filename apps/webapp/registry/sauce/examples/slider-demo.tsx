import { cn } from "@/lib/utils"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"

type SliderProps = React.ComponentProps<typeof HudSlider>

export default function SliderDemo({ className, ...props }: SliderProps) {
  return (
    <HudSlider
      defaultValue={[50]}
      max={100}
      step={1}
      className={cn("w-[60%]", className)}
      {...props}
    />
  )
}
