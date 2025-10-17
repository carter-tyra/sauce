import { IconFolderCode } from "@tabler/icons-react"
import { ArrowUpRightIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudEmpty,
  HudEmptyContent,
  HudEmptyDescription,
  HudEmptyHeader,
  HudEmptyMedia,
  HudEmptyTitle,
} from "@/registry/sauce/ui/hud-empty"

export function HudEmptyDemo() {
  return (
    <HudEmpty>
      <HudEmptyHeader>
        <HudEmptyMedia variant="icon">
          <IconFolderCode />
        </HudEmptyMedia>
        <HudEmptyTitle>No Projects Yet</HudEmptyTitle>
        <HudEmptyDescription>
          You haven&apos;t created any projects yet. Get started by creating
          your first project.
        </HudEmptyDescription>
      </HudEmptyHeader>
      <HudEmptyContent>
        <div className="flex gap-2">
          <HudButton>Create Project</HudButton>
          <HudButton variant="outline">Import Project</HudButton>
        </div>
      </HudEmptyContent>
      <HudButton
        variant="link"
        asChild
        className="text-muted-foreground"
        size="sm"
      >
        <a href="#">
          Learn More <ArrowUpRightIcon />
        </a>
      </HudButton>
    </HudEmpty>
  )
}
