import { HudSplitButton } from "@/registry/sauce/ui/hud-split-button"

export default function HudSplitButtonDemo() {
  return (
    <HudSplitButton
      primary="Deploy"
      onPrimaryClick={() => console.log("Deploy clicked")}
      options={[
        {
          label: "Deploy to Production",
          onClick: () => console.log("Production"),
        },
        { label: "Deploy to Staging", onClick: () => console.log("Staging") },
        {
          label: "Deploy to Development",
          onClick: () => console.log("Development"),
        },
      ]}
    />
  )
}
