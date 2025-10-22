"use client"

import * as React from "react"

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

export default function ComboboxPopover() {
  const [open, setOpen] = React.useState(false)
  const [selectedStatus, setSelectedStatus] = React.useState<Status | null>(
    null
  )

  return (
    <div className="flex items-center space-x-4">
      <p className="text-primary/90 font-mono text-sm tracking-[-0.03em] uppercase">
        Status
      </p>
      <HudPopover open={open} onOpenChange={setOpen}>
        <HudPopoverTrigger asChild>
          <HudButton
            variant="outline"
            className="text-foreground-secondary border-border w-[150px] justify-start border font-mono text-xs uppercase"
          >
            {selectedStatus ? <>{selectedStatus.label}</> : <>+ Set status</>}
          </HudButton>
        </HudPopoverTrigger>
        <HudPopoverContent className="p-0" side="right" align="start">
          <HudCommand>
            <HudCommandInput
              placeholder="Change status..."
              className="text-foreground-secondary font-mono text-xs uppercase"
            />
            <HudCommandList>
              <HudCommandEmpty className="text-destructive font-mono text-sm uppercase">
                No results found.
              </HudCommandEmpty>
              <HudCommandGroup>
                {statuses.map((status) => (
                  <HudCommandItem
                    key={status.value}
                    value={status.value}
                    onSelect={(value) => {
                      setSelectedStatus(
                        statuses.find((priority) => priority.value === value) ||
                          null
                      )
                      setOpen(false)
                    }}
                    className="text-foreground-secondary font-mono text-xs"
                  >
                    {status.label}
                  </HudCommandItem>
                ))}
              </HudCommandGroup>
            </HudCommandList>
          </HudCommand>
        </HudPopoverContent>
      </HudPopover>
    </div>
  )
}
