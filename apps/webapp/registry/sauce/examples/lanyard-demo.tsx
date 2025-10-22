"use client"

import { Zap } from "lucide-react"

import { HudLanyard } from "@/registry/sauce/ui/hud-lanyard"

export default function LanyardDemo() {
  return (
    <div className="flex justify-center">
      <HudLanyard
        name="John Doe"
        title="Software Engineer"
        mainText="2024"
        mainTextSize="xl"
        subtitle="ANNUAL CONFERENCE"
        date="OCT 22"
        footer="SAUCEUI.DEV"
        logo={<Zap className="h-8 w-8" />}
        showLanyard={true}
        lanyardText="SAUCEUI"
        qrCode={true}
        animated={true}
        particleEffect={true}
      />
    </div>
  )
}
