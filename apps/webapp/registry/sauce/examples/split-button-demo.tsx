import { HudSplitButton } from "@/registry/sauce/ui/hud-split-button"

const options = [
  { label: "Save as draft", onClick: () => console.log("Draft") },
  { label: "Schedule", onClick: () => console.log("Schedule") },
  { label: "Save template", onClick: () => console.log("Template") },
]

export default function SplitButtonDemo() {
  return (
    <div className="flex flex-col gap-4">
      <HudSplitButton
        primary="Publish"
        onPrimaryClick={() => console.log("Publish")}
        options={options}
        variant="default"
      />
      <HudSplitButton
        primary="Deploy"
        options={options}
        variant="outline"
        size="sm"
      />
    </div>
  )
}
