import { HudCard, HudCardContent } from "@/registry/sauce/ui/hud-card"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
  FieldTitle,
} from "@/registry/sauce/ui/hud-field"

const options = [
  {
    label: "Social Media",
    value: "social-media",
  },

  {
    label: "Search Engine",
    value: "search-engine",
  },
  {
    label: "Referral",
    value: "referral",
  },
  {
    label: "Other",
    value: "other",
  },
]

export function FieldHear() {
  return (
    <HudCard className="py-4 shadow-none">
      <HudCardContent className="px-4">
        <form>
          <FieldGroup>
            <FieldSet className="gap-4">
              <FieldLegend className="text-primary/90 font-mono tracking-[-0.03em] text-xs">How did you hear about us?</FieldLegend>
              <FieldDescription className="line-clamp-1 text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                Select the option that best describes how you heard about us.
              </FieldDescription>
              <FieldGroup className="flex flex-row flex-wrap gap-2">
                {options.map((option) => (
                  <FieldLabel
                    htmlFor={option.value}
                    key={option.value}
                    className="!w-fit text-foreground-secondary font-mono tracking-[-0.03em] text-[11px]"
                  >
                    <Field
                      orientation="horizontal"
                      className="gap-1.5 overflow-hidden !px-3 !py-1.5 transition-all duration-100 ease-linear group-has-data-[state=checked]/field-label:!px-2 bg-accent border border-border"
                    >
                      <HudCheckbox
                        value={option.value}
                        id={option.value}
                        defaultChecked={option.value === "social-media"}
                        className="-ml-6 -translate-x-1 transition-all duration-100 ease-linear data-[state=checked]:ml-0 data-[state=checked]:translate-x-0"
                      />
                      <FieldTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border">{option.label}</FieldTitle>
                    </Field>
                  </FieldLabel>
                ))}
              </FieldGroup>
            </FieldSet>
          </FieldGroup>
        </form>
      </HudCardContent>
    </HudCard>
  )
}