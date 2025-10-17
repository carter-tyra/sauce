import { Code2Icon, PlusIcon, TrashIcon } from "lucide-react"

import {
  HudContextMenu,
  HudContextMenuCheckboxItem,
  HudContextMenuContent,
  HudContextMenuItem,
  HudContextMenuLabel,
  HudContextMenuRadioGroup,
  HudContextMenuRadioItem,
  HudContextMenuSeparator,
  HudContextMenuShortcut,
  HudContextMenuSub,
  HudContextMenuSubContent,
  HudContextMenuSubTrigger,
  HudContextMenuTrigger,
} from "@/registry/sauce/ui/hud-context-menu"

export function ContextMenuDemo() {
  return (
    <HudContextMenu>
      <HudContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center  border border-dashed text-sm">
        Right click here
      </HudContextMenuTrigger>
      <HudContextMenuContent className="w-64">
        <HudContextMenuItem inset>
          Back
          <HudContextMenuShortcut>⌘[</HudContextMenuShortcut>
        </HudContextMenuItem>
        <HudContextMenuItem inset disabled>
          Forward
          <HudContextMenuShortcut>⌘]</HudContextMenuShortcut>
        </HudContextMenuItem>
        <HudContextMenuItem inset>
          Reload
          <HudContextMenuShortcut>⌘R</HudContextMenuShortcut>
        </HudContextMenuItem>
        <HudContextMenuSub>
          <HudContextMenuSubTrigger inset>More Tools</HudContextMenuSubTrigger>
          <HudContextMenuSubContent className="w-48">
            <HudContextMenuItem inset>
              Save Page...
              <HudContextMenuShortcut>⇧⌘S</HudContextMenuShortcut>
            </HudContextMenuItem>
            <HudContextMenuItem>
              <PlusIcon />
              Create Shortcut...
            </HudContextMenuItem>
            <HudContextMenuItem inset>Name Window...</HudContextMenuItem>
            <HudContextMenuSeparator />
            <HudContextMenuItem>
              <Code2Icon />
              Developer Tools
            </HudContextMenuItem>
            <HudContextMenuSeparator />
            <HudContextMenuItem variant="destructive">
              <TrashIcon />
              Delete
            </HudContextMenuItem>
          </HudContextMenuSubContent>
        </HudContextMenuSub>
        <HudContextMenuSeparator />
        <HudContextMenuCheckboxItem checked>
          Show Bookmarks Bar
          <HudContextMenuShortcut>⌘⇧B</HudContextMenuShortcut>
        </HudContextMenuCheckboxItem>
        <HudContextMenuCheckboxItem>Show Full URLs</HudContextMenuCheckboxItem>
        <HudContextMenuSeparator />
        <HudContextMenuRadioGroup value="pedro">
          <HudContextMenuLabel inset>People</HudContextMenuLabel>
          <HudContextMenuRadioItem value="pedro">
            Pedro Duarte
          </HudContextMenuRadioItem>
          <HudContextMenuRadioItem value="colm">Colm Tuite</HudContextMenuRadioItem>
        </HudContextMenuRadioGroup>
      </HudContextMenuContent>
    </HudContextMenu>
  )
}
