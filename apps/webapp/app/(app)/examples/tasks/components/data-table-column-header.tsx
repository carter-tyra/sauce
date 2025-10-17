import { Column } from "@tanstack/react-table"
import { ArrowDown, ArrowUp, ChevronsUpDown, EyeOff } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"

interface DataTableColumnHeaderProps<TData, TValue>
  extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData, TValue>
  title: string
}

export function DataTableColumnHeader<TData, TValue>({
  column,
  title,
  className,
}: DataTableColumnHeaderProps<TData, TValue>) {
  if (!column.getCanSort()) {
    return <div className={cn(className)}>{title}</div>
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <HudDropdownMenu>
        <HudDropdownMenuTrigger asChild>
          <HudButton
            variant="ghost"
            size="sm"
            className="data-[state=open]:bg-accent -ml-3 h-8"
          >
            <span className="text-foreground-secondary font-mono tracking-[-0.03em] uppercase">{title}</span>
            {column.getIsSorted() === "desc" ? (
              <ArrowDown className="text-foreground-secondary" />
            ) : column.getIsSorted() === "asc" ? (
              <ArrowUp className="text-foreground-secondary" />
            ) : (
              <ChevronsUpDown className="text-foreground-secondary" />
            )}
          </HudButton>
        </HudDropdownMenuTrigger>
        <HudDropdownMenuContent align="start">
          <HudDropdownMenuItem onClick={() => column.toggleSorting(false)}>
            <ArrowUp className="text-foreground-secondary" />
            Asc
          </HudDropdownMenuItem>
          <HudDropdownMenuItem onClick={() => column.toggleSorting(true)}>
            <ArrowDown className="text-foreground-secondary" />
            Desc
          </HudDropdownMenuItem>
          <HudDropdownMenuSeparator />
          <HudDropdownMenuItem onClick={() => column.toggleVisibility(false)}>
            <EyeOff className="text-foreground-secondary" />
            Hide
          </HudDropdownMenuItem>
        </HudDropdownMenuContent>
      </HudDropdownMenu>
    </div>
  )
}
