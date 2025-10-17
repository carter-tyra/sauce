import * as React from "react"
import { Column } from "@tanstack/react-table"
import { Check, PlusCircle } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
  HudCommandSeparator,
} from "@/registry/sauce/ui/hud-command"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"

interface DataTableFacetedFilterProps<TData, TValue> {
  column?: Column<TData, TValue>
  title?: string
  options: {
    label: string
    value: string
    icon?: React.ComponentType<{ className?: string }>
  }[]
}

export function DataTableFacetedFilter<TData, TValue>({
  column,
  title,
  options,
}: DataTableFacetedFilterProps<TData, TValue>) {
  const facets = column?.getFacetedUniqueValues()
  const selectedValues = new Set(column?.getFilterValue() as string[])

  return (
    <HudPopover>
      <HudPopoverTrigger asChild>
        <HudButton variant="outline" size="sm" className="h-8 border-dashed text-foreground-secondary font-mono tracking-[-0.03em] uppercase">
          <PlusCircle className="text-foreground-secondary" />
          {title}
          {selectedValues?.size > 0 && (
            <>
              <HudSeparator orientation="vertical" className="mx-2 h-4" />
              <HudBadge
                variant="secondary"
                className=" px-1 font-normal lg:hidden text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
              >
                {selectedValues.size}
              </HudBadge>
              <div className="hidden gap-1 lg:flex">
                {selectedValues.size > 2 ? (
                  <HudBadge
                    variant="secondary"
                    className=" px-1 font-normal text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                  >
                    {selectedValues.size} selected
                  </HudBadge>
                ) : (
                  options
                    .filter((option) => selectedValues.has(option.value))
                    .map((option) => (
                      <HudBadge
                        variant="secondary"
                        key={option.value}
                        className=" px-1 font-normal text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                      >
                        {option.label}
                      </HudBadge>
                    ))
                )}
              </div>
            </>
          )}
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-[200px] p-0" align="start">
        <HudCommand>
          <HudCommandInput placeholder={title} />
          <HudCommandList>
            <HudCommandEmpty>No results found.</HudCommandEmpty>
            <HudCommandGroup>
              {options.map((option) => {
                const isSelected = selectedValues.has(option.value)
                return (
                  <HudCommandItem
                    key={option.value}
                    onSelect={() => {
                      if (isSelected) {
                        selectedValues.delete(option.value)
                      } else {
                        selectedValues.add(option.value)
                      }
                      const filterValues = Array.from(selectedValues)
                      column?.setFilterValue(
                        filterValues.length ? filterValues : undefined
                      )
                    }}
                  >
                    <div
                      className={cn(
                        "flex size-4 items-center justify-center  border",
                        isSelected
                          ? "bg-primary border-primary text-primary-foreground"
                          : "border-input [&_svg]:invisible"
                      )}
                    >
                      <Check className="text-primary-foreground size-3.5" />
                    </div>
                    {option.icon && (
                      <option.icon className="text-muted-foreground size-4" />
                    )}
                    <span className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">{option.label}</span>
                    {facets?.get(option.value) && (
                      <span className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase ml-auto flex size-4 items-center justify-center text-xs">
                        {facets.get(option.value)}
                      </span>
                    )}
                  </HudCommandItem>
                )
              })}
            </HudCommandGroup>
            {selectedValues.size > 0 && (
              <>
                <HudCommandSeparator />
                <HudCommandGroup>
                  <HudCommandItem
                    onSelect={() => column?.setFilterValue(undefined)}
                    className="justify-center text-center text-foreground-secondary font-mono tracking-[-0.03em] uppercase"
                  >
                    Clear filters
                  </HudCommandItem>
                </HudCommandGroup>
              </>
            )}
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}
