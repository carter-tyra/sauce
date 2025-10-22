"use client"

import { useState } from "react"
import { CircleIcon, InfoIcon } from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/registry/sauce/ui/hud-field"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import { HudKbd } from "@/registry/sauce/ui/hud-kbd"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectSeparator,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import {
  HudTabs,
  HudTabsContent,
  HudTabsList,
  HudTabsTrigger,
} from "@/registry/sauce/ui/hud-tabs"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

const spokenLanguages = [
  { label: "English", value: "en" },
  { label: "Spanish", value: "es" },
  { label: "French", value: "fr" },
  { label: "German", value: "de" },
  { label: "Italian", value: "it" },
  { label: "Portuguese", value: "pt" },
  { label: "Russian", value: "ru" },
  { label: "Chinese", value: "zh" },
  { label: "Japanese", value: "ja" },
  { label: "Korean", value: "ko" },
  { label: "Arabic", value: "ar" },
  { label: "Hindi", value: "hi" },
  { label: "Bengali", value: "bn" },
  { label: "Telugu", value: "te" },
  { label: "Marathi", value: "mr" },
  { label: "Kannada", value: "kn" },
  { label: "Malayalam", value: "ml" },
]

const voices = [
  { label: "Samantha", value: "samantha" },
  { label: "Alex", value: "alex" },
  { label: "Fred", value: "fred" },
  { label: "Victoria", value: "victoria" },
  { label: "Tom", value: "tom" },
  { label: "Karen", value: "karen" },
  { label: "Sam", value: "sam" },
  { label: "Daniel", value: "daniel" },
]

const personalities = [
  {
    label: "Friendly",
    value: "friendly",
    description: "Friendly and approachable.",
  },
  {
    label: "Professional",
    value: "professional",
    description: "Professional and authoritative.",
  },
  { label: "Funny", value: "funny", description: "Funny and light-hearted." },
  {
    label: "Sarcastic",
    value: "sarcastic",
    description: "Sarcastic and witty.",
  },
  { label: "Cynical", value: "cynical", description: "Cynical and skeptical." },
]

const instructions = [
  {
    label: "Witty",
    value: "witty",
    description: "Use quick and clever responses when appropriate.",
  },
  {
    label: "Professional",
    value: "professional",
    description: "Have a professional and authoritative tone.",
  },
  {
    label: "Funny",
    value: "funny",
    description: "Use humor and wit to engage the user.",
  },
  {
    label: "Sarcastic",
    value: "sarcastic",
    description: "Use sarcasm and wit to engage the user.",
  },
  {
    label: "Cynical",
    value: "cynical",
    description: "Use cynicism and skepticism to engage the user.",
  },
]

export function ChatSettings() {
  const [tab, setTab] = useState("general")
  const [theme, setTheme] = useState("system")
  const [accentColor, setAccentColor] = useState("default")
  const [spokenLanguage, setSpokenLanguage] = useState("en")
  const [voice, setVoice] = useState("samantha")
  const [personality, setPersonality] = useState("friendly")
  const [customInstructions, setCustomInstructions] = useState("")

  return (
    <div className="flex flex-col gap-4">
      <HudButton variant="outline" asChild className="w-full md:hidden">
        <select
          value={tab}
          onChange={(e) => setTab(e.target.value)}
          className="appearance-none"
        >
          <option value="general">General</option>
          <option value="notifications">Notifications</option>
          <option value="personalization">Personalization</option>
          <option value="security">Security</option>
        </select>
      </HudButton>
      <HudTabs value={tab} onValueChange={setTab}>
        <HudTabsList className="hidden md:flex">
          <HudTabsTrigger value="general">General</HudTabsTrigger>
          <HudTabsTrigger value="notifications">Notifications</HudTabsTrigger>
          <HudTabsTrigger value="personalization">Personalization</HudTabsTrigger>
          <HudTabsTrigger value="security">Security</HudTabsTrigger>
        </HudTabsList>
        <div className="rounded-lg border p-6 [&_[data-slot=select-trigger]]:min-w-[125px]">
          <HudTabsContent value="general">
            <FieldSet>
              <FieldGroup>
                <Field orientation="horizontal">
                  <FieldLabel htmlFor="theme">Theme</FieldLabel>
                  <HudSelect value={theme} onValueChange={setTheme}>
                    <HudSelectTrigger id="theme">
                      <HudSelectValue placeholder="Select" />
                    </HudSelectTrigger>
                    <HudSelectContent align="end">
                      <HudSelectItem value="light">Light</HudSelectItem>
                      <HudSelectItem value="dark">Dark</HudSelectItem>
                      <HudSelectItem value="system">System</HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                </Field>
                <FieldSeparator />
                <Field orientation="horizontal">
                  <FieldLabel htmlFor="accent-color">Accent Color</FieldLabel>
                  <HudSelect value={accentColor} onValueChange={setAccentColor}>
                    <HudSelectTrigger id="accent-color">
                      <HudSelectValue placeholder="Select" />
                    </HudSelectTrigger>
                    <HudSelectContent align="end">
                      <HudSelectItem value="default">
                        <CircleIcon className="fill-neutral-500 stroke-neutral-500 dark:fill-neutral-400 dark:stroke-neutral-400" />
                        Default
                      </HudSelectItem>
                      <HudSelectItem value="red">
                        <CircleIcon className="fill-red-500 stroke-red-500 dark:fill-red-400 dark:stroke-red-400" />
                        Red
                      </HudSelectItem>
                      <HudSelectItem value="blue">
                        <CircleIcon className="fill-blue-500 stroke-blue-500 dark:fill-blue-400 dark:stroke-blue-400" />
                        Blue
                      </HudSelectItem>
                      <HudSelectItem value="green">
                        <CircleIcon className="fill-green-500 stroke-green-500 dark:fill-green-400 dark:stroke-green-400" />
                        Green
                      </HudSelectItem>
                      <HudSelectItem value="purple">
                        <CircleIcon className="fill-purple-500 stroke-purple-500 dark:fill-purple-400 dark:stroke-purple-400" />
                        Purple
                      </HudSelectItem>
                      <HudSelectItem value="pink">
                        <CircleIcon className="fill-pink-500 stroke-pink-500 dark:fill-pink-400 dark:stroke-pink-400" />
                        Pink
                      </HudSelectItem>
                    </HudSelectContent>
                  </HudSelect>
                </Field>
                <FieldSeparator />
                <Field orientation="responsive">
                  <FieldContent>
                    <FieldLabel htmlFor="spoken-language">
                      Spoken Language
                    </FieldLabel>
                    <FieldDescription>
                      For best results, select the language you mainly speak. If
                      it&apos;s not listed, it may still be supported via
                      auto-detection.
                    </FieldDescription>
                  </FieldContent>
                  <HudSelect
                    value={spokenLanguage}
                    onValueChange={setSpokenLanguage}
                  >
                    <HudSelectTrigger id="spoken-language">
                      <HudSelectValue placeholder="Select" />
                    </HudSelectTrigger>
                    <HudSelectContent align="end" position="item-aligned">
                      <HudSelectItem value="auto">Auto</HudSelectItem>
                      <HudSelectSeparator />
                      {spokenLanguages.map((language) => (
                        <HudSelectItem key={language.value} value={language.value}>
                          {language.label}
                        </HudSelectItem>
                      ))}
                    </HudSelectContent>
                  </HudSelect>
                </Field>
                <FieldSeparator />
                <Field orientation="horizontal">
                  <FieldLabel htmlFor="voice">Voice</FieldLabel>
                  <HudSelect value={voice} onValueChange={setVoice}>
                    <HudSelectTrigger id="voice">
                      <HudSelectValue placeholder="Select" />
                    </HudSelectTrigger>
                    <HudSelectContent align="end" position="item-aligned">
                      {voices.map((voice) => (
                        <HudSelectItem key={voice.value} value={voice.value}>
                          {voice.label}
                        </HudSelectItem>
                      ))}
                    </HudSelectContent>
                  </HudSelect>
                </Field>
              </FieldGroup>
            </FieldSet>
          </HudTabsContent>
          <HudTabsContent value="notifications">
            <FieldGroup>
              <FieldSet>
                <FieldLabel>Responses</FieldLabel>
                <FieldDescription>
                  Get notified when ChatGPT responds to requests that take time,
                  like research or image generation.
                </FieldDescription>
                <FieldGroup data-slot="checkbox-group">
                  <Field orientation="horizontal">
                    <HudCheckbox id="push" defaultChecked disabled />
                    <FieldLabel htmlFor="push" className="font-normal">
                      Push notifications
                    </FieldLabel>
                  </Field>
                </FieldGroup>
              </FieldSet>
              <FieldSeparator />
              <FieldSet>
                <FieldLabel>Tasks</FieldLabel>
                <FieldDescription>
                  Get notified when tasks you&apos;ve created have updates.{" "}
                  <a href="#">Manage tasks</a>
                </FieldDescription>
                <FieldGroup data-slot="checkbox-group">
                  <Field orientation="horizontal">
                    <HudCheckbox id="push-tasks" />
                    <FieldLabel htmlFor="push-tasks" className="font-normal">
                      Push notifications
                    </FieldLabel>
                  </Field>
                  <Field orientation="horizontal">
                    <HudCheckbox id="email-tasks" />
                    <FieldLabel htmlFor="email-tasks" className="font-normal">
                      Email notifications
                    </FieldLabel>
                  </Field>
                </FieldGroup>
              </FieldSet>
            </FieldGroup>
          </HudTabsContent>
          <HudTabsContent value="personalization">
            <FieldGroup>
              <Field orientation="responsive">
                <FieldLabel htmlFor="nickname">Nickname</FieldLabel>
                <HudInputGroup>
                  <HudInputGroupInput
                    id="nickname"
                    placeholder="Broski"
                    className="@md/field-group:max-w-[200px]"
                  />
                  <HudInputGroupAddon align="inline-end">
                    <HudTooltip>
                      <HudTooltipTrigger asChild>
                        <HudInputGroupButton size="icon-xs">
                          <InfoIcon />
                        </HudInputGroupButton>
                      </HudTooltipTrigger>
                      <HudTooltipContent className="flex items-center gap-2">
                        Used to identify you in the chat. <HudKbd>N</HudKbd>
                      </HudTooltipContent>
                    </HudTooltip>
                  </HudInputGroupAddon>
                </HudInputGroup>
              </Field>
              <FieldSeparator />
              <Field
                orientation="responsive"
                className="@md/field-group:flex-col @2xl/field-group:flex-row"
              >
                <FieldContent>
                  <FieldLabel htmlFor="about">More about you</FieldLabel>
                  <FieldDescription>
                    Tell us more about yourself. This will be used to help us
                    personalize your experience.
                  </FieldDescription>
                </FieldContent>
                <HudTextarea
                  id="about"
                  placeholder="I'm a software engineer..."
                  className="min-h-[120px] @md/field-group:min-w-full @2xl/field-group:min-w-[300px]"
                />
              </Field>
              <FieldSeparator />
              <FieldLabel>
                <Field orientation="horizontal">
                  <FieldContent>
                    <FieldLabel htmlFor="customization">
                      Enable customizations
                    </FieldLabel>
                    <FieldDescription>
                      Enable customizations to make ChatGPT more personalized.
                    </FieldDescription>
                  </FieldContent>
                  <HudSwitch id="customization" defaultChecked />
                </Field>
              </FieldLabel>
              <FieldSeparator />
              <Field orientation="responsive">
                <FieldContent>
                  <FieldLabel htmlFor="personality">
                    ChatGPT Personality
                  </FieldLabel>
                  <FieldDescription>
                    Set the style and tone ChatGPT should use when responding.
                  </FieldDescription>
                </FieldContent>
                <HudSelect value={personality} onValueChange={setPersonality}>
                  <HudSelectTrigger id="personality">
                    {personalities.find((p) => p.value === personality)?.label}
                  </HudSelectTrigger>
                  <HudSelectContent align="end">
                    {personalities.map((personality) => (
                      <HudSelectItem
                        key={personality.value}
                        value={personality.value}
                      >
                        <FieldContent className="gap-0.5">
                          <FieldLabel>{personality.label}</FieldLabel>
                          <FieldDescription className="text-xs">
                            {personality.description}
                          </FieldDescription>
                        </FieldContent>
                      </HudSelectItem>
                    ))}
                  </HudSelectContent>
                </HudSelect>
              </Field>
              <FieldSeparator />
              <Field>
                <FieldLabel htmlFor="instructions">
                  Custom Instructions
                </FieldLabel>
                <HudTextarea
                  id="instructions"
                  value={customInstructions}
                  onChange={(e) => setCustomInstructions(e.target.value)}
                />
                <div className="flex flex-wrap gap-2">
                  {instructions.map((instruction) => (
                    <HudButton
                      variant="outline"
                      key={instruction.value}
                      value={instruction.value}
                      className="rounded-full"
                      size="sm"
                      onClick={() =>
                        setCustomInstructions(
                          `${customInstructions} ${instruction.description}`
                        )
                      }
                    >
                      {instruction.label}
                    </HudButton>
                  ))}
                </div>
              </Field>
            </FieldGroup>
          </HudTabsContent>
          <HudTabsContent value="security">
            <FieldGroup>
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldLabel htmlFor="2fa">
                    Multi-factor authentication
                  </FieldLabel>
                  <FieldDescription>
                    Enable multi-factor authentication to secure your account.
                    If you do not have a two-factor authentication device, you
                    can use a one-time code sent to your email.
                  </FieldDescription>
                </FieldContent>
                <HudSwitch id="2fa" />
              </Field>
              <FieldSeparator />
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>Log out</FieldTitle>
                  <FieldDescription>
                    Log out of your account on this device.
                  </FieldDescription>
                </FieldContent>
                <HudButton variant="outline" size="sm">
                  Log Out
                </HudButton>
              </Field>
              <FieldSeparator />
              <Field orientation="horizontal">
                <FieldContent>
                  <FieldTitle>Log out of all devices</FieldTitle>
                  <FieldDescription>
                    This will log you out of all devices, including the current
                    session. It may take up to 30 minutes for the changes to
                    take effect.
                  </FieldDescription>
                </FieldContent>
                <HudButton variant="outline" size="sm">
                  Log Out All
                </HudButton>
              </Field>
            </FieldGroup>
          </HudTabsContent>
        </div>
      </HudTabs>
    </div>
  )
}