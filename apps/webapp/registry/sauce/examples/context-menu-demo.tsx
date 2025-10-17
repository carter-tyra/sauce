import {
  HudContextMenu,
  ContextMenuCheckboxItem,
  HudContextMenuContent,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  HudContextMenuSeparator,
  HudContextMenuShortcut,
  HudContextMenuSub,
  HudContextMenuSubContent,
  HudContextMenuSubTrigger,
  HudContextMenuTrigger,
} from "@/registry/sauce/ui/hud-context-menu"

export default function ContextMenuDemo() {
  return (
    <HudContextMenu>
      <HudContextMenuTrigger className="flex h-[150px] w-[300px] items-center justify-center rounded-md border border-dashed text-sm">
        Right click here
      </HudContextMenuTrigger>
      <HudContextMenuContent className="w-52">
        <ContextMenuItem inset>
          Back
          <HudContextMenuShortcut>⌘[</HudContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset disabled>
          Forward
          <HudContextMenuShortcut>⌘]</HudContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem inset>
          Reload
          <HudContextMenuShortcut>⌘R</HudContextMenuShortcut>
        </ContextMenuItem>
        <HudContextMenuSub>
          <HudContextMenuSubTrigger inset>More Tools</HudContextMenuSubTrigger>
          <HudContextMenuSubContent className="w-44">
            <ContextMenuItem>Save Page...</ContextMenuItem>
            <ContextMenuItem>Create Shortcut...</ContextMenuItem>
            <ContextMenuItem>Name Window...</ContextMenuItem>
            <HudContextMenuSeparator />
            <ContextMenuItem>Developer Tools</ContextMenuItem>
            <HudContextMenuSeparator />
            <ContextMenuItem variant="destructive">Delete</ContextMenuItem>
          </HudContextMenuSubContent>
        </HudContextMenuSub>
        <HudContextMenuSeparator />
        <ContextMenuCheckboxItem checked>
          Show Bookmarks
        </ContextMenuCheckboxItem>
        <ContextMenuCheckboxItem>Show Full URLs</ContextMenuCheckboxItem>
        <HudContextMenuSeparator />
        <ContextMenuRadioGroup value="pedro">
          <ContextMenuLabel inset>People</ContextMenuLabel>
          <ContextMenuRadioItem value="pedro">
            Pedro Duarte
          </ContextMenuRadioItem>
          <ContextMenuRadioItem value="colm">Colm Tuite</ContextMenuRadioItem>
        </ContextMenuRadioGroup>
      </HudContextMenuContent>
    </HudContextMenu>
  )
}
