"use client"

import { useState } from "react"
import { HudModal } from "@/registry/sauce/ui/hud-modal"
import { HudTooltip } from "@/registry/sauce/ui/hud-tooltip"
import { HudDropdown } from "@/registry/sauce/ui/hud-dropdown"
import { HudAccordion } from "@/registry/sauce/ui/hud-accordion"
import { HudTable } from "@/registry/sauce/ui/hud-table"
import { HudAvatar } from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"

export default function ElementsPage() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="min-h-screen p-8 pt-[100px]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="hud-corners p-6 border-2 border-hud-border">
          <h1 className="text-2xl font-mono text-hud-text uppercase tracking-wider">Additional UI Elements</h1>
          <p className="text-sm font-mono text-hud-text-secondary mt-2">
            Modals, tooltips, dropdowns, accordions, tables, and avatars
          </p>
        </div>

        {/* Modal */}
        <HudContainer variant="default" label="Modal Dialog">
          <div className="space-y-4">
            <HudButton variant="default" onClick={() => setModalOpen(true)}>
              Open Modal
            </HudButton>

            <HudModal
              open={modalOpen}
              onClose={() => setModalOpen(false)}
              title="Mission Briefing"
              footer={
                <div className="flex gap-2 justify-end">
                  <HudButton variant="outline" onClick={() => setModalOpen(false)}>
                    Cancel
                  </HudButton>
                  <HudButton variant="default" onClick={() => setModalOpen(false)}>
                    Confirm
                  </HudButton>
                </div>
              }
            >
              <div className="space-y-4">
                <p>
                  <strong>CLASSIFIED INFORMATION</strong>
                </p>
                <p>Mission Code: ALPHA-7-BRAVO</p>
                <p>Objective: Infiltrate enemy compound and retrieve intelligence data.</p>
                <p>Risk Level: HIGH</p>
                <p>Estimated Duration: 72 hours</p>
                <p>
                  This is a high-priority mission requiring immediate action. All agents must be briefed and ready for
                  deployment within 24 hours.
                </p>
              </div>
            </HudModal>
          </div>
        </HudContainer>

        {/* Tooltips and Dropdowns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HudContainer variant="panel" label="Tooltips">
            <div className="flex flex-wrap gap-4">
              <HudTooltip content="Top tooltip" position="top">
                <HudButton variant="outline">
                  Hover Top
                </HudButton>
              </HudTooltip>

              <HudTooltip content="Bottom tooltip" position="bottom">
                <HudButton variant="outline" corners>
                  Hover Bottom
                </HudButton>
              </HudTooltip>

              <HudTooltip content="Left tooltip" position="left">
                <HudButton variant="outline" corners>
                  Hover Left
                </HudButton>
              </HudTooltip>

              <HudTooltip content="Right tooltip" position="right">
                <HudButton variant="outline" corners>
                  Hover Right
                </HudButton>
              </HudTooltip>
            </div>
          </HudContainer>

          <HudContainer variant="tabbed" label="Dropdown Menu">
            <div className="flex gap-4">
              <HudDropdown
                trigger={
                  <HudButton variant="hud" corners glow>
                    Actions
                  </HudButton>
                }
                items={[
                  {
                    label: "View Details",
                    onClick: () => console.log("View"),
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Edit Mission",
                    onClick: () => console.log("Edit"),
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 14L6 10L10 14M10 2L14 6L6 14L2 10L10 2Z" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                  {
                    label: "Delete",
                    onClick: () => console.log("Delete"),
                    disabled: true,
                    icon: (
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M2 4H14M6 4V2H10V4M4 4V14H12V4" stroke="currentColor" strokeWidth="2" />
                      </svg>
                    ),
                  },
                ]}
                corners
              />

              <HudDropdown
                trigger={
                  <HudButton variant="outline" corners>
                    Settings
                  </HudButton>
                }
                items={[
                  { label: "Profile", onClick: () => console.log("Profile") },
                  { label: "Preferences", onClick: () => console.log("Preferences") },
                  { label: "Security", onClick: () => console.log("Security") },
                  { label: "Logout", onClick: () => console.log("Logout") },
                ]}
                corners
              />
            </div>
          </HudContainer>
        </div>

        {/* Accordion */}
        <HudContainer variant="angular" label="Accordion">
          <HudAccordion
            items={[
              {
                title: "Mission Parameters",
                content: (
                  <div className="space-y-2 pt-3">
                    <p>Location: Eastern Europe</p>
                    <p>Duration: 72 hours</p>
                    <p>Team Size: 4 agents</p>
                    <p>Equipment: Standard field kit + specialized surveillance gear</p>
                  </div>
                ),
                defaultOpen: true,
              },
              {
                title: "Objectives",
                content: (
                  <div className="space-y-2 pt-3">
                    <p>1. Infiltrate target facility</p>
                    <p>2. Locate and secure intelligence data</p>
                    <p>3. Extract without detection</p>
                    <p>4. Report findings to command</p>
                  </div>
                ),
              },
              {
                title: "Risk Assessment",
                content: (
                  <div className="space-y-2 pt-3">
                    <p>Threat Level: HIGH</p>
                    <p>Security: Heavy armed presence</p>
                    <p>Surveillance: Advanced monitoring systems</p>
                    <p>Contingency: Extraction team on standby</p>
                  </div>
                ),
              },
            ]}
            corners
            allowMultiple
          />
        </HudContainer>

        {/* Table */}
        <HudContainer variant="striped" label="Data Table">
          <HudTable
            columns={[
              { key: "id", label: "Agent ID", width: "120px" },
              { key: "name", label: "Code Name", width: "200px" },
              { key: "status", label: "Status" },
              { key: "missions", label: "Missions" },
              { key: "success", label: "Success Rate" },
            ]}
            data={[
              { id: "G-001", name: "GHOST FIRE", status: "Active", missions: "127", success: "94.2%" },
              { id: "G-002", name: "SHADOW HUNTER", status: "Active", missions: "98", success: "91.8%" },
              { id: "G-003", name: "NIGHT STALKER", status: "Deployed", missions: "156", success: "96.1%" },
              { id: "G-004", name: "SILENT BLADE", status: "Active", missions: "203", success: "97.5%" },
              { id: "G-005", name: "DARK VENGEANCE", status: "Standby", missions: "89", success: "89.9%" },
              { id: "G-006", name: "PHANTOM STRIKE", status: "Active", missions: "134", success: "93.3%" },
            ]}
            corners
            striped
            hoverable
          />
        </HudContainer>

        {/* Avatars */}
        <HudContainer variant="accent" label="Avatars">
          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono text-hud-text-secondary mb-3 uppercase">Sizes</p>
              <div className="flex items-end gap-4">
                <HudAvatar fallback="S" size="sm" corners />
                <HudAvatar fallback="M" size="md" corners />
                <HudAvatar fallback="L" size="lg" corners />
                <HudAvatar fallback="XL" size="xl" corners glow />
              </div>
            </div>

            <div>
              <p className="text-xs font-mono text-hud-text-secondary mb-3 uppercase">Status Indicators</p>
              <div className="flex items-center gap-4">
                <HudAvatar fallback="ON" size="lg" corners status="online" />
                <HudAvatar fallback="OF" size="lg" corners status="offline" />
                <HudAvatar fallback="AW" size="lg" corners status="away" />
                <HudAvatar fallback="BS" size="lg" corners status="busy" />
              </div>
            </div>

            <div>
              <p className="text-xs font-mono text-hud-text-secondary mb-3 uppercase">Agent Profiles</p>
              <div className="flex items-center gap-4">
                <HudAvatar fallback="GF" size="lg" corners glow status="online" />
                <HudAvatar fallback="SH" size="lg" corners status="active" />
                <HudAvatar fallback="NS" size="lg" corners status="away" />
                <HudAvatar fallback="SB" size="lg" corners glow status="online" />
              </div>
            </div>
          </div>
        </HudContainer>
      </div>
    </div>
  )
}
