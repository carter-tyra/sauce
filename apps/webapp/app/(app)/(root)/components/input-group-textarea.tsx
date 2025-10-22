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
            className="min-h-[180px] text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border"
          />
          <HudInputGroupAddon align="block-end" className="border-t">
            <HudInputGroupText className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Line 1, Column 1</HudInputGroupText>
            <HudInputGroupButton size="sm" className="ml-auto" variant="default">
              Run <IconCornerDownLeft className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
            </HudInputGroupButton>
          </HudInputGroupAddon>
          <HudInputGroupAddon align="block-start" className="border-b">
            <HudInputGroupText className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
              <IconBrandJavascript className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
              script.js
            </HudInputGroupText>
            <HudInputGroupButton className="ml-auto">
              <IconRefresh className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
            </HudInputGroupButton>
            <HudInputGroupButton variant="ghost">
              <IconCopy className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
            </HudInputGroupButton>
          </HudInputGroupAddon>
        </HudInputGroup>
      </div>
    )
  }