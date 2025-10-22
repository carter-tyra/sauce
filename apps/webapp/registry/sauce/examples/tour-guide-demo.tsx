"use client"

import { useState } from "react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudTourGuide, type TourStep } from "@/registry/sauce/ui/hud-tour-guide"

export default function TourGuideDemo() {
  const [tourOpen, setTourOpen] = useState(false)

  const steps: TourStep[] = [
    {
      target: "#tour-button",
      title: "Welcome to the Tour",
      content:
        "This button starts the interactive tour. Click next to learn more about the features.",
      placement: "bottom",
    },
    {
      target: "#demo-card",
      title: "Main Content Area",
      content:
        "This is where your primary content lives. Interact with it to perform actions.",
      placement: "right",
    },
    {
      target: "#demo-actions",
      title: "Quick Actions",
      content:
        "Access frequently used actions here for faster workflow navigation.",
      placement: "top",
    },
    {
      target: "#demo-settings",
      title: "Settings Panel",
      content:
        "Customize your experience and manage preferences from this panel.",
      placement: "left",
    },
  ]

  return (
    <div className="relative space-y-4 p-8">
      {/* Tour button */}
      <div id="tour-button">
        <HudButton onClick={() => setTourOpen(true)}>Start Tour</HudButton>
      </div>

      {/* Demo content areas */}
      <div
        id="demo-card"
        className="border-foreground/20 bg-background rounded border p-6"
      >
        <h3 className="text-foreground mb-2 font-mono text-sm tracking-wider uppercase">
          Main Content
        </h3>
        <p className="text-foreground/60 text-sm">
          This is a demo content area for the tour guide showcase.
        </p>
      </div>

      <div className="flex gap-4">
        <div
          id="demo-actions"
          className="border-foreground/20 bg-background flex-1 rounded border p-4"
        >
          <p className="text-foreground/60 text-xs">Quick Actions Panel</p>
        </div>

        <div
          id="demo-settings"
          className="border-foreground/20 bg-background flex-1 rounded border p-4"
        >
          <p className="text-foreground/60 text-xs">Settings Panel</p>
        </div>
      </div>

      {/* Tour Guide */}
      <HudTourGuide
        steps={steps}
        open={tourOpen}
        onOpenChange={setTourOpen}
        variant="spotlight"
        showProgress={true}
        onComplete={() => {
          console.log("Tour completed!")
        }}
      />
    </div>
  )
}
