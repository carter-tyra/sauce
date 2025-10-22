"use client"

import { Copy, Download } from "lucide-react"

import {
  Artifact,
  ArtifactAction,
  ArtifactActions,
  ArtifactContent,
  ArtifactDescription,
  ArtifactHeader,
  ArtifactTitle,
} from "@/registry/sauce/ui/hud-ai-artifact"

export default function AiArtifactDemo() {
  return (
    <Artifact>
      <ArtifactHeader>
        <div>
          <ArtifactTitle>System Report</ArtifactTitle>
          <ArtifactDescription>Generated diagnostic data</ArtifactDescription>
        </div>
        <ArtifactActions>
          <ArtifactAction icon={Copy} tooltip="Copy" />
          <ArtifactAction icon={Download} tooltip="Download" />
        </ArtifactActions>
      </ArtifactHeader>
      <ArtifactContent>
        <pre className="text-sm">
          CPU: 45% | Memory: 62% | Disk: 78%
          {"\n"}Network: Active | Status: Operational
        </pre>
      </ArtifactContent>
    </Artifact>
  )
}
