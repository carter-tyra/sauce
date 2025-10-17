import { IconGitBranch } from "@tabler/icons-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"

export default function ButtonWithIcon() {
  return (
    <HudButton variant="outline" size="sm">
      <IconGitBranch /> New Branch
    </HudButton>
  )
}
