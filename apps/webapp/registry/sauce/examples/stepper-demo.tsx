"use client"

import { useState } from "react"

import { HudStepper } from "@/registry/sauce/ui/hud-stepper"

const steps = [
  { label: "Account", description: "Create your account" },
  { label: "Profile", description: "Set up your profile" },
  { label: "Preferences", description: "Configure settings" },
  { label: "Complete", description: "Finish setup" },
]

export default function StepperDemo() {
  const [currentStep, setCurrentStep] = useState(1)

  return (
    <div className="flex flex-col gap-4">
      <HudStepper
        steps={steps}
        currentStep={currentStep}
        onStepClick={setCurrentStep}
        orientation="horizontal"
        allowClickPrevious
      />
      <HudStepper
        steps={steps}
        currentStep={currentStep}
        orientation="vertical"
      />
    </div>
  )
}
