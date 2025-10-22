import { SunDimIcon, SunIcon } from "lucide-react"

import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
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
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudSlider } from "@/registry/sauce/ui/hud-slider"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

export function DisplaySettings() {
  return (
    <FieldSet>
      <FieldLegend>Display</FieldLegend>
      <FieldDescription>
        Configure display settings, brightness, refresh rate, and more.
      </FieldDescription>
      <FieldGroup>
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="resolution">Resolution</FieldLabel>
            <FieldDescription>Select the display resolution.</FieldDescription>
          </FieldContent>
          <HudSelect>
            <HudSelectTrigger id="resolution" className="ml-auto">
              <HudSelectValue placeholder="Select" />
            </HudSelectTrigger>
            <HudSelectContent align="end">
              <HudSelectItem value="1920x1080">1920 x 1080</HudSelectItem>
              <HudSelectItem value="2560x1440">2560 x 1440</HudSelectItem>
              <HudSelectItem value="3840x2160">3840 x 2160</HudSelectItem>
              <HudSelectItem value="auto">Auto</HudSelectItem>
            </HudSelectContent>
          </HudSelect>
        </Field>
        <FieldSeparator />
        <Field orientation="responsive">
          <FieldContent>
            <FieldTitle>Brightness</FieldTitle>
            <FieldDescription>
              Adjust the display brightness level.
            </FieldDescription>
          </FieldContent>
          <div className="flex min-w-[150px] items-center gap-2">
            <SunDimIcon className="size-4 shrink-0" />
            <HudSlider
              id="brightness"
              defaultValue={[75]}
              max={100}
              step={1}
              aria-label="Brightness"
            />
            <SunIcon className="size-4 shrink-0" />
          </div>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="auto-brightness">
              Automatically Adjust Brightness
            </FieldLabel>
            <FieldDescription>
              Automatically adjust brightness based on ambient light.
            </FieldDescription>
          </FieldContent>
          <HudCheckbox id="auto-brightness" defaultChecked />
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="true-tone">True Tone</FieldLabel>
            <FieldDescription>
              Automatically adjust colors to match ambient lighting.
            </FieldDescription>
          </FieldContent>
          <HudSwitch id="true-tone" />
        </Field>
        <FieldSeparator />
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="refresh-rate">Refresh Rate</FieldLabel>
            <FieldDescription>
              Select the display refresh rate.
            </FieldDescription>
          </FieldContent>
          <HudSelect>
            <HudSelectTrigger id="refresh-rate" className="ml-auto min-w-[200px]">
              <HudSelectValue placeholder="Select" />
            </HudSelectTrigger>
            <HudSelectContent align="end">
              <HudSelectItem value="60hz">60 Hz</HudSelectItem>
              <HudSelectItem value="120hz">120 Hz</HudSelectItem>
              <HudSelectItem value="144hz">144 Hz</HudSelectItem>
              <HudSelectItem value="240hz">240 Hz</HudSelectItem>
            </HudSelectContent>
          </HudSelect>
        </Field>
        <FieldSeparator />
        <Field orientation="responsive">
          <FieldContent>
            <FieldLabel htmlFor="tv-connection">
              When connected to TV
            </FieldLabel>
            <FieldDescription>
              Choose display behavior when connected to a TV.
            </FieldDescription>
          </FieldContent>
          <HudSelect>
            <HudSelectTrigger id="tv-connection" className="ml-auto">
              <HudSelectValue placeholder="Select" />
            </HudSelectTrigger>
            <HudSelectContent align="end">
              <HudSelectItem value="mirror">Mirror Display</HudSelectItem>
              <HudSelectItem value="extend">Extend Display</HudSelectItem>
              <HudSelectItem value="tv-only">TV Only</HudSelectItem>
              <HudSelectItem value="auto">Auto</HudSelectItem>
            </HudSelectContent>
          </HudSelect>
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}