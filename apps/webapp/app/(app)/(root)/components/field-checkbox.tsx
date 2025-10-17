import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { Field, FieldLabel } from "@/registry/sauce/ui/hud-field"

export function FieldCheckbox() {
  return (
    <FieldLabel htmlFor="checkbox-demo">
      <Field orientation="horizontal">
        <HudCheckbox id="checkbox-demo" defaultChecked />
        <FieldLabel htmlFor="checkbox-demo" className="line-clamp-1">
          I agree to the terms and conditions
        </FieldLabel>
      </Field>
    </FieldLabel>
  )
}