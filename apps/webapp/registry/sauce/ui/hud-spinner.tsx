import { Loader2Icon } from "lucide-react"

import { cn } from "@/lib/utils"

function HudSpinner({ className, ...props }: React.ComponentProps<"svg">) {
  return (
    <Loader2Icon
      role="status"
      aria-label="Loading"
      className={cn("size-4 animate-spin", className)}
      {...props}
    />
  )
}

export { HudSpinner }
