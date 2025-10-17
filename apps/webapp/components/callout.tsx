import { cn } from "@/lib/utils"
import {
  HudAlert,
  HudAlertDescription,
  HudAlertTitle,
} from "@/registry/sauce/ui/hud-alert"

export function Callout({
  title,
  children,
  icon,
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof HudAlert> & {
  icon?: React.ReactNode
  variant?: "default" | "info" | "warning"
}) {
  return (
    <HudAlert
      data-variant={variant}
      className={cn(
        "bg-background text-foreground mt-6 w-auto border md:-mx-1",
        className
      )}
      {...props}
    >
      {icon}
      {title && <HudAlertTitle>{title}</HudAlertTitle>}
      <HudAlertDescription className="text-card-foreground/80">
        {children}
      </HudAlertDescription>
    </HudAlert>
  )
}