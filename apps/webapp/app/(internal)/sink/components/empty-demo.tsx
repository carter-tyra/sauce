import { IconArrowUpRight, IconFolderCode } from "@tabler/icons-react"
import { PlusIcon, SearchIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import {
  HudDialog,
  HudDialogContent,
  HudDialogDescription,
  HudDialogHeader,
  HudDialogTitle,
  HudDialogTrigger,
} from "@/registry/sauce/ui/hud-dialog"
import {
  HudEmpty,
  HudEmptyContent,
  HudEmptyDescription,
  HudEmptyHeader,
  HudEmptyMedia,
  HudEmptyTitle,
} from "@/registry/sauce/ui/hud-empty"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import { HudKbd } from "@/registry/sauce/ui/hud-kbd"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

export function EmptyDemo() {
  return (
    <div className="grid w-full gap-8">
      <HudEmpty className="min-h-[80svh]">
        <HudEmptyHeader>
          <HudEmptyMedia variant="icon">
            <IconFolderCode />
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
              Learn more <IconArrowUpRight />
            </a>
          </HudButton>
        </HudEmptyContent>
      </HudEmpty>
      <HudEmpty className="bg-muted min-h-[80svh]">
        <HudEmptyHeader>
          <HudEmptyTitle>No results found</HudEmptyTitle>
          <HudEmptyDescription>
            No results found for your search. Try adjusting your search terms.
          </HudEmptyDescription>
        </HudEmptyHeader>
        <HudEmptyContent>
          <HudButton>Try again</HudButton>
          <HudButton variant="link" asChild className="text-muted-foreground">
            <a href="#">
              Learn more <IconArrowUpRight />
            </a>
          </HudButton>
        </HudEmptyContent>
      </HudEmpty>
      <HudEmpty className="min-h-[80svh] border">
        <HudEmptyHeader>
          <HudEmptyTitle>404 - Not Found</HudEmptyTitle>
          <HudEmptyDescription>
            The page you&apos;re looking for doesn&apos;t exist. Try searching
            for what you need below.
          </HudEmptyDescription>
        </HudEmptyHeader>
        <HudEmptyContent>
          <HudInputGroup className="w-3/4">
            <HudInputGroupInput placeholder="Try searching for pages..." />
            <HudInputGroupAddon>
              <SearchIcon />
            </HudInputGroupAddon>
            <HudInputGroupAddon align="inline-end">
              <HudKbd>/</HudKbd>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudEmptyDescription>
            Need help? <a href="#">Contact support</a>
          </HudEmptyDescription>
        </HudEmptyContent>
      </HudEmpty>
      <HudEmpty className="min-h-[80svh]">
        <HudEmptyHeader>
          <HudEmptyTitle>Nothing to see here</HudEmptyTitle>
          <HudEmptyDescription>
            No posts have been created yet. Get started by{" "}
            <a href="#">creating your first post</a> to share with the
            community.
          </HudEmptyDescription>
        </HudEmptyHeader>
        <HudEmptyContent>
          <HudButton variant="outline">
            <PlusIcon />
            New Post
          </HudButton>
        </HudEmptyContent>
      </HudEmpty>
      <div className="bg-muted flex min-h-[800px] items-center justify-center rounded-lg p-20">
        <HudCard className="max-w-sm">
          <HudCardContent>
            <HudEmpty className="p-4">
              <HudEmptyHeader>
                <HudEmptyTitle>404 - Not Found</HudEmptyTitle>
                <HudEmptyDescription>
                  The page you&apos;re looking for doesn&apos;t exist. Try
                  searching for what you need below.
                </HudEmptyDescription>
              </HudEmptyHeader>
              <HudEmptyContent>
                <HudInputGroup className="w-3/4">
                  <HudInputGroupInput placeholder="Try searching for pages..." />
                  <HudInputGroupAddon>
                    <SearchIcon />
                  </HudInputGroupAddon>
                  <HudInputGroupAddon align="inline-end">
                    <HudKbd>/</HudKbd>
                  </HudInputGroupAddon>
                </HudInputGroup>
                <HudEmptyDescription>
                  Need help? <a href="#">Contact support</a>
                </HudEmptyDescription>
              </HudEmptyContent>
            </HudEmpty>
          </HudCardContent>
        </HudCard>
      </div>
      <div className="bg-muted flex min-h-[800px] items-center justify-center rounded-lg p-20">
        <HudCard className="max-w-sm">
          <HudCardContent>
            <HudEmpty className="p-4">
              <HudEmptyHeader>
                <HudEmptyMedia variant="icon">
                  <IconFolderCode />
                </HudEmptyMedia>
                <HudEmptyTitle>No projects yet</HudEmptyTitle>
                <HudEmptyDescription>
                  You haven&apos;t created any projects yet. Get started by
                  creating your first project.
                </HudEmptyDescription>
              </HudEmptyHeader>
              <HudEmptyContent>
                <div className="flex gap-2">
                  <HudButton asChild>
                    <a href="#">Create project</a>
                  </HudButton>
                  <HudButton variant="outline">Import project</HudButton>
                </div>
                <HudButton
                  variant="link"
                  asChild
                  className="text-muted-foreground"
                >
                  <a href="#">
                    Learn more <IconArrowUpRight />
                  </a>
                </HudButton>
              </HudEmptyContent>
            </HudEmpty>
          </HudCardContent>
        </HudCard>
      </div>
      <div className="grid grid-cols-3 gap-6">
        <div className="flex gap-4">
          <HudDialog>
            <HudDialogTrigger asChild>
              <HudButton>Open Dialog</HudButton>
            </HudDialogTrigger>
            <HudDialogContent>
              <HudDialogHeader className="sr-only">
                <HudDialogTitle>Dialog Title</HudDialogTitle>
                <HudDialogDescription>Dialog Description</HudDialogDescription>
              </HudDialogHeader>
              <HudEmpty className="p-4">
                <HudEmptyHeader>
                  <HudEmptyMedia variant="icon">
                    <IconFolderCode />
                  </HudEmptyMedia>
                  <HudEmptyTitle>No projects yet</HudEmptyTitle>
                  <HudEmptyDescription>
                    You haven&apos;t created any projects yet. Get started by
                    creating your first project.
                  </HudEmptyDescription>
                </HudEmptyHeader>
                <HudEmptyContent>
                  <div className="flex gap-2">
                    <HudButton asChild>
                      <a href="#">Create project</a>
                    </HudButton>
                    <HudButton variant="outline">Import project</HudButton>
                  </div>
                  <HudButton
                    variant="link"
                    asChild
                    className="text-muted-foreground"
                  >
                    <a href="#">
                      Learn more <IconArrowUpRight />
                    </a>
                  </HudButton>
                </HudEmptyContent>
              </HudEmpty>
            </HudDialogContent>
          </HudDialog>
          <HudPopover>
            <HudPopoverTrigger asChild>
              <HudButton variant="outline">Open Popover</HudButton>
            </HudPopoverTrigger>
            <HudPopoverContent className="rounded-2xl p-2">
              <HudEmpty className="rounded-sm p-6">
                <HudEmptyHeader>
                  <HudEmptyTitle>Nothing to see here</HudEmptyTitle>
                  <HudEmptyDescription>
                    No posts have been created yet.{" "}
                    <a href="#">Create your first post</a> to share with the
                    community.
                  </HudEmptyDescription>
                </HudEmptyHeader>
                <HudEmptyContent>
                  <HudButton variant="outline">
                    <PlusIcon />
                    New Post
                  </HudButton>
                </HudEmptyContent>
              </HudEmpty>
            </HudPopoverContent>
          </HudPopover>
        </div>
      </div>
    </div>
  )
}