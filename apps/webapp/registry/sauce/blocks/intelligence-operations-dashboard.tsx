"use client"

import * as React from "react"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudGlobe } from "@/registry/sauce/ui/hud-globe"
import { HudRegionMap } from "@/registry/sauce/ui/hud-region-map"
import { HudTimeline } from "@/registry/sauce/ui/hud-timeline"
import { HudRiskMatrix } from "@/registry/sauce/ui/hud-risk-matrix"
import { cn } from "@/lib/utils"

interface IntelligenceOperationsDashboardProps {
  className?: string
}

export function IntelligenceOperationsDashboard({ className }: IntelligenceOperationsDashboardProps) {
  const [timeFilter, setTimeFilter] = React.useState<"1day" | "1week" | "1month">("1day")

  const agentData = {
    id: "009X3312",
    codeName: "WHISSPERTA",
    age: "null",
    activeUntil: "19/02/2040",
    profileImage: "/wireframe-head-profile.jpg",
  }

  const activityStats = {
    total: 72,
    success: 45,
    failed: 27,
  }

  const riskLevels = [
    { label: "HIGH RISK", count: 30, level: "high" as const },
    { label: "MEDIUM RISK", count: 34, level: "medium" as const },
    { label: "LOW RISK", count: 8, level: "low" as const },
  ]

  const operations = [
    { code: "Omega", description: "Track high-value target in Eastern Europe" },
    { code: "nBva", description: "Infiltrate cybercrime network in Seoul" },
    { code: "5ilentiira", description: "Intercept illegal arms trade in Libya" },
    { code: "Omega", description: "Track high-value target in Eastern Europe" },
    { code: "gh0stline", description: "Monitor rogue agent communications in Berlin" },
    { code: "ii0nwing", description: "Support covert extraction in South America" },
    { code: "ii0nwing", description: "Support covert extraction in South America" },
  ]

  const timelineData = [
    { date: "06/22", intensity: 0.3 },
    { date: "06/23", intensity: 0.5 },
    { date: "06/24", intensity: 0.4 },
    { date: "06/25", intensity: 0.6 },
    { date: "06/26", intensity: 0.3 },
    { date: "06/27", intensity: 0.7 },
    { date: "06/28", intensity: 0.5 },
    { date: "06/29", intensity: 0.4 },
  ]

  return (
    <div className={cn("w-full h-screen bg-background p-4 font-mono overflow-hidden", className)}>
      {/* Main container with corner brackets */}
      <HudContainer variant="default" className="w-full h-full p-6">
        <div className="grid grid-cols-[300px_1fr_320px] gap-6 h-full">
          {/* Left Column */}
          <div className="space-y-6 overflow-y-auto">
            {/* Agent Details */}
            <HudContainer variant="default" className="p-4">
              <h3 className="text-sm font-bold mb-1">Agent Details</h3>
              <p className="text-[10px] text-muted-foreground mb-4">Detailed dossier of intelligence personnel</p>

              <div className="space-y-4">
                {/* Profile Image with corner brackets */}
                <HudContainer variant="notched" cornerSize="sm" className="w-24 h-24 mx-auto">
                  <div className="w-full h-full bg-foreground/5 flex items-center justify-center">
                    <svg width="80" height="80" viewBox="0 0 80 80" className="text-foreground opacity-40">
                      <ellipse cx="40" cy="30" rx="15" ry="18" fill="none" stroke="currentColor" strokeWidth="1" />
                      <path
                        d="M 25 30 L 25 45 Q 25 55 40 55 Q 55 55 55 45 L 55 30"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <circle cx="35" cy="28" r="2" fill="currentColor" />
                      <circle cx="45" cy="28" r="2" fill="currentColor" />
                      <path d="M 35 35 Q 40 38 45 35" fill="none" stroke="currentColor" strokeWidth="1" />
                    </svg>
                  </div>
                </HudContainer>

                <div className="space-y-2 text-xs">
                  <div className="text-lg font-bold tracking-wider">AGENT {agentData.id}</div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">» AGE</span>
                    <span>: {agentData.age}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">» CODE NAME</span>
                    <span>: {agentData.codeName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">» ACTIVE UNTIL</span>
                    <span>: {agentData.activeUntil}</span>
                  </div>
                </div>
              </div>
            </HudContainer>

            {/* Agent Activity */}
            <HudContainer variant="default" className="p-4">
              <h3 className="text-sm font-bold mb-4">Agent Activity</h3>

              <div className="flex items-center gap-4 mb-4">
                <div className="text-center">
                  <div className="text-[10px] text-muted-foreground mb-1">Total ▼</div>
                  <div className="text-3xl font-bold">{activityStats.total}</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-muted-foreground mb-1">Success ▼</div>
                  <div className="text-3xl font-bold">{activityStats.success}</div>
                </div>
                <div className="text-center">
                  <div className="text-[10px] text-muted-foreground mb-1">Failed ▼</div>
                  <div className="text-3xl font-bold">{activityStats.failed}</div>
                </div>
              </div>

              <HudRiskMatrix risks={riskLevels} />
            </HudContainer>

            {/* Brief Announcement */}
            <HudContainer variant="default" className="p-4">
              <h3 className="text-sm font-bold mb-4">Brief Announcement..</h3>
              <div className="relative h-32 flex items-center justify-center">
                <svg width="120" height="120" viewBox="0 0 120 120" className="text-foreground opacity-30">
                  <circle cx="40" cy="40" r="25" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="70" cy="50" r="30" fill="none" stroke="currentColor" strokeWidth="1" />
                  <circle cx="55" cy="75" r="20" fill="none" stroke="currentColor" strokeWidth="1" />
                  <line x1="40" y1="40" x2="70" y2="50" stroke="currentColor" strokeWidth="0.5" />
                  <line x1="70" y1="50" x2="55" y2="75" stroke="currentColor" strokeWidth="0.5" />
                </svg>
                <div className="absolute right-0 top-0 text-[8px] text-muted-foreground space-y-1">
                  <div>1231..</div>
                  <div>54.50</div>
                  <div>..</div>
                  <div>4.</div>
                  <div>54</div>
                  <div>87867</div>
                  <div>4.</div>
                  <div>..</div>
                  <div>546..</div>
                  <div>..4..</div>
                  <div>4657..</div>
                  <div>8.2..</div>
                </div>
              </div>
            </HudContainer>
          </div>

          {/* Center Column */}
          <div className="space-y-4 overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-xl font-bold tracking-wider">Target Operation...</h2>
              </div>
              <div className="flex gap-2">
                <HudButton
                  variant={timeFilter === "1day" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeFilter("1day")}
                >
                  1 Day
                </HudButton>
                <HudButton
                  variant={timeFilter === "1week" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeFilter("1week")}
                >
                  1 Week
                </HudButton>
                <HudButton
                  variant={timeFilter === "1month" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeFilter("1month")}
                >
                  1 Month
                </HudButton>
              </div>
            </div>

            {/* Globe and Maps */}
            <div className="relative">
              <HudGlobe
                size={500}
                markers={[
                  { lat: 40, lng: -30 },
                  { lat: -10, lng: 20 },
                ]}
              />

              {/* USA Inset */}
              <HudContainer variant="default" className="absolute top-4 left-4 p-3 w-48">
                <HudRegionMap region="usa" size={140} marker={{ x: 100, y: 70 }} />
                <div className="mt-2">
                  <div className="text-xs font-bold text-destructive">USA</div>
                  <p className="text-[9px] text-muted-foreground mt-1 leading-tight">
                    Intelligence confirms the world's most notorious drug trafficker was last seen in this area 30
                    minutes ago. Surveillance teams are on high alert.
                  </p>
                </div>
              </HudContainer>

              {/* Africa Inset */}
              <HudContainer variant="default" className="absolute bottom-4 right-4 p-3 w-48">
                <div className="mb-2">
                  <div className="text-xs font-bold">Target Operation</div>
                </div>
                <HudRegionMap region="africa" size={120} marker={{ x: 100, y: 80 }} />
                <div className="mt-2">
                  <div className="text-xs font-bold text-destructive">AFRICA</div>
                  <p className="text-[9px] text-muted-foreground mt-1 leading-tight">
                    A high-level cyberattack was traced back to a hidden server farm in this district just 20 minutes
                    ago. Counterintelligence teams are mobilizing.
                  </p>
                </div>
              </HudContainer>
            </div>

            {/* Timeline */}
            <HudContainer variant="default" className="p-4">
              <HudTimeline events={timelineData} height={40} />
            </HudContainer>
          </div>

          {/* Right Column */}
          <div className="space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-bold">
                Operations List <span className="text-destructive">(20)</span>
              </h3>
              <p className="text-[9px] text-muted-foreground">4 updates in the previous 24 hours</p>
            </div>

            <div className="space-y-3">
              {operations.map((op, i) => (
                <HudContainer key={i} variant="default" className="p-3">
                  <div className="space-y-2">
                    <div className="text-[10px] text-muted-foreground">Mission Code: {op.code}</div>
                    <p className="text-xs leading-relaxed">{op.description}</p>
                    <div className="flex gap-2 pt-2">
                      <HudButton variant="outline" size="sm" className="flex-1 text-[10px]">
                        Details
                      </HudButton>
                      <HudButton variant="default" size="sm" className="flex-1 text-[10px]">
                        Join Mission »
                      </HudButton>
                    </div>
                  </div>
                </HudContainer>
              ))}
            </div>
          </div>
        </div>
      </HudContainer>
    </div>
  )
}
