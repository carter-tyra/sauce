import Image from "next/image"
import { CheckIcon } from "lucide-react"

import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/registry/sauce/ui/hud-field"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudRadioGroup,
  HudRadioGroupItem,
} from "@/registry/sauce/ui/hud-radio-group"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

const modes = [
  {
    name: "Light",
    value: "light",
    image: "/placeholder.svg",
  },
  {
    name: "Dark",
    value: "dark",
    image: "/placeholder.svg",
  },
  {
    name: "System",
    value: "system",
    image: "/placeholder.svg",
  },
]

const accents = [
  {
    name: "Blue",
    value: "#007AFF",
  },
  {
    name: "Purple",
    value: "#6A4695",
  },
  {
    name: "Red",
    value: "#FF3B30",
  },
  {
    name: "Orange",
    value: "#FF9500",
  },
]

export function AppearanceSettings() {
  return (
    <FieldSet>
      <FieldLegend>Appearance</FieldLegend>
      <FieldDescription>
        Configure appearance. accent, scroll bar, and more.
      </FieldDescription>
      <FieldGroup>
        <FieldSet>
          <FieldLegend variant="label">Mode</FieldLegend>
          <FieldDescription>
            Select the mode to use for the appearance.
          </FieldDescription>
          <HudRadioGroup
            className="flex flex-col gap-4 @min-[28rem]/field-group:grid @min-[28rem]/field-group:grid-cols-3"
            defaultValue="light"
          >
            {modes.map((mode) => (
              <FieldLabel
                htmlFor={mode.value}
                className="gap-0 overflow-hidden"
                key={mode.value}
              >
                <Image
                  src={mode.image}
                  alt={mode.name}
                  width={160}
                  height={90}
                  className="hidden aspect-video w-full object-cover @min-[28rem]/field-group:block dark:brightness-[0.2] dark:grayscale"
                />
                <Field
                  orientation="horizontal"
                  className="@min-[28rem]/field-group:border-t-input @min-[28rem]/field-group:border-t"
                >
                  <FieldTitle>{mode.name}</FieldTitle>
                  <HudRadioGroupItem id={mode.value} value={mode.value} />
                </Field>
              </FieldLabel>
            ))}
          </HudRadioGroup>
        </FieldSet>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle>Accent</FieldTitle>
            <FieldDescription>
              Select the accent color to use for the appearance.
            </FieldDescription>
          </FieldContent>
          <FieldSet aria-label="Accent">
            <HudRadioGroup className="flex flex-wrap gap-2" defaultValue="#007AFF">
              {accents.map((accent) => (
                <HudLabel
                  htmlFor={accent.value}
                  key={accent.value}
                  className="flex size-6 items-center justify-center rounded-full"
                  style={{ backgroundColor: accent.value }}
                >
                  <HudRadioGroupItem
                    id={accent.value}
                    value={accent.value}
                    aria-label={accent.name}
                    className="peer sr-only"
                  />
                  <CheckIcon className="hidden size-4 stroke-white peer-data-[state=checked]:block" />
                </HudLabel>
              ))}
            </HudRadioGroup>
          </FieldSet>
        </Field>
        <FieldSeparator />
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="icon-size">Sidebar Icon Size</FieldLabel>
            <FieldDescription>
              Select the size of the sidebar icons.
            </FieldDescription>
          </FieldContent>
          <HudSelect>
            <HudSelectTrigger id="icon-size" className="ml-auto">
              <HudSelectValue placeholder="Select" />
            </HudSelectTrigger>
            <HudSelectContent align="end">
              <HudSelectItem value="small">Small</HudSelectItem>
              <HudSelectItem value="medium">Medium</HudSelectItem>
              <HudSelectItem value="large">Large</HudSelectItem>
            </HudSelectContent>
          </HudSelect>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="tinting">Wallpaper Tinting</FieldLabel>
            <FieldDescription>
              Allow the wallpaper to be tinted with the accent color.
            </FieldDescription>
          </FieldContent>
          <HudSwitch id="tinting" defaultChecked />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}