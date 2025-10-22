"use client"

import * as React from "react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudGlobe } from "@/registry/sauce/ui/hud-globe"
import { HudRegionMap } from "@/registry/sauce/ui/hud-region-map"
import { HudRiskMatrix } from "@/registry/sauce/ui/hud-risk-matrix"
import { HudTimeline } from "@/registry/sauce/ui/hud-timeline"

interface IntelligenceOperationsDashboardProps {
  className?: string
}

export function IntelligenceOperationsDashboard({
  className,
}: IntelligenceOperationsDashboardProps) {
  const [timeFilter, setTimeFilter] = React.useState<
    "1day" | "1week" | "1month"
  >("1day")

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
    {
      code: "5ilentiira",
      description: "Intercept illegal arms trade in Libya",
    },
    { code: "Omega", description: "Track high-value target in Eastern Europe" },
    {
      code: "gh0stline",
      description: "Monitor rogue agent communications in Berlin",
    },
    {
      code: "ii0nwing",
      description: "Support covert extraction in South America",
    },
    {
      code: "ii0nwing",
      description: "Support covert extraction in South America",
    },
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
    <div
      className={cn(
        "bg-background h-screen w-full overflow-hidden p-4 font-mono",
        className
      )}
    >
      {/* Main container with corner brackets */}
      <HudContainer variant="default" className="h-full w-full p-6">
        <div className="grid h-full grid-cols-[300px_1fr_320px] gap-6">
          {/* Left Column */}
          <div className="space-y-6 overflow-y-auto">
            {/* Agent Details */}
            <HudContainer variant="default" className="p-4">
              <h3 className="mb-1 text-sm font-bold">Agent Details</h3>
              <p className="text-muted-foreground mb-4 text-[10px]">
                Detailed dossier of intelligence personnel
              </p>

              <div className="space-y-4">
                {/* Profile Image with corner brackets */}
                <HudContainer
                  variant="notched"
                  cornerSize="sm"
                  className="mx-auto h-24 w-24"
                >
                  <div className="bg-foreground/5 flex h-full w-full items-center justify-center">
                    <svg
                      width="80"
                      height="80"
                      viewBox="0 0 80 80"
                      className="text-foreground opacity-40"
                    >
                      <ellipse
                        cx="40"
                        cy="30"
                        rx="15"
                        ry="18"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <path
                        d="M 25 30 L 25 45 Q 25 55 40 55 Q 55 55 55 45 L 55 30"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                      <circle cx="35" cy="28" r="2" fill="currentColor" />
                      <circle cx="45" cy="28" r="2" fill="currentColor" />
                      <path
                        d="M 35 35 Q 40 38 45 35"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1"
                      />
                    </svg>
                  </div>
                </HudContainer>

                <div className="space-y-2 text-xs">
                  <div className="text-lg font-bold tracking-wider">
                    AGENT {agentData.id}
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">» AGE</span>
                    <span>: {agentData.age}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">» CODE NAME</span>
                    <span>: {agentData.codeName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-muted-foreground">
                      » ACTIVE UNTIL
                    </span>
                    <span>: {agentData.activeUntil}</span>
                  </div>
                </div>
              </div>
            </HudContainer>

            {/* Agent Activity */}
            <HudContainer variant="default" className="p-4">
              <h3 className="mb-4 text-sm font-bold">Agent Activity</h3>

              <div className="mb-4 flex items-center gap-4">
                <div className="text-center">
                  <div className="text-muted-foreground mb-1 text-[10px]">
                    Total ▼
                  </div>
                  <div className="text-3xl font-bold">
                    {activityStats.total}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-muted-foreground mb-1 text-[10px]">
                    Success ▼
                  </div>
                  <div className="text-3xl font-bold">
                    {activityStats.success}
                  </div>
                </div>
                <div className="text-center">
                  <div className="text-muted-foreground mb-1 text-[10px]">
                    Failed ▼
                  </div>
                  <div className="text-3xl font-bold">
                    {activityStats.failed}
                  </div>
                </div>
              </div>

              <HudRiskMatrix risks={riskLevels} />
            </HudContainer>

            {/* Brief Announcement */}
            <HudContainer variant="default" className="p-4">
              <h3 className="text-foreground-secondary mb-4 font-mono text-xs font-bold tracking-[-0.03em]">
                Brief Announcement..
              </h3>
              <div className="relative flex h-32 items-center justify-center">
                <svg
                  width="120"
                  height="120"
                  viewBox="0 0 120 120"
                  className="text-foreground opacity-30"
                >
                  <circle
                    cx="40"
                    cy="40"
                    r="25"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <circle
                    cx="70"
                    cy="50"
                    r="30"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <circle
                    cx="55"
                    cy="75"
                    r="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                  />
                  <line
                    x1="40"
                    y1="40"
                    x2="70"
                    y2="50"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                  <line
                    x1="70"
                    y1="50"
                    x2="55"
                    y2="75"
                    stroke="currentColor"
                    strokeWidth="0.5"
                  />
                </svg>
                <div className="text-foreground-secondary text-muted-foreground absolute top-0 right-0 space-y-1 font-mono text-xs tracking-[-0.03em]">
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
                <h2 className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                  Target Operation...
                </h2>
              </div>
              <div className="flex gap-2">
                <HudButton
                  variant={timeFilter === "1day" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeFilter("1day")}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  1 Day
                </HudButton>
                <HudButton
                  variant={timeFilter === "1week" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeFilter("1week")}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
                >
                  1 Week
                </HudButton>
                <HudButton
                  variant={timeFilter === "1month" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setTimeFilter("1month")}
                  className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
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
              <HudContainer
                variant="default"
                className="absolute top-4 left-4 w-48 p-3"
              >
                <HudRegionMap
                  region="usa"
                  size={140}
                  marker={{ x: 100, y: 70 }}
                />
                <div className="mt-2">
                  <div className="text-destructive text-xs font-bold">USA</div>
                  <p className="text-muted-foreground mt-1 text-[9px] leading-tight">
                    Intelligence confirms the world's most notorious drug
                    trafficker was last seen in this area 30 minutes ago.
                    Surveillance teams are on high alert.
                  </p>
                </div>
              </HudContainer>

              {/* Africa Inset */}
              <HudContainer
                variant="default"
                className="absolute right-4 bottom-4 w-48 p-3"
              >
                <div className="mb-2">
                  <div className="text-xs font-bold">Target Operation</div>
                </div>
                <HudRegionMap
                  region="africa"
                  size={120}
                  marker={{ x: 100, y: 80 }}
                />
                <div className="mt-2">
                  <div className="text-destructive text-xs font-bold">
                    AFRICA
                  </div>
                  <p className="text-muted-foreground mt-1 text-[9px] leading-tight">
                    A high-level cyberattack was traced back to a hidden server
                    farm in this district just 20 minutes ago.
                    Counterintelligence teams are mobilizing.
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
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-foreground-secondary font-mono text-xs font-bold tracking-[-0.03em]">
                Operations List <span className="text-destructive">(20)</span>
              </h3>
              <p className="text-muted-foreground font-mono text-[9px]">
                4 updates in the previous 24 hours
              </p>
            </div>

            <div className="space-y-3">
              {operations.map((op, i) => (
                <HudContainer key={i} variant="default" className="p-3">
                  <div className="space-y-2">
                    <div className="text-muted-foreground font-mono text-[10px]">
                      Mission Code: {op.code}
                    </div>
                    <p className="text-xs leading-relaxed">{op.description}</p>
                    <div className="flex gap-2 pt-2">
                      <HudButton
                        variant="outline"
                        size="sm"
                        className="text-foreground-secondary flex-1 font-mono text-xs text-[10px] tracking-[-0.03em]"
                      >
                        Details
                      </HudButton>
                      <HudButton
                        variant="default"
                        size="sm"
                        className="text-foreground-secondary flex-1 font-mono text-xs text-[10px] tracking-[-0.03em]"
                      >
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
