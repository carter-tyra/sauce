"use client"

import * as React from "react"
import { ChevronLeft, ChevronRight, Search } from "lucide-react"

import { cn } from "@/lib/utils"

import { HudButton } from "./hud-button"
import { HudCheckbox } from "./hud-checkbox"
import { HudInput } from "./hud-input"
import { HudScrollArea } from "./hud-scroll-area"

export interface TransferListItem {
  id: string
  label: string
  description?: string
  disabled?: boolean
  metadata?: Record<string, any>
}

export interface HudTransferListProps {
  leftItems: TransferListItem[]
  rightItems: TransferListItem[]
  onTransfer?: (items: TransferListItem[], direction: "left" | "right") => void
  leftTitle?: string
  rightTitle?: string
  searchable?: boolean
  searchPlaceholder?: string
  height?: number
  className?: string
}

export function HudTransferList({
  leftItems = [],
  rightItems = [],
  onTransfer,
  leftTitle = "Available",
  rightTitle = "Selected",
  searchable = true,
  searchPlaceholder = "Search...",
  height = 400,
  className,
}: HudTransferListProps) {
  const [leftSearch, setLeftSearch] = React.useState("")
  const [rightSearch, setRightSearch] = React.useState("")
  const [leftSelected, setLeftSelected] = React.useState<Set<string>>(new Set())
  const [rightSelected, setRightSelected] = React.useState<Set<string>>(
    new Set()
  )

  const filteredLeftItems = React.useMemo(() => {
    if (!leftSearch) return leftItems
    return leftItems.filter((item) =>
      item.label.toLowerCase().includes(leftSearch.toLowerCase())
    )
  }, [leftItems, leftSearch])

  const filteredRightItems = React.useMemo(() => {
    if (!rightSearch) return rightItems
    return rightItems.filter((item) =>
      item.label.toLowerCase().includes(rightSearch.toLowerCase())
    )
  }, [rightItems, rightSearch])

  const handleLeftToggle = (id: string) => {
    const newSelected = new Set(leftSelected)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setLeftSelected(newSelected)
  }

  const handleRightToggle = (id: string) => {
    const newSelected = new Set(rightSelected)
    if (newSelected.has(id)) {
      newSelected.delete(id)
    } else {
      newSelected.add(id)
    }
    setRightSelected(newSelected)
  }

  const handleMoveRight = () => {
    const itemsToMove = leftItems.filter((item) => leftSelected.has(item.id))
    onTransfer?.(itemsToMove, "right")
    setLeftSelected(new Set())
  }

  const handleMoveLeft = () => {
    const itemsToMove = rightItems.filter((item) => rightSelected.has(item.id))
    onTransfer?.(itemsToMove, "left")
    setRightSelected(new Set())
  }

  const handleSelectAllLeft = () => {
    if (leftSelected.size === filteredLeftItems.length) {
      setLeftSelected(new Set())
    } else {
      setLeftSelected(new Set(filteredLeftItems.map((item) => item.id)))
    }
  }

  const handleSelectAllRight = () => {
    if (rightSelected.size === filteredRightItems.length) {
      setRightSelected(new Set())
    } else {
      setRightSelected(new Set(filteredRightItems.map((item) => item.id)))
    }
  }

  return (
    <div className={cn("flex items-stretch gap-4", className)}>
      {/* Left List */}
      <TransferPanel
        title={leftTitle}
        items={filteredLeftItems}
        selected={leftSelected}
        onToggle={handleLeftToggle}
        onSelectAll={handleSelectAllLeft}
        searchValue={leftSearch}
        onSearchChange={setLeftSearch}
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        height={height}
      />

      {/* Control Buttons */}
      <div className="flex flex-col items-center justify-center gap-2">
        <HudButton
          variant="outline"
          size="icon"
          onClick={handleMoveRight}
          disabled={leftSelected.size === 0}
          className="h-8 w-8"
        >
          <ChevronRight className="h-4 w-4" />
        </HudButton>
        <HudButton
          variant="outline"
          size="icon"
          onClick={handleMoveLeft}
          disabled={rightSelected.size === 0}
          className="h-8 w-8"
        >
          <ChevronLeft className="h-4 w-4" />
        </HudButton>
      </div>

      {/* Right List */}
      <TransferPanel
        title={rightTitle}
        items={filteredRightItems}
        selected={rightSelected}
        onToggle={handleRightToggle}
        onSelectAll={handleSelectAllRight}
        searchValue={rightSearch}
        onSearchChange={setRightSearch}
        searchable={searchable}
        searchPlaceholder={searchPlaceholder}
        height={height}
      />
    </div>
  )
}

interface TransferPanelProps {
  title: string
  items: TransferListItem[]
  selected: Set<string>
  onToggle: (id: string) => void
  onSelectAll: () => void
  searchValue: string
  onSearchChange: (value: string) => void
  searchable: boolean
  searchPlaceholder: string
  height: number
}

function TransferPanel({
  title,
  items,
  selected,
  onToggle,
  onSelectAll,
  searchValue,
  onSearchChange,
  searchable,
  searchPlaceholder,
  height,
}: TransferPanelProps) {
  const allSelected = items.length > 0 && selected.size === items.length

  return (
    <div className="border-foreground/20 bg-background flex-1 border">
      {/* Header */}
      <div className="border-foreground/20 border-b p-3">
        <div className="flex items-center justify-between">
          <span className="text-foreground font-mono text-sm tracking-wider uppercase">
            {title}
          </span>
          <span className="text-foreground/60 font-mono text-xs">
            {selected.size}/{items.length}
          </span>
        </div>
      </div>

      {/* Search */}
      {searchable && (
        <div className="border-foreground/20 border-b p-2">
          <div className="relative">
            <Search className="text-foreground/40 absolute top-1/2 left-2 h-3 w-3 -translate-y-1/2" />
            <HudInput
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={searchPlaceholder}
              className="h-8 pl-7 text-xs"
            />
          </div>
        </div>
      )}

      {/* Select All */}
      <div className="border-foreground/20 border-b px-3 py-2">
        <label className="flex cursor-pointer items-center gap-2">
          <HudCheckbox
            checked={allSelected}
            onCheckedChange={onSelectAll}
            className="h-3 w-3"
          />
          <span className="text-foreground/60 font-mono text-xs">
            Select All
          </span>
        </label>
      </div>

      {/* Items List */}
      <HudScrollArea style={{ height }}>
        <div className="p-2">
          {items.length === 0 ? (
            <div className="flex h-32 items-center justify-center">
              <span className="text-foreground/40 font-mono text-xs">
                No items
              </span>
            </div>
          ) : (
            <div className="space-y-1">
              {items.map((item) => (
                <label
                  key={item.id}
                  className={cn(
                    "hover:border-foreground/20 hover:bg-foreground/5 flex cursor-pointer items-start gap-2 rounded border border-transparent p-2 transition-colors",
                    selected.has(item.id) &&
                      "border-foreground/40 bg-foreground/10",
                    item.disabled && "cursor-not-allowed opacity-50"
                  )}
                >
                  <HudCheckbox
                    checked={selected.has(item.id)}
                    onCheckedChange={() => !item.disabled && onToggle(item.id)}
                    disabled={item.disabled}
                    className="mt-0.5 h-3 w-3"
                  />
                  <div className="flex-1">
                    <div className="text-foreground font-mono text-xs">
                      {item.label}
                    </div>
                    {item.description && (
                      <div className="text-foreground/60 mt-0.5 font-mono text-[10px]">
                        {item.description}
                      </div>
                    )}
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      </HudScrollArea>
    </div>
  )
}
