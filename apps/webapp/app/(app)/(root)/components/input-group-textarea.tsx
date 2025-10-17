import {
    IconBrandJavascript,
    IconCopy,
    IconCornerDownLeft,
    IconRefresh,
  } from "@tabler/icons-react"
  
  import {
    HudInputGroup,
    HudInputGroupAddon,
    HudInputGroupButton,
    HudInputGroupText,
    HudInputGroupTextarea,
  } from "@/registry/sauce/ui/hud-input-group"
  
  export function InputGroupTextareaExample() {
    return (
      <div className="grid w-full max-w-md gap-4">
        <HudInputGroup>
          <HudInputGroupTextarea
            id="textarea-code-32"
            placeholder="console.log('Hello, world!');"
            className="min-h-[180px]"
          />
          <HudInputGroupAddon align="block-end" className="border-t">
            <HudInputGroupText>Line 1, Column 1</HudInputGroupText>
            <HudInputGroupButton size="sm" className="ml-auto" variant="default">
              Run <IconCornerDownLeft />
            </HudInputGroupButton>
          </HudInputGroupAddon>
          <HudInputGroupAddon align="block-start" className="border-b">
            <HudInputGroupText className="font-mono font-medium">
              <IconBrandJavascript />
              script.js
            </HudInputGroupText>
            <HudInputGroupButton className="ml-auto">
              <IconRefresh />
            </HudInputGroupButton>
            <HudInputGroupButton variant="ghost">
              <IconCopy />
            </HudInputGroupButton>
          </HudInputGroupAddon>
        </HudInputGroup>
      </div>
    )
  }