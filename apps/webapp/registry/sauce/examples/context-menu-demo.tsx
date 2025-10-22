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

export default function ContextMenuDemo() {
  return (
    <HudContextMenu>
      <HudContextMenuTrigger className="text-foreground-secondary flex h-[150px] w-[300px] items-center justify-center rounded-none border border-dashed font-mono text-xs uppercase">
        Right click here
      </HudContextMenuTrigger>
      <HudContextMenuContent className="w-52">
        <HudContextMenuItem
          inset
          className="text-foreground-secondary font-mono text-xs"
        >
          Back
          <HudContextMenuShortcut className="text-foreground-secondary font-mono text-xs">
            ⌘[
          </HudContextMenuShortcut>
        </HudContextMenuItem>
        <HudContextMenuItem
          inset
          disabled
          className="text-foreground-secondary font-mono text-xs"
        >
          Forward
          <HudContextMenuShortcut className="text-foreground-secondary font-mono text-xs">
            ⌘]
          </HudContextMenuShortcut>
        </HudContextMenuItem>
        <HudContextMenuItem
          inset
          className="text-foreground-secondary font-mono text-xs"
        >
          Reload
          <HudContextMenuShortcut className="text-foreground-secondary font-mono text-xs">
            ⌘R
          </HudContextMenuShortcut>
        </HudContextMenuItem>
        <HudContextMenuSub>
          <HudContextMenuSubTrigger
            inset
            className="text-foreground-secondary font-mono text-xs"
          >
            More Tools
          </HudContextMenuSubTrigger>
          <HudContextMenuSubContent className="w-44">
            <HudContextMenuItem className="text-foreground-secondary font-mono text-xs">
              Save Page...
            </HudContextMenuItem>
            <HudContextMenuItem className="text-foreground-secondary font-mono text-xs">
              Create Shortcut...
            </HudContextMenuItem>
            <HudContextMenuItem className="text-foreground-secondary font-mono text-xs">
              Name Window...
            </HudContextMenuItem>
            <HudContextMenuSeparator />
            <HudContextMenuItem className="text-foreground-secondary font-mono text-xs">
              Developer Tools
            </HudContextMenuItem>
            <HudContextMenuSeparator />
            <HudContextMenuItem
              variant="destructive"
              className="text-foreground-secondary font-mono text-xs"
            >
              Delete
            </HudContextMenuItem>
          </HudContextMenuSubContent>
        </HudContextMenuSub>
        <HudContextMenuSeparator />
        <HudContextMenuCheckboxItem
          checked
          className="text-foreground-secondary font-mono text-xs"
        >
          Show Bookmarks
        </HudContextMenuCheckboxItem>
        <HudContextMenuCheckboxItem className="text-foreground-secondary font-mono text-xs">
          Show Full URLs
        </HudContextMenuCheckboxItem>
        <HudContextMenuSeparator />
        <HudContextMenuRadioGroup
          value="pedro"
          className="text-foreground-secondary font-mono text-xs"
        >
          <HudContextMenuLabel
            inset
            className="text-foreground-secondary font-mono text-xs"
          >
            People
          </HudContextMenuLabel>
          <HudContextMenuRadioItem
            value="pedro"
            className="text-foreground-secondary font-mono text-xs"
          >
            Pedro Duarte
          </HudContextMenuRadioItem>
          <HudContextMenuRadioItem
            value="colm"
            className="text-foreground-secondary font-mono text-xs"
          >
            Colm Tuite
          </HudContextMenuRadioItem>
        </HudContextMenuRadioGroup>
      </HudContextMenuContent>
    </HudContextMenu>
  )
}
