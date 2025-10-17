"use client"

import * as React from "react"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudWireframe } from "@/registry/sauce/ui/hud-wireframe"

interface AgentDataOverviewProps {
  className?: string
}

export function AgentDataOverview({ className }: AgentDataOverviewProps) {
  const [selectedAgent, setSelectedAgent] = React.useState<string | null>(null)

  const agents = [
    { id: "G-078W", name: "VENGEFUL SPIRIT" },
    { id: "G-079X", name: "OBSIDIAN SENTINEL" },
    { id: "G-080Y", name: "GHOSTLY FURY" },
    { id: "G-081Z", name: "CURSED REVENANT" },
    { id: "G-082A", name: "VENOMOUS SHADE" },
    { id: "G-083B", name: "MYSTIC ENIGMA" },
    { id: "G-084C", name: "WRAITH AVENGER" },
    { id: "G-085D", name: "SPECTRAL FURY" },
    { id: "G-086E", name: "PHANTOM STRIKE" },
    { id: "G-087F", name: "DARK VENGEANCE" },
    { id: "G-088G", name: "ECLIPSE WARDEN" },
    { id: "G-089H", name: "SILENT BLADE" },
    { id: "G-090I", name: "SHADOW HUNTER" },
    { id: "G-091J", name: "CRIMSON WHISPER" },
    { id: "G-092K", name: "NIGHT STALKER" },
    { id: "G-094M", name: "GHOST FIRE" },
  ]

  const activityLog = [
    {
      timestamp: "25/06/2025 09:29",
      agent: "gh0st f1re",
      action: "completed mission in",
      location: "Berlin",
      with: "zer0 N1gh",
    },
    {
      timestamp: "25/06/2025 08:12",
      agent: "dr4g0n V3in",
      action: "extracted high-value target in",
      location: "Cairo",
    },
    {
      timestamp: "24/06/2025 22:55",
      agent: "sn4ke Sh4de",
      action: "lost communication in",
      location: "Havana",
    },
  ]

  const chatLog = [
    {
      timestamp: "2025-06-17 14:23 UTC",
      message: "[AGNT:gh0stf1re] :: INIT >> ΔΔΔ loading secure channel",
    },
    {
      timestamp: "",
      message: "CHK2 | 1231.9085454.500...xR3",
    },
    {
      timestamp: "",
      message: "KEY LOCKED",
    },
    {
      timestamp: "",
      message: "MSG >> '...mission override initiated... awaiting delta node clearance'",
    },
    {
      timestamp: "2025-06-17 14:34 UTC",
      message: "[AGNT:zer0N1ght] :: RESP >> ...ACK...syncing #sd6.⬤",
    },
    {
      timestamp: "",
      message: "NODE-4: 87867 ⬤ ▬▬▬▬▬▬▬▬▬ loading",
    },
    {
      timestamp: "",
      message: "DATA/ENCRYPT >> ..4.. %complete",
    },
    {
      timestamp: "",
      message: "'loc beacon 7A ⊳ pinged ⋄ receiving trace logs'",
    },
    {
      timestamp: "2025-06-17 14:37 UTC",
      message: "[AGNT:bl4ckRaven] :: relay @ channel 9.2...xΔΔ",
    },
    {
      timestamp: "",
      message: "SYSTEM WARNING :: *** UNUSUAL TRAFFIC FROM NODE-6",
    },
    {
      timestamp: "",
      message: "~ DECRYPT LOG: *requesting visual on suspect-41 ~ triangulating path...",
    },
    {
      timestamp: "2025-06-17 14:39 UTC",
      message: "SYSTEM WARNING :: *** UNUSUAL TRAFFIC FROM NODE-6",
    },
    {
      timestamp: "",
      message: "~ attempting firewall reroute ::: [ACCESS CODE 4657...⊡#]",
    },
    {
      timestamp: "",
      message: "~ backup relay :: standby channel 9-8 activated",
    },
  ]

  return (
    <div className={className}>
      {/* Header */}
      <HudContainer variant="panel" className="mb-4">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-4">
            <HudButton variant="ghost" size="sm">
              ≪
            </HudButton>
            <div>
              <h1 className="text-xl font-bold uppercase tracking-wider">AGENT DATA OVERVIEW</h1>
              <p className="text-xs text-muted-foreground">Last Update 05/06/2025 20:00</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <HudBadge variant="outline">JM</HudBadge>
            <HudBadge variant="outline">SW</HudBadge>
            <HudBadge variant="outline">RW</HudBadge>
            <HudButton variant="ghost" size="sm">
              ↻
            </HudButton>
            <HudButton variant="ghost" size="sm">
              ⇄
            </HudButton>
            <HudButton variant="ghost" size="sm">
              ⊕
            </HudButton>
          </div>
        </div>
      </HudContainer>

      {/* Main Content Grid */}
      <div className="grid grid-cols-12 gap-4">
        {/* Left HudSidebar - Agent Allocation */}
        <div className="col-span-3 space-y-4">
          <HudContainer variant="default" className="p-4">
            <h2 className="text-sm font-bold uppercase mb-4">Agent Allocation</h2>
            <div className="grid grid-cols-3 gap-2 mb-4">
              <div className="text-center">
                <div className="text-3xl font-bold">190</div>
                <div className="text-[10px] text-muted-foreground">Active Field..</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">990</div>
                <div className="text-[10px] text-muted-foreground">Undercover..</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold">290</div>
                <div className="text-[10px] text-muted-foreground">Training..</div>
              </div>
            </div>
          </HudContainer>

          <HudContainer variant="default" className="p-4">
            <div className="grid grid-cols-2 gap-2 text-xs font-bold uppercase mb-3 pb-2 border-b border-border">
              <div>Agent ID</div>
              <div>Agent Identifier</div>
            </div>
            <div className="space-y-1 max-h-[500px] overflow-y-auto">
              {agents.map((agent) => (
                <button
                  key={agent.id}
                  onClick={() => setSelectedAgent(agent.id)}
                  className={`w-full grid grid-cols-2 gap-2 text-xs py-2 px-2 hover:bg-foreground/5 transition-colors ${
                    selectedAgent === agent.id ? "bg-foreground/10" : ""
                  }`}
                >
                  <div className="text-left">{agent.id}</div>
                  <div className="text-left text-muted-foreground">{agent.name}</div>
                </button>
              ))}
            </div>
          </HudContainer>
        </div>

        {/* Center Content */}
        <div className="col-span-6 space-y-4">
          {/* Activity Log */}
          <HudContainer variant="default" className="p-4">
            <h2 className="text-sm font-bold uppercase mb-4">Activity Log</h2>
            <div className="space-y-2">
              {activityLog.map((log, i) => (
                <div key={i} className="text-xs py-2 border-b border-border/50 last:border-0">
                  <span className="text-muted-foreground">{log.timestamp}</span>
                  {" - Agent "}
                  <span className="font-bold">{log.agent}</span>{" "}
                  <span className="text-muted-foreground">{log.action}</span>{" "}
                  <span className="font-bold">{log.location}</span>
                  {log.with && (
                    <>
                      {" with agent "}
                      <span className="font-bold">{log.with}</span>
                    </>
                  )}
                </div>
              ))}
            </div>
          </HudContainer>

          {/* Mission Activity Chart */}
          <HudContainer variant="default" className="p-4">
            <h2 className="text-sm font-bold uppercase mb-4">Mission Activity Overview</h2>
            <div className="relative h-48">
              <svg className="w-full h-full" viewBox="0 0 600 200">
                {/* Grid lines */}
                <line x1="0" y1="40" x2="600" y2="40" stroke="currentColor" strokeOpacity="0.1" />
                <line x1="0" y1="80" x2="600" y2="80" stroke="currentColor" strokeOpacity="0.1" />
                <line x1="0" y1="120" x2="600" y2="120" stroke="currentColor" strokeOpacity="0.1" />
                <line x1="0" y1="160" x2="600" y2="160" stroke="currentColor" strokeOpacity="0.1" />

                {/* Y-axis labels */}
                <text x="10" y="35" className="text-[10px] fill-current">
                  500
                </text>
                <text x="10" y="75" className="text-[10px] fill-current">
                  400
                </text>
                <text x="10" y="115" className="text-[10px] fill-current">
                  300
                </text>
                <text x="10" y="155" className="text-[10px] fill-current">
                  200
                </text>

                {/* Solid line */}
                <polyline
                  points="50,100 100,80 150,60 200,90 250,70 300,85 350,75 400,95 450,80 500,100 550,90"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                />

                {/* Dashed line */}
                <polyline
                  points="50,140 100,130 150,135 200,125 250,130 300,128 350,132 400,130 450,135 500,132 550,138"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  strokeOpacity="0.5"
                />

                {/* X-axis labels */}
                <text x="50" y="190" className="text-[10px] fill-current">
                  Jan 28, 2025
                </text>
                <text x="480" y="190" className="text-[10px] fill-current">
                  Feb 28, 2025
                </text>
              </svg>
            </div>
          </HudContainer>

          {/* Mission Information */}
          <HudContainer variant="default" className="p-4">
            <h2 className="text-sm font-bold uppercase mb-4">Mission Information</h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-green-500">▶</span>
                  <span className="text-xs font-bold uppercase">Successful Missions</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">High Risk Mission</span>
                    <span className="font-bold">190</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Medium Risk Mission</span>
                    <span className="font-bold">426</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Low Risk Mission</span>
                    <span className="font-bold">920</span>
                  </div>
                </div>
              </div>
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-red-500">▶</span>
                  <span className="text-xs font-bold uppercase">Failed Missions</span>
                </div>
                <div className="space-y-2 text-xs">
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">High Risk Mission</span>
                    <span className="font-bold">190</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Medium Risk Mission</span>
                    <span className="font-bold">426</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Low Risk Mission</span>
                    <span className="font-bold">920</span>
                  </div>
                </div>
              </div>
            </div>
          </HudContainer>
        </div>

        {/* Right HudSidebar - Encrypted Chat */}
        <div className="col-span-3 space-y-4">
          <HudContainer variant="default" className="p-4">
            <h2 className="text-sm font-bold uppercase mb-4">Encrypted Chat Activity</h2>

            {/* Wireframe Sphere */}
            <div className="flex justify-center mb-4">
              <HudWireframe variant="sphere" size={180} />
            </div>

            {/* Chat Log */}
            <div className="space-y-2 text-[10px] max-h-[400px] overflow-y-auto font-mono">
              {chatLog.map((log, i) => (
                <div key={i} className={log.timestamp ? "mt-3" : ""}>
                  {log.timestamp && <div className="text-muted-foreground mb-1"># {log.timestamp}</div>}
                  <div className={log.timestamp ? "" : "text-muted-foreground pl-2"}>
                    {log.message.includes("WARNING") ? (
                      <span className="text-yellow-500">{log.message}</span>
                    ) : (
                      <span>{log.message}</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
