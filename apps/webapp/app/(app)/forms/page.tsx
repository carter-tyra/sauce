"use client"

import { useState } from "react"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import { HudSelect } from "@/registry/sauce/ui/hud-select"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudRadio } from "@/registry/sauce/ui/hud-radio"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"

export default function FormsPage() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    message: "",
    role: "agent",
    notifications: false,
    theme: "dark",
    status: true,
    priority: 50,
  })

  return (
    <div className="min-h-screen bg-black p-8">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header */}
        <div className="hud-corners p-6 border-2 border-hud-border">
          <h1 className="text-2xl font-mono text-hud-text uppercase tracking-wider">Form Components</h1>
          <p className="text-sm font-mono text-hud-text-secondary mt-2">
            HUD-inspired form elements with monochromatic styling
          </p>
        </div>

        {/* Input Fields */}
        <HudContainer variant="default" label="Text Inputs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <HudInput
              label="Username"
              placeholder="Enter username..."
              value={formData.username}
              onChange={(e) => setFormData({ ...formData, username: e.target.value })}
              corners
              glow
            />
            <HudInput
              label="Email Address"
              type="email"
              placeholder="agent@hud.sys"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              corners
              glow
            />
            <div className="md:col-span-2">
              <HudInput label="Access Code" type="password" placeholder="••••••••" corners scanline />
            </div>
            <div className="md:col-span-2">
              <HudInput
                label="Error Example"
                placeholder="Invalid input"
                error="This field contains an error"
                corners
              />
            </div>
          </div>
        </HudContainer>

        {/* Textarea */}
        <HudContainer variant="panel" label="Textarea">
          <HudTextarea
            label="Mission Brief"
            placeholder="Enter mission details..."
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            rows={6}
            corners
            scanline
          />
        </HudContainer>

        {/* Select */}
        <HudContainer variant="tabbed" label="Select Dropdown">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <HudSelect
              label="Agent Role"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              options={[
                { value: "agent", label: "Field Agent" },
                { value: "analyst", label: "Intelligence Analyst" },
                { value: "operator", label: "Operations Officer" },
                { value: "commander", label: "Mission Commander" },
              ]}
              corners
              glow
            />
            <HudSelect
              label="Security Clearance"
              options={[
                { value: "level1", label: "Level 1 - Restricted" },
                { value: "level2", label: "Level 2 - Confidential" },
                { value: "level3", label: "Level 3 - Secret" },
                { value: "level4", label: "Level 4 - Top Secret" },
              ]}
              corners
            />
          </div>
        </HudContainer>

        {/* Checkboxes and Radios */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <HudContainer variant="angular" label="Checkboxes">
            <div className="space-y-4">
              <HudCheckbox
                label="Enable notifications"
                checked={formData.notifications}
                onChange={(e) => setFormData({ ...formData, notifications: e.target.checked })}
                glow
              />
              <HudCheckbox label="Auto-sync data" glow />
              <HudCheckbox label="Encrypted transmission" glow />
              <HudCheckbox label="Stealth mode" glow />
            </div>
          </HudContainer>

          <HudContainer variant="striped" label="Radio Buttons">
            <div className="space-y-4">
              <HudRadio
                name="theme"
                label="Dark Theme"
                value="dark"
                checked={formData.theme === "dark"}
                onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                glow
              />
              <HudRadio
                name="theme"
                label="Light Theme"
                value="light"
                checked={formData.theme === "light"}
                onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                glow
              />
              <HudRadio
                name="theme"
                label="Auto Theme"
                value="auto"
                checked={formData.theme === "auto"}
                onChange={(e) => setFormData({ ...formData, theme: e.target.value })}
                glow
              />
            </div>
          </HudContainer>
        </div>

        {/* Switches and Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <HudContainer variant="accent" label="Toggle Switches">
            <div className="space-y-4">
              <HudSwitch
                label="System Status"
                checked={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.checked })}
                glow
              />
              <HudSwitch label="Radar Active" glow />
              <HudSwitch label="Comms Enabled" glow />
              <HudSwitch label="Defense Systems" glow />
            </div>
          </HudContainer>

          <HudContainer variant="window" label="Range Sliders">
            <div className="space-y-6">
              <HudSlider
                label="Priority Level"
                min={0}
                max={100}
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: Number.parseInt(e.target.value) })}
                glow
              />
              <HudSlider label="Signal Strength" min={0} max={100} defaultValue={75} glow />
              <HudSlider label="Encryption Level" min={0} max={100} defaultValue={90} glow />
            </div>
          </HudContainer>
        </div>

        {/* Form Example */}
        <HudContainer variant="folded" label="Complete Form Example">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <HudInput label="Agent ID" placeholder="G-XXXX" corners glow />
              <HudInput label="Code Name" placeholder="Enter code name..." corners glow />
            </div>

            <HudSelect
              label="Mission Type"
              options={[
                { value: "recon", label: "Reconnaissance" },
                { value: "extraction", label: "Extraction" },
                { value: "infiltration", label: "Infiltration" },
                { value: "surveillance", label: "Surveillance" },
              ]}
              corners
              glow
            />

            <HudTextarea label="Mission Objectives" placeholder="Enter objectives..." rows={4} corners scanline />

            <div className="space-y-3">
              <HudCheckbox label="Confirm mission parameters" glow />
              <HudCheckbox label="Accept risk assessment" glow />
              <HudSwitch label="Enable real-time tracking" glow />
            </div>

            <div className="flex gap-4">
              <HudButton variant="hud" corners glow>
                Submit Mission
              </HudButton>
              <HudButton variant="outline" corners>
                Cancel
              </HudButton>
            </div>
          </form>
        </HudContainer>
      </div>
    </div>
  )
}
