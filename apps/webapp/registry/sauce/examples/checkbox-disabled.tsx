import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"

export default function CheckboxDisabled() {
  return (
    <div className="flex items-center space-x-2">
      <HudCheckbox id="terms2" disabled />
      <label
        htmlFor="terms2"
        className="text-foreground-secondary font-mono text-sm leading-none font-medium tracking-[-0.03em] peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
      >
        Accept terms and conditions
      </label>
    </div>
  )
}
