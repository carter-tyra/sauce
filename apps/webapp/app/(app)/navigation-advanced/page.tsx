"use client"

import { useState } from "react"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudPagination } from "@/registry/sauce/ui/hud-pagination"
import { HudStepper, type HudStepperStep } from "@/registry/sauce/ui/hud-stepper"
import { HudCommand, type HudCommandGroup } from "@/registry/sauce/ui/hud-command"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { FileText, Users, Settings, Database, Shield, Terminal } from "lucide-react"

const missionSteps: HudStepperStep[] = [
  { label: "Mission Briefing", description: "Review objectives and intel" },
  { label: "Team Selection", description: "Choose operatives" },
  { label: "Equipment", description: "Select gear and weapons" },
  { label: "Deployment", description: "Execute mission" },
  { label: "Debrief", description: "Report and analysis" },
]

const commandGroups: HudCommandGroup[] = [
  {
    heading: "Navigation",
    items: [
      {
        id: "dashboard",
        label: "Dashboard",
        description: "View mission overview",
        icon: <FileText className="w-4 h-4" />,
        onSelect: () => console.log("[v0] Navigate to dashboard"),
      },
      {
        id: "agents",
        label: "Agents",
        description: "Manage field operatives",
        icon: <Users className="w-4 h-4" />,
        onSelect: () => console.log("[v0] Navigate to agents"),
      },
      {
        id: "settings",
        label: "Settings",
        description: "Configure system",
        icon: <Settings className="w-4 h-4" />,
        onSelect: () => console.log("[v0] Navigate to settings"),
      },
    ],
  },
  {
    heading: "Actions",
    items: [
      {
        id: "database",
        label: "Access Database",
        description: "Query intelligence records",
        icon: <Database className="w-4 h-4" />,
        onSelect: () => console.log("[v0] Open database"),
        keywords: ["data", "records", "intel"],
      },
      {
        id: "security",
        label: "Security Protocols",
        description: "Review security measures",
        icon: <Shield className="w-4 h-4" />,
        onSelect: () => console.log("[v0] Open security"),
      },
      {
        id: "terminal",
        label: "Command Terminal",
        description: "Execute system commands",
        icon: <Terminal className="w-4 h-4" />,
        onSelect: () => console.log("[v0] Open terminal"),
      },
    ],
  },
]

export default function NavigationAdvancedPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [currentStep, setCurrentStep] = useState(0)
  const [commandOpen, setCommandOpen] = useState(false)

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <HudContainer variant="panel" className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Advanced Navigation Components</h1>
          <p className="text-white/60">Pagination, Stepper, and Command Palette components</p>
        </HudContainer>

        {/* Pagination */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudPagination</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Default Pagination</h3>
              <HudPagination currentPage={currentPage} totalPages={10} onPageChange={setCurrentPage} />
              <div className="mt-3 text-sm text-white/60">Current page: {currentPage}</div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Without First/Last Buttons</h3>
              <HudPagination
                currentPage={currentPage}
                totalPages={10}
                onPageChange={setCurrentPage}
                showFirstLast={false}
              />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Many Pages</h3>
              <HudPagination currentPage={5} totalPages={50} onPageChange={(page) => console.log("[v0] Page:", page)} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Disabled State</h3>
              <HudPagination currentPage={1} totalPages={10} onPageChange={() => {}} disabled />
            </div>
          </div>
        </HudContainer>

        {/* Stepper */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudStepper</h2>

          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-4">Horizontal Stepper</h3>
              <HudStepper
                steps={missionSteps}
                currentStep={currentStep}
                onStepClick={setCurrentStep}
                orientation="horizontal"
              />
              <div className="mt-4 flex gap-2">
                <HudButton
                  variant="outline"
                  corners="all"
                  onClick={() => setCurrentStep(Math.max(0, currentStep - 1))}
                  disabled={currentStep === 0}
                >
                  Previous
                </HudButton>
                <HudButton
                  variant="hud"
                  corners="all"
                  onClick={() => setCurrentStep(Math.min(missionSteps.length - 1, currentStep + 1))}
                  disabled={currentStep === missionSteps.length - 1}
                >
                  Next
                </HudButton>
              </div>
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-4">Vertical Stepper</h3>
              <HudStepper
                steps={missionSteps}
                currentStep={2}
                onStepClick={(step) => console.log("[v0] Step:", step)}
                orientation="vertical"
              />
            </div>
          </div>
        </HudContainer>

        {/* Command Palette */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudCommand</h2>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Command Palette</h3>
              <HudButton variant="hud" corners="all" onClick={() => setCommandOpen(true)}>
                Open Command Palette (⌘K)
              </HudButton>
              <div className="mt-3 text-sm text-white/60">
                Press ESC to close, Arrow keys to navigate, Enter to select
              </div>
            </div>
          </div>
        </HudContainer>
      </div>

      <HudCommand groups={commandGroups} open={commandOpen} onOpenChange={setCommandOpen} />
    </div>
  )
}
