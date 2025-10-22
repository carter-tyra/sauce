import { cn } from "@/lib/utils"

function HudNoiseTexture({
  className,
  width = 15,
  height = 15,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  className?: string
  width?: number
  height?: number
}) {
  return (
    <div
      className={cn(
        `absolute inset-[-200%] z-[1000] h-[${height}px] w-[${width}px] bg-[url('https://framerusercontent.com/images/rR6HYXBrMmX4cRpXfXUOvpvpB0.png')] bg-cover bg-center opacity-50`,
        className
      )}
      {...props}
    ></div>
  )
}

HudNoiseTexture.displayName = "HudNoiseTexture"

export { HudNoiseTexture }
