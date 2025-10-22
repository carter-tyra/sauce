import { cn } from "@/lib/utils"

function HudGridFrame({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  // Corner cross/target icon component
  const CornerTarget = () => (
    <svg
      width="12"
      height="12"
      viewBox="0 0 15 15"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="text-foreground-secondary"
    >
      <rect width="1" height="4" transform="translate(7)" fill="currentColor" />
      <rect x="6" y="6" width="3" height="3" rx="1.5" fill="currentColor" />
      <rect
        width="4"
        height="1"
        transform="translate(0 7)"
        fill="currentColor"
      />
      <rect
        width="4"
        height="1"
        transform="translate(11 7)"
        fill="currentColor"
      />
      <rect
        width="1"
        height="4"
        transform="translate(7 11)"
        fill="currentColor"
      />
    </svg>
  )

  // Edge dot component
  const EdgeDot = () => (
    <div className="bg-foreground-secondary h-1 w-1 rounded-full" />
  )

  return (
    <div
      className={cn(
        "pointer-events-none fixed inset-[2rem] z-[100]",
        className
      )}
      {...props}
    >
      {/* Dashed border frame */}
      <div className="border-foreground/30 absolute inset-[2rem] border border-dashed">
        {/* Top edge dots */}
        <div className="absolute top-0 left-1/2 flex -translate-x-1/2 -translate-y-1/2 gap-4">
          <EdgeDot />
          <EdgeDot />
          <EdgeDot />
        </div>

        {/* Bottom edge dots */}
        <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 translate-y-1/2 gap-4">
          <EdgeDot />
          <EdgeDot />
          <EdgeDot />
        </div>

        {/* Left edge dots */}
        <div className="absolute top-1/2 left-0 flex -translate-x-1/2 -translate-y-1/2 flex-col gap-4">
          <EdgeDot />
          <EdgeDot />
          <EdgeDot />
        </div>

        {/* Right edge dots */}
        <div className="absolute top-1/2 right-0 flex translate-x-1/2 -translate-y-1/2 flex-col gap-4">
          <EdgeDot />
          <EdgeDot />
          <EdgeDot />
        </div>

        {/* Top-left corner target */}
        <div className="bg-background absolute -top-2 -left-2 p-2">
          <CornerTarget />
        </div>

        {/* Top-right corner target */}
        <div className="bg-background absolute -top-2 -right-2 p-2">
          <CornerTarget />
        </div>

        {/* Bottom-left corner target */}
        <div className="bg-background absolute -bottom-2 -left-2 p-2">
          <CornerTarget />
        </div>

        {/* Bottom-right corner target */}
        <div className="bg-background absolute -right-2 -bottom-2 p-2">
          <CornerTarget />
        </div>
      </div>
    </div>
  )
}

HudGridFrame.displayName = "HudGridFrame"

export { HudGridFrame }
