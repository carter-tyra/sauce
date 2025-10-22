import { HudSparkline } from "@/registry/sauce/ui/hud-sparkline"

const data1 = [4, 8, 12, 8, 15, 10, 18, 14, 22, 18, 25]
const data2 = [25, 22, 18, 20, 15, 18, 12, 14, 10, 8, 5]
const data3 = [10, 12, 11, 13, 12, 14, 13, 15, 14, 16, 15]

export default function SparklineDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudSparkline data={data1} label="Revenue" showValue trend="up" />
      <HudSparkline data={data2} label="Expenses" showValue trend="down" />
      <HudSparkline
        data={data3}
        label="Balance"
        showValue
        trend="neutral"
        glow
      />
    </div>
  )
}
