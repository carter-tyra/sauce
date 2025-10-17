"use client"

import * as React from "react"
import { HudTeamSelector, type Team } from "@/registry/sauce/ui/hud-team-selector"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { Users, Zap, Shield, Rocket, Star, Crown, Target, Briefcase } from "lucide-react"

export default function TeamSelectorPage() {
  const [selectedTeam, setSelectedTeam] = React.useState<Team | undefined>()
  const [showNotification, setShowNotification] = React.useState(false)

  const teams: Team[] = [
    {
      id: "1",
      name: "Alpha Squad",
      logo: Users,
      plan: "Enterprise",
    },
    {
      id: "2",
      name: "Beta Team",
      logo: Zap,
      plan: "Professional",
    },
    {
      id: "3",
      name: "Gamma Force",
      logo: Shield,
      plan: "Enterprise",
    },
    {
      id: "4",
      name: "Delta Unit",
      logo: Rocket,
      plan: "Starter",
    },
    {
      id: "5",
      name: "Epsilon Group",
      logo: Star,
      plan: "Professional",
    },
  ]

  const handleTeamChange = (team: Team) => {
    setSelectedTeam(team)
    setShowNotification(true)
    setTimeout(() => setShowNotification(false), 3000)
  }

  const handleAddTeam = () => {
    alert("Add team functionality would open a modal or navigate to team creation page")
  }

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-bold font-mono text-white uppercase tracking-wider">HUD Team Selector</h1>
          <p className="text-hud-text-secondary font-mono">
            A monochromatic team switcher component with dropdown selection, keyboard shortcuts, and HUD aesthetic.
          </p>
        </div>

        {showNotification && selectedTeam && (
          <div className="fixed top-4 right-4 z-50 animate-in slide-in-from-top-2 duration-300">
            <HudContainer cornerSize="sm" className="bg-hud-bg border-hud-accent">
              <div className="flex items-center gap-3 p-4">
                <div className="text-hud-accent">
                  {React.isValidElement(selectedTeam.logo)
                    ? selectedTeam.logo
                    : React.createElement(selectedTeam.logo as React.ComponentType<{ className?: string }>, {
                        className: "size-5",
                      })}
                </div>
                <div>
                  <div className="text-sm font-mono text-hud-text">Switched to</div>
                  <div className="text-base font-mono font-bold text-hud-accent uppercase">{selectedTeam.name}</div>
                </div>
              </div>
            </HudContainer>
          </div>
        )}

        <HudContainer title="Basic Usage" cornerSize="sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">Default</h3>
              <HudTeamSelector teams={teams} onTeamChange={handleTeamChange} onAddTeam={handleAddTeam} />
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">With Glow</h3>
              <HudTeamSelector teams={teams} onTeamChange={handleTeamChange} onAddTeam={handleAddTeam} glow />
            </div>
          </div>
        </HudContainer>

        <HudContainer title="Sizes" cornerSize="sm">
          <div className="space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">Small</h3>
                <HudBadge variant="outline">size="sm"</HudBadge>
              </div>
              <HudTeamSelector teams={teams} size="sm" onTeamChange={handleTeamChange} onAddTeam={handleAddTeam} />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">Medium (Default)</h3>
                <HudBadge variant="outline">size="md"</HudBadge>
              </div>
              <HudTeamSelector teams={teams} size="md" onTeamChange={handleTeamChange} onAddTeam={handleAddTeam} />
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">Large</h3>
                <HudBadge variant="outline">size="lg"</HudBadge>
              </div>
              <HudTeamSelector teams={teams} size="lg" onTeamChange={handleTeamChange} onAddTeam={handleAddTeam} />
            </div>
          </div>
        </HudContainer>

        <HudContainer title="Customization Options" cornerSize="sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">Without Plan</h3>
              <HudTeamSelector
                teams={teams}
                showPlan={false}
                onTeamChange={handleTeamChange}
                onAddTeam={handleAddTeam}
              />
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">Without Add Team</h3>
              <HudTeamSelector teams={teams} showAddTeam={false} onTeamChange={handleTeamChange} />
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">No Corners</h3>
              <HudTeamSelector
                teams={teams}
                corners={false}
                onTeamChange={handleTeamChange}
                onAddTeam={handleAddTeam}
              />
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">All Features</h3>
              <HudTeamSelector teams={teams} corners glow onTeamChange={handleTeamChange} onAddTeam={handleAddTeam} />
            </div>
          </div>
        </HudContainer>

        <HudContainer title="Controlled Mode" cornerSize="sm">
          <div className="space-y-4">
            <p className="text-sm font-mono text-hud-text-secondary">
              Control the active team externally. Current:{" "}
              <span className="text-hud-accent">{selectedTeam?.name || teams[0].name}</span>
            </p>
            <HudTeamSelector
              teams={teams}
              activeTeam={selectedTeam || teams[0]}
              onTeamChange={handleTeamChange}
              onAddTeam={handleAddTeam}
              glow
            />
          </div>
        </HudContainer>

        <HudContainer title="Different Team Configurations" cornerSize="sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">Executive Teams</h3>
              <HudTeamSelector
                teams={[
                  { id: "e1", name: "Leadership", logo: Crown, plan: "Executive" },
                  { id: "e2", name: "Strategy", logo: Target, plan: "Executive" },
                  { id: "e3", name: "Operations", logo: Briefcase, plan: "Executive" },
                ]}
                onTeamChange={handleTeamChange}
                onAddTeam={handleAddTeam}
              />
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-mono text-hud-text-secondary uppercase tracking-wider">
                With Custom Subtitles
              </h3>
              <HudTeamSelector
                teams={[
                  { id: "c1", name: "Frontend", logo: Zap, plan: "12 Members" },
                  { id: "c2", name: "Backend", logo: Shield, plan: "8 Members" },
                  { id: "c3", name: "DevOps", logo: Rocket, plan: "5 Members" },
                ]}
                onTeamChange={handleTeamChange}
                onAddTeam={handleAddTeam}
                glow
              />
            </div>
          </div>
        </HudContainer>

        <HudContainer title="Features" cornerSize="sm">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="text-sm font-mono text-hud-accent uppercase tracking-wider">Keyboard Shortcuts</h4>
              <ul className="space-y-2 text-sm font-mono text-hud-text-secondary">
                <li className="flex items-center gap-2">
                  <HudBadge variant="outline" >
                    ⌘1-9
                  </HudBadge>
                  <span>Quick switch to team 1-9</span>
                </li>
                <li className="flex items-center gap-2">
                  <HudBadge variant="outline" >
                    Click
                  </HudBadge>
                  <span>Open team selector</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-mono text-hud-accent uppercase tracking-wider">Customization</h4>
              <ul className="space-y-2 text-sm font-mono text-hud-text-secondary">
                <li>• Three size variants (sm, md, lg)</li>
                <li>• Optional corner brackets</li>
                <li>• Optional glow effects</li>
                <li>• Show/hide plan information</li>
                <li>• Show/hide add team button</li>
                <li>• Controlled/uncontrolled modes</li>
              </ul>
            </div>
          </div>
        </HudContainer>

        <HudContainer title="Usage Example" cornerSize="sm">
          <pre className="text-xs font-mono text-hud-text-secondary overflow-x-auto p-4 bg-hud-bg-secondary rounded border border-hud-border">
            {`import { HudTeamSelector, type Team } from "@/components/sauce/hud-team-selector"
import { Users, Zap, Shield } from 'lucide-react'

const teams: Team[] = [
  { id: "1", name: "Alpha Squad", logo: Users, plan: "Enterprise" },
  { id: "2", name: "Beta Team", logo: Zap, plan: "Professional" },
  { id: "3", name: "Gamma Force", logo: Shield, plan: "Enterprise" },
]

export function MyComponent() {
  const handleTeamChange = (team: Team) => {
    console.log("Selected team:", team)
  }

  const handleAddTeam = () => {
    console.log("Add new team")
  }

  return (
    <HudTeamSelector
      teams={teams}
      onTeamChange={handleTeamChange}
      onAddTeam={handleAddTeam}
      corners
      glow
    />
  )
}`}
          </pre>
        </HudContainer>
      </div>
    </div>
  )
}
