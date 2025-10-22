import { Activity, Cpu, HardDrive, Wifi } from "lucide-react"

import { HudStatusBar } from "@/registry/sauce/ui/hud-status-bar"

export default function HudStatusBarDemo() {
  return (
    <HudStatusBar
      items={[
        {
          label: "CPU",
          value: "45%",
          status: "normal",
          icon: <Cpu className="size-3" />,
        },
        {
          label: "MEM",
          value: "2.4GB",
          status: "normal",
          icon: <HardDrive className="size-3" />,
        },
        {
          label: "NETWORK",
          value: "Connected",
          status: "success",
          icon: <Wifi className="size-3" />,
        },
        {
          label: "STATUS",
          value: "OPERATIONAL",
          status: "success",
          icon: <Activity className="size-3" />,
        },
      ]}
      position="bottom"
    />
  )
}
