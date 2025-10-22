import { ArrowRightIcon } from "lucide-react"

import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudEmpty,
  HudEmptyContent,
  HudEmptyDescription,
  HudEmptyHeader,
  HudEmptyMedia,
  HudEmptyTitle,
} from "@/registry/sauce/ui/hud-empty"
import { Field, FieldLabel } from "@/registry/sauce/ui/hud-field"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import { HudSpinner } from "@/registry/sauce/ui/hud-spinner"

export function SpinnerDemo() {
  return (
    <div className="flex w-full flex-col gap-12">
      <div className="flex items-center gap-6">
        <HudSpinner />
        <HudSpinner className="size-8" />
      </div>
      <div className="flex items-center gap-6">
        <HudButton>
          <HudSpinner /> Submit
        </HudButton>
        <HudButton disabled>
          <HudSpinner /> Disabled
        </HudButton>
        <HudButton size="sm">
          <HudSpinner /> Small
        </HudButton>
        <HudButton variant="outline" disabled>
          <HudSpinner /> Outline
        </HudButton>
        <HudButton variant="outline" size="icon" disabled>
          <HudSpinner />
          <span className="sr-only">Loading...</span>
        </HudButton>
        <HudButton variant="destructive" disabled>
          <HudSpinner />
          Remove
        </HudButton>
      </div>
      <div className="flex items-center gap-6">
        <HudBadge>
          <HudSpinner />
          HudBadge
        </HudBadge>
        <HudBadge variant="secondary">
          <HudSpinner />
          HudBadge
        </HudBadge>
        <HudBadge variant="destructive">
          <HudSpinner />
          HudBadge
        </HudBadge>
        <HudBadge variant="outline">
          <HudSpinner />
          HudBadge
        </HudBadge>
      </div>
      <div className="flex max-w-xs items-center gap-6">
        <Field>
          <FieldLabel htmlFor="input-group-spinner">Input Group</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-group-spinner" />
            <HudInputGroupAddon>
              <HudSpinner />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
      </div>
      <HudEmpty className="min-h-[80svh]">
        <HudEmptyHeader>
          <HudEmptyMedia variant="icon">
            <HudSpinner />
          </HudEmptyMedia>
          <HudEmptyTitle>No projects yet</HudEmptyTitle>
          <HudEmptyDescription>
            You haven&apos;t created any projects yet. Get started by creating
            your first project.
          </HudEmptyDescription>
        </HudEmptyHeader>
        <HudEmptyContent>
          <div className="flex gap-2">
            <HudButton asChild>
              <a href="#">Create project</a>
            </HudButton>
            <HudButton variant="outline">Import project</HudButton>
          </div>
          <HudButton variant="link" asChild className="text-muted-foreground">
            <a href="#">
              Learn more <ArrowRightIcon />
            </a>
          </HudButton>
        </HudEmptyContent>
      </HudEmpty>
    </div>
  )
}