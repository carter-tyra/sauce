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
  
  export function HudContextMenuDemo() {
    return (
      <HudContextMenu>
        <HudContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center border border-dashed text-sm font-mono uppercase">
          Right click here
        </HudContextMenuTrigger>
        <HudContextMenuContent className="w-52 font-mono text-xs">
          <HudContextMenuItem inset className="font-mono text-xs">
            Back
            <HudContextMenuShortcut className="font-mono text-xs uppercase">⌘[</HudContextMenuShortcut>
          </HudContextMenuItem>
          <HudContextMenuItem inset disabled className="font-mono text-xs">
            Forward
            <HudContextMenuShortcut className="font-mono text-xs uppercase">⌘]</HudContextMenuShortcut>
          </HudContextMenuItem>
          <HudContextMenuItem inset className="font-mono text-xs uppercase">
            Reload
            <HudContextMenuShortcut className="font-mono text-xs uppercase">⌘R</HudContextMenuShortcut>
          </HudContextMenuItem>
          <HudContextMenuSub>
            <HudContextMenuSubTrigger inset className="font-mono text-xs uppercase">More Tools</HudContextMenuSubTrigger>
            <HudContextMenuSubContent className="w-44 font-mono text-xs uppercase">
              <HudContextMenuItem className="font-mono text-xs uppercase">Save Page...</HudContextMenuItem>
              <HudContextMenuItem className="font-mono text-xs uppercase">Create Shortcut...</HudContextMenuItem>
              <HudContextMenuItem className="font-mono text-xs uppercase">Name Window...</HudContextMenuItem>
              <HudContextMenuSeparator />
              <HudContextMenuItem className="font-mono text-xs uppercase">Developer Tools</HudContextMenuItem>
              <HudContextMenuSeparator />
              <HudContextMenuItem variant="destructive" className="font-mono text-xs uppercase">Delete</HudContextMenuItem>
            </HudContextMenuSubContent>
          </HudContextMenuSub>
          <HudContextMenuSeparator />
          <HudContextMenuCheckboxItem checked className="font-mono text-xs uppercase">
            Show Bookmarks
          </HudContextMenuCheckboxItem>
          <HudContextMenuCheckboxItem className="font-mono text-xs uppercase">Show Full URLs</HudContextMenuCheckboxItem>
          <HudContextMenuSeparator />
          <HudContextMenuRadioGroup value="pedro" className="font-mono text-xs uppercase">
            <HudContextMenuLabel inset className="font-mono text-xs uppercase">People</HudContextMenuLabel>
            <HudContextMenuRadioItem value="pedro" className="font-mono text-xs uppercase">
              Pedro Duarte
            </HudContextMenuRadioItem>
            <HudContextMenuRadioItem value="colm" className="font-mono text-xs uppercase">Colm Tuite</HudContextMenuRadioItem>
          </HudContextMenuRadioGroup>
        </HudContextMenuContent>
      </HudContextMenu>
    )
  }
  