import { HudRiskMatrix } from "@/registry/sauce/ui/hud-risk-matrix"

const risks = [
  { label: "Critical", count: 3, level: "high" as const },
  { label: "High", count: 8, level: "high" as const },
  { label: "Medium", count: 15, level: "medium" as const },
  { label: "Low", count: 24, level: "low" as const },
]

export default function RiskMatrixDemo() {
  return <HudRiskMatrix risks={risks} />
}
