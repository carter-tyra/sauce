import { HelpCircleIcon, SettingsIcon, Trash2Icon } from "lucide-react"

import {
  HudMenubar,
  HudMenubarCheckboxItem,
  HudMenubarContent,
  HudMenubarGroup,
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

export function MenubarDemo() {
  return (
    <HudMenubar>
      <HudMenubarMenu>
        <HudMenubarTrigger>File</HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarItem>
            New Tab <HudMenubarShortcut>⌘T</HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem>
            New Window <HudMenubarShortcut>⌘N</HudMenubarShortcut>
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
            Print... <HudMenubarShortcut>⌘P</HudMenubarShortcut>
          </HudMenubarItem>
        </HudMenubarContent>
      </HudMenubarMenu>
      <HudMenubarMenu>
        <HudMenubarTrigger>Edit</HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarItem>
            Undo <HudMenubarShortcut>⌘Z</HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem>
            Redo <HudMenubarShortcut>⇧⌘Z</HudMenubarShortcut>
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
            Reload <HudMenubarShortcut>⌘R</HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarItem disabled inset>
            Force Reload <HudMenubarShortcut>⇧⌘R</HudMenubarShortcut>
          </HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem inset>Toggle Fullscreen</HudMenubarItem>
          <HudMenubarSeparator />
          <HudMenubarItem inset>Hide HudSidebar</HudMenubarItem>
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
      <HudMenubarMenu>
        <HudMenubarTrigger>More</HudMenubarTrigger>
        <HudMenubarContent>
          <HudMenubarGroup>
            <HudMenubarItem>
              <SettingsIcon />
              Settings
            </HudMenubarItem>
            <HudMenubarItem>
              <HelpCircleIcon />
              Help
            </HudMenubarItem>
            <HudMenubarSeparator />
            <HudMenubarItem variant="destructive">
              <Trash2Icon />
              Delete
            </HudMenubarItem>
          </HudMenubarGroup>
        </HudMenubarContent>
      </HudMenubarMenu>
    </HudMenubar>
  )
}
