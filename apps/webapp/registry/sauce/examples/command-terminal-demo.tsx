import { HudCommandTerminal } from "@/registry/sauce/ui/hud-command-terminal"

const lines = [
  { type: "command" as const, content: "npm install" },
  { type: "output" as const, content: "Installing dependencies..." },
  { type: "success" as const, content: "✓ Installed successfully" },
  { type: "command" as const, content: "npm run build" },
  { type: "output" as const, content: "Building project..." },
  { type: "error" as const, content: "✗ Build failed: Missing module" },
]

export default function CommandTerminalDemo() {
  return (
    <HudCommandTerminal
      lines={lines}
      prompt="$"
      height={400}
      autoScroll
      onCommand={(cmd) => console.log("Command:", cmd)}
    />
  )
}
