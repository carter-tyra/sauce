import {
  HudMenubar,
  HudMenubarCheckboxItem,
  HudMenubarContent,
  HudMenubarItem,
  HudMenubarMenu,
  HudMenubarRadioGroup,
  HudMenubarRadioItem,
  HudMenubarSeparator,
  MenubarShortcut,
  HudMenubarSub,
  HudMenubarSubContent,
  HudMenubarSubTrigger,
  HudMenubarTrigger,
} from "@/registry/sauce/ui/hud-menubar"

export default function MenubarDemo() {
  return (
    <HudMenubar>
      <HudMenubarMenu>
        <HudMenubarTrigger>File</HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarItem>
            New Tab <MenubarShortcut>⌘T</MenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem>
            New Window <MenubarShortcut>⌘N</MenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem disabled>New Incognito Window</HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarSub>
            <HudMenubarSubTrigger>Share</HudMenubarSubTrigger>
            <HudMenubarSubContent>
              <HudMenubarItem>Email link</HudMenubarItem>
              <HudMenubarItem>Messages</HudMenubarItem>
              <HudMenubarItem>Notes</HudMenubarItem>
            </HudMenubarSubContent>
          </HudMenubarSub>
          <HudMenubarSeparator />
          <HudMenubarItem>
            Print... <MenubarShortcut>⌘P</MenubarShortcut>
          </HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
      <HudMenubarMenu>
        <HudMenubarTrigger>Edit</HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarItem>
            Undo <MenubarShortcut>⌘Z</MenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem>
            Redo <MenubarShortcut>⇧⌘Z</MenubarShortcut>
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarSub>
            <HudMenubarSubTrigger>Find</HudMenubarSubTrigger>
            <HudMenubarSubContent>
              <HudMenubarItem>Search the web</HudMenubarItem>
              <HudMenubarSeparator />
              <HudMenubarItem>Find...</HudMenubarItem>
              <HudMenubarItem>Find Next</HudMenubarItem>
              <HudMenubarItem>Find Previous</HudMenubarItem>
            </HudMenubarSubContent>
          </HudMenubarSub>
          <HudMenubarSeparator />
          <HudMenubarItem>Cut</HudMenubarItem>
          <HudMenubarItem>Copy</HudMenubarItem>
          <HudMenubarItem>Paste</HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
      <HudMenubarMenu>
        <HudMenubarTrigger>View</HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarCheckboxItem>Always Show Bookmarks Bar</HudMenubarCheckboxItem>
          <HudMenubarCheckboxItem checked>
            Always Show Full URLs
          </HudMenubarCheckboxItem>
          <HudMenubarSeparator />
          <HudMenubarItem inset>
            Reload <MenubarShortcut>⌘R</MenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem disabled inset>
            Force Reload <MenubarShortcut>⇧⌘R</MenubarShortcut>
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem inset>Toggle Fullscreen</HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem inset>Hide Sidebar</HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
      <HudMenubarMenu>
        <HudMenubarTrigger>Profiles</HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarRadioGroup value="benoit">
            <HudMenubarRadioItem value="andy">Andy</HudMenubarRadioItem>
            <HudMenubarRadioItem value="benoit">Benoit</HudMenubarRadioItem>
            <HudMenubarRadioItem value="Luis">Luis</HudMenubarRadioItem>
          </HudMenubarRadioGroup>
          <HudMenubarSeparator />
          <HudMenubarItem inset>Edit...</HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem inset>Add Profile...</HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
    </HudMenubar>
  )
}
