import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { Field, FieldLabel } from "@/registry/sauce/ui/hud-field"

export function FieldCheckbox() {
  return (
    <FieldLabel htmlFor="checkbox-demo">
      <Field orientation="horizontal">
        <HudCheckbox id="checkbox-demo" defaultChecked className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs rounded-none" />
        <FieldLabel htmlFor="checkbox-demo" className="line-clamp-1 text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
          I agree to the terms and conditions
        </FieldLabel>
      </Field>
    </FieldLabel>
  )
}