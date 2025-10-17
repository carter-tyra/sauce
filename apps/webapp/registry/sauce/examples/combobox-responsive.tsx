"use client"

import * as React from "react"

import { useMediaQuery } from "@/hooks/use-media-query"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
} from "@/registry/sauce/ui/hud-command"
import {
  HudDrawer,
  HudDrawerContent,
  HudDrawerTrigger,
} from "@/registry/sauce/ui/hud-drawer"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

type Status = {
  value: string
  label: string
}

const statuses: Status[] = [
  {
    value: "backlog",
    label: "Backlog",
  },
  {
    value: "todo",
    label: "Todo",
  },
  {
    value: "in progress",
    label: "In Progress",
  },
  {
    value: "done",
    label: "Done",
  },
  {
    value: "canceled",
    label: "Canceled",
  },
]

export default function ComboBoxResponsive() {
  const [open, setOpen] = React.useState(false)
  const isDesktop = useMediaQuery("(min-width: 768px)")
  const [selectedStatus, setSelectedStatus] = React.useState<Status | null>(
    null
  )

  if (isDesktop) {
    return (
      <HudPopover open={open} onOpenChange={setOpen}>
        <HudPopoverTrigger asChild>
          <HudButton variant="outline" className="w-[150px] justify-start">
            {selectedStatus ? <>{selectedStatus.label}</> : <>+ Set status</>}
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent className="w-[200px] p-0" align="start">
          <StatusList setOpen={setOpen} setSelectedStatus={setSelectedStatus} />
        </HudPopoverContent>
      </HudPopover>
    )
  }

  return (
    <HudDrawer open={open} onOpenChange={setOpen}>
      <HudDrawerTrigger asChild>
        <HudButton variant="outline" className="w-[150px] justify-start">
          {selectedStatus ? <>{selectedStatus.label}</> : <>+ Set status</>}
        </HudButton>
      </HudDrawerTrigger>
      <HudDrawerContent>
        <div className="mt-4 border-t">
          <StatusList setOpen={setOpen} setSelectedStatus={setSelectedStatus} />
        </div>
      </HudDrawerContent>
    </HudDrawer>
  )
}

function StatusList({
  setOpen,
  setSelectedStatus,
}: {
  setOpen: (open: boolean) => void
  setSelectedStatus: (status: Status | null) => void
}) {
  return (
    <HudCommand>
      <HudCommandInput placeholder="Filter status..." />
      <HudCommandList>
        <HudCommandEmpty>No results found.</HudCommandEmpty>
        <HudCommandGroup>
          {statuses.map((status) => (
            <HudCommandItem
              key={status.value}
              value={status.value}
              onSelect={(value) => {
                setSelectedStatus(
                  statuses.find((priority) => priority.value === value) || null
                )
                setOpen(false)
              }}
            >
              {status.label}
            </HudCommandItem>
          ))}
        </HudCommandGroup>
      </HudCommandList>
    </HudCommand>
  )
}
