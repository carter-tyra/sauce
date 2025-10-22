import { IconGitBranch } from "@tabler/icons-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonWithIcon() {
  return (
    <HudButton
      variant="outline"
      size="sm"
      className="font-mono text-xs tracking-[-0.03em]"
    >
      <IconGitBranch className="text-foreground-secondary" /> New Branch
    </HudButton>
  )
}
