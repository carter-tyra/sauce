import {
  HudMenubar,
  HudMenubarCheckboxItem,
  HudMenubarContent,
  HudMenubarItem,
  HudMenubarMenu,
  HudMenubarRadioGroup,
  HudMenubarRadioItem,
  HudMenubarSeparator,
  HudMenubarShortcut,
  HudMenubarSub,
  HudMenubarSubContent,
  HudMenubarSubTrigger,
  HudMenubarTrigger,
} from "@/registry/sauce/ui/hud-menubar"

export default function MenubarDemo() {
  return (
    <HudMenubar>
      <HudMenubarMenu>
        <HudMenubarTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          File
        </HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            New Tab{" "}
            <HudMenubarShortcut className="text-foreground-secondary font-mono">
              ⌘T
            </HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            New Window{" "}
            <HudMenubarShortcut className="text-foreground-secondary font-mono">
              ⌘N
            </HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem
            disabled
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            New Incognito Window
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarSub>
            <HudMenubarSubTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              Share
            </HudMenubarSubTrigger>
            <HudMenubarSubContent>
              <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Email link
              </HudMenubarItem>
              <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Messages
              </HudMenubarItem>
              <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Notes
              </HudMenubarItem>
            </HudMenubarSubContent>
          </HudMenubarSub>
          <HudMenubarSeparator />
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Print...{" "}
            <HudMenubarShortcut className="text-foreground-secondary font-mono">
              ⌘P
            </HudMenubarShortcut>
          </HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
      <HudMenubarMenu>
        <HudMenubarTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Edit
        </HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Undo{" "}
            <HudMenubarShortcut className="text-foreground-secondary font-mono">
              ⌘Z
            </HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Redo{" "}
            <HudMenubarShortcut className="text-foreground-secondary font-mono">
              ⇧⌘Z
            </HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarSub>
            <HudMenubarSubTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
              Find
            </HudMenubarSubTrigger>
            <HudMenubarSubContent>
              <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Search the web
              </HudMenubarItem>
              <HudMenubarSeparator />
              <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Find...
              </HudMenubarItem>
              <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Find Next
              </HudMenubarItem>
              <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Find Previous
              </HudMenubarItem>
            </HudMenubarSubContent>
          </HudMenubarSub>
          <HudMenubarSeparator />
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Cut
          </HudMenubarItem>
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Copy
          </HudMenubarItem>
          <HudMenubarItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Paste
          </HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
      <HudMenubarMenu>
        <HudMenubarTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          View
        </HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarCheckboxItem className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
            Always Show Bookmarks Bar
          </HudMenubarCheckboxItem>
          <HudMenubarCheckboxItem
            checked
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Always Show Full URLs
          </HudMenubarCheckboxItem>
          <HudMenubarSeparator />
          <HudMenubarItem
            inset
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Reload{" "}
            <HudMenubarShortcut className="text-foreground-secondary font-mono">
              ⌘R
            </HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem
            disabled
            inset
            className="font-mono text-xs tracking-[-0.03em]"
          >
            Force Reload{" "}
            <HudMenubarShortcut className="font-mono">⇧⌘R</HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem
            inset
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Toggle Fullscreen
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem
            inset
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Hide Sidebar
          </HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
      <HudMenubarMenu>
        <HudMenubarTrigger className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
          Profiles
        </HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarRadioGroup
            value="benoit"
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            <HudMenubarRadioItem
              value="andy"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Andy
            </HudMenubarRadioItem>
            <HudMenubarRadioItem
              value="benoit"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Benoit
            </HudMenubarRadioItem>
            <HudMenubarRadioItem
              value="Luis"
              className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
            >
              Luis
            </HudMenubarRadioItem>
          </HudMenubarRadioGroup>
          <HudMenubarSeparator />
          <HudMenubarItem
            inset
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Edit...
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem
            inset
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          >
            Add Profile...
          </HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
    </HudMenubar>
  )
}
