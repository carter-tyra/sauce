"use client"

import * as React from "react"
import { cn } from "@/lib/utils"

interface RiskLevel {
  label: string
  count: number
  level: "high" | "medium" | "low"
}

interface HudRiskMatrixProps extends React.HTMLAttributes<HTMLDivElement> {
  risks: RiskLevel[]
}

const HudRiskMatrix = React.forwardRef<HTMLDivElement, HudRiskMatrixProps>(({ className, risks, ...props }, ref) => {
  return (
    <div ref={ref} className={cn("space-y-2 font-mono", className)} {...props}>
      {risks.map((risk, i) => (
        <div key={i} className="flex items-center gap-3">
          <div
            className={cn(
              "flex items-center justify-center w-12 h-8 text-sm font-bold border",
              risk.level === "high" && "border-destructive text-destructive",
              risk.level === "medium" && "border-foreground/60 text-foreground/60",
              risk.level === "low" && "border-foreground/30 text-foreground/30",
            )}
          >
            {risk.count}
          </div>
          <div className="flex-1 text-xs uppercase tracking-wider text-muted-foreground">{risk.label}</div>
          <div className="flex gap-1">
            {Array.from({ length: 10 }).map((_, j) => (
              <div
                key={j}
                className={cn(
                  "w-2 h-2",
                  j < Math.floor((risk.count / 50) * 10)
                    ? risk.level === "high"
                      ? "bg-destructive"
                      : risk.level === "medium"
                        ? "bg-foreground/60"
                        : "bg-foreground/30"
                    : "bg-foreground/10",
                )}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
})
HudRiskMatrix.displayName = "HudRiskMatrix"

export { HudRiskMatrix }
