"use client"

import { IconMinus, IconPlus } from "@tabler/icons-react"
import { CheckIcon } from "lucide-react"

import { useThemeConfig } from "@/components/active-theme"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudButtonGroup } from "@/registry/sauce/ui/hud-button-group"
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
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudRadioGroup,
  HudRadioGroupItem,
} from "@/registry/sauce/ui/hud-radio-group"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

const accents = [
  {
    name: "Blue",
    value: "blue",
  },
  {
    name: "Amber",
    value: "amber",
  },
  {
    name: "Green",
    value: "green",
  },
  {
    name: "Rose",
    value: "rose",
  },
]

export function AppearanceSettings() {
  const { activeTheme, setActiveTheme } = useThemeConfig()
  return (
    <FieldSet>
      <FieldGroup>
        <FieldSet>
          <FieldLegend className="text-primary/90 dark:text-foreground font-mono tracking-[-0.03em]">Compute Environment</FieldLegend>
          <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em]">
            Select the compute environment for your cluster.
          </FieldDescription>
          <HudRadioGroup defaultValue="kubernetes">
            <FieldLabel htmlFor="kubernetes-r2h" className="font-mono tracking-[-0.03em] text-xs">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Kubernetes</FieldTitle>
                  <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                    Run GPU workloads on a K8s configured cluster. This is the
                    default.
                  </FieldDescription>
                </FieldContent>
                <HudRadioGroupItem
                  value="kubernetes"
                  id="kubernetes-r2h"
                  aria-label="Kubernetes"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                />
              </Field>
            </FieldLabel>
            <FieldLabel htmlFor="vm-z4k" className="font-mono tracking-[-0.03em] text-xs">
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Virtual Machine</FieldTitle>
                  <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                    Access a VM configured cluster to run workloads. (Coming
                    soon)
                  </FieldDescription>
                </FieldContent>
                <HudRadioGroupItem
                  value="vm"
                  id="vm-z4k"
                  aria-label="Virtual Machine"
                  className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                />
              </Field>
            </FieldLabel>
          </HudRadioGroup>
        </FieldSet>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldTitle className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Accent</FieldTitle>
            <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Select the accent color.</FieldDescription>
          </FieldContent>
          <FieldSet aria-label="Accent">
            <HudRadioGroup
              className="flex flex-wrap gap-2 text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
              value={activeTheme}
              onValueChange={setActiveTheme}
            >
              {accents.map((accent) => (
                <HudLabel
                  htmlFor={accent.value}
                  key={accent.value}
                  data-theme={accent.value}
                  className="flex size-6 items-center justify-center data-[theme=amber]:bg-amber-600 data-[theme=blue]:bg-blue-700 data-[theme=green]:bg-green-600 data-[theme=rose]:bg-rose-600 text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                >
                  <HudRadioGroupItem
                    id={accent.value}
                    value={accent.value}
                    aria-label={accent.name}
                    className="peer sr-only text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                  />
                  <CheckIcon className="hidden size-4 stroke-white peer-data-[state=checked]:block text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
                </HudLabel>
              ))}
            </HudRadioGroup>
          </FieldSet>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="number-of-gpus-f6l" className="font-mono tracking-[-0.03em] text-xs">Number of GPUs</FieldLabel>
            <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">You can add more later.</FieldDescription>
          </FieldContent>
          <HudButtonGroup>
            <HudInput
              id="number-of-gpus-f6l"
              placeholder="8"
              size={3}
              className="h-8 !w-14 font-mono text-foreground-secondary tracking-[-0.03em] text-xs bg-black/95 border border-border"
              maxLength={3}
            />
            <HudButton
              variant="outline"
              size="icon"
              type="button"
              aria-label="Decrement"
              className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs border border-border"
            >
              <IconMinus className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
            </HudButton>
            <HudButton
              variant="outline"
              size="icon"
              type="button"
              aria-label="Increment"
            >
              <IconPlus className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
            </HudButton>
          </HudButtonGroup>
        </Field>
        <FieldSeparator />
        <Field orientation="horizontal">
          <FieldContent>
            <FieldLabel htmlFor="tinting" className="font-mono tracking-[-0.03em] text-xs">Wallpaper Tinting</FieldLabel>
            <FieldDescription className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
              Allow the wallpaper to be tinted.
            </FieldDescription>
          </FieldContent>
          <HudSwitch id="tinting" defaultChecked className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
        </Field>
      </FieldGroup>
    </FieldSet>
  )
}