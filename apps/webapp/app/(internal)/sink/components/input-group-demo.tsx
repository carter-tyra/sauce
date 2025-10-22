"use client"

import { useState } from "react"
import {
  IconBrandJavascript,
  IconCheck,
  IconChevronDown,
  IconCopy,
  IconInfoCircle,
  IconLoader2,
  IconMicrophone,
  IconPlayerRecordFilled,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconServerSpark,
  IconStar,
  IconTrash,
} from "@tabler/icons-react"
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  EyeClosedIcon,
  FlipVerticalIcon,
  SearchIcon,
} from "lucide-react"
import { toast } from "sonner"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudButtonGroup,
  HudButtonGroupText,
} from "@/registry/sauce/ui/hud-button-group"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuItem,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/registry/sauce/ui/hud-field"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
  HudInputGroupText,
  HudInputGroupTextarea,
} from "@/registry/sauce/ui/hud-input-group"
import { HudKbd, HudKbdGroup } from "@/registry/sauce/ui/hud-kbd"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import { HudSpinner } from "@/registry/sauce/ui/hud-spinner"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

export function InputGroupDemo() {
  const [country, setCountry] = useState("+1")

  return (
    <div className="flex w-full flex-wrap gap-12 pb-72 *:[div]:w-full *:[div]:max-w-sm">
      <div className="flex flex-col gap-10">
        <Field>
          <FieldLabel htmlFor="input-default-01">
            Default (No Input Group)
          </FieldLabel>
          <HudInput placeholder="Default" id="input-default-01" />
        </Field>
        <Field>
          <FieldLabel htmlFor="input-group-02">Input Group</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-group-02" placeholder="Default" />
          </HudInputGroup>
        </Field>
        <Field data-disabled="true">
          <FieldLabel htmlFor="input-disabled-03">Disabled</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput
              id="input-disabled-03"
              placeholder="This field is disabled"
              disabled
            />
          </HudInputGroup>
        </Field>
        <Field data-invalid="true">
          <FieldLabel htmlFor="input-invalid-04">Invalid</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput
              id="input-invalid-04"
              placeholder="This field is invalid"
              aria-invalid="true"
            />
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-icon-left-05">Icon (left)</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-icon-left-05" />
            <HudInputGroupAddon>
              <SearchIcon className="text-muted-foreground" />
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-icon-left-06" />
            <HudInputGroupAddon>
              <FlipVerticalIcon className="text-muted-foreground" />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-icon-right-07">Icon (right)</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-icon-right-07" />
            <HudInputGroupAddon align="inline-end">
              <EyeClosedIcon />
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-icon-right-08" />
            <HudInputGroupAddon align="inline-end">
              <IconLoader2 className="text-muted-foreground animate-spin" />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-icon-both-09">Icon (both)</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-icon-both-09" />
            <HudInputGroupAddon>
              <IconMicrophone className="text-muted-foreground" />
            </HudInputGroupAddon>
            <HudInputGroupAddon align="inline-end">
              <IconPlayerRecordFilled className="animate-pulse text-red-500" />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-icon-both-10">Multiple Icons</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-icon-both-10" />
            <HudInputGroupAddon align="inline-end">
              <IconStar />
              <HudInputGroupButton
                size="icon-xs"
                onClick={() => toast.success("Copied to clipboard")}
              >
                <IconCopy />
              </HudInputGroupButton>
            </HudInputGroupAddon>
            <HudInputGroupAddon>
              <IconPlayerRecordFilled className="animate-pulse text-red-500" />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-description-10">Description</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-description-10" />
            <HudInputGroupAddon align="inline-end">
              <IconInfoCircle />
            </HudInputGroupAddon>
          </HudInputGroup>
          <FieldDescription>
            This is a description of the input group.
          </FieldDescription>
        </Field>
        <FieldGroup className="grid grid-cols-2 gap-4">
          <Field>
            <FieldLabel htmlFor="input-group-11">First Name</FieldLabel>
            <HudInputGroup>
              <HudInputGroupInput id="input-group-11" placeholder="First Name" />
              <HudInputGroupAddon align="inline-end">
                <IconInfoCircle />
              </HudInputGroupAddon>
            </HudInputGroup>
          </Field>
          <Field>
            <FieldLabel htmlFor="input-group-12">Last Name</FieldLabel>
            <HudInputGroup>
              <HudInputGroupInput id="input-group-12" placeholder="Last Name" />
              <HudInputGroupAddon align="inline-end">
                <IconInfoCircle />
              </HudInputGroupAddon>
            </HudInputGroup>
          </Field>
        </FieldGroup>
      </div>
      <div className="flex flex-col gap-10">
        <Field>
          <FieldLabel htmlFor="input-tooltip-20">HudTooltip</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-tooltip-20" />
            <HudInputGroupAddon align="inline-end">
              <HudTooltip>
                <HudTooltipTrigger asChild>
                  <HudInputGroupButton className="rounded-full" size="icon-xs">
                    <IconInfoCircle />
                  </HudInputGroupButton>
                </HudTooltipTrigger>
                <HudTooltipContent>This is content in a tooltip.</HudTooltipContent>
              </HudTooltip>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-dropdown-21">Dropdown</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-dropdown-21" />
            <HudInputGroupAddon>
              <HudDropdownMenu>
                <HudDropdownMenuTrigger asChild>
                  <HudInputGroupButton className="text-muted-foreground tabular-nums">
                    {country} <ChevronDownIcon />
                  </HudInputGroupButton>
                </HudDropdownMenuTrigger>
                <HudDropdownMenuContent
                  align="start"
                  className="min-w-16"
                  sideOffset={10}
                  alignOffset={-8}
                >
                  <HudDropdownMenuItem onClick={() => setCountry("+1")}>
                    +1
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem onClick={() => setCountry("+44")}>
                    +44
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem onClick={() => setCountry("+46")}>
                    +46
                  </HudDropdownMenuItem>
                </HudDropdownMenuContent>
              </HudDropdownMenu>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-label-10">Label</FieldLabel>
          <HudInputGroup>
            <HudInputGroupAddon>
              <FieldLabel htmlFor="input-label-10">Label</FieldLabel>
            </HudInputGroupAddon>
            <HudInputGroupInput id="input-label-10" />
          </HudInputGroup>
          <HudInputGroup className="gap-0">
            <HudInputGroupAddon>
              <FieldLabel
                htmlFor="input-prefix-11"
                className="text-muted-foreground"
              >
                example.com/
              </FieldLabel>
            </HudInputGroupAddon>
            <HudInputGroupInput id="input-prefix-11" />
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-optional-12" />
            <HudInputGroupAddon align="inline-end">
              <HudInputGroupText>(optional)</HudInputGroupText>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-button-13">HudButton</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-button-13" />
            <HudInputGroupAddon>
              <HudInputGroupButton>HudButton</HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-button-14" />
            <HudInputGroupAddon>
              <HudInputGroupButton variant="outline">HudButton</HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-button-15" />
            <HudInputGroupAddon>
              <HudInputGroupButton variant="secondary">HudButton</HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-button-16" />
            <HudInputGroupAddon align="inline-end">
              <HudInputGroupButton variant="secondary">HudButton</HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-button-17" />
            <HudInputGroupAddon align="inline-end">
              <HudInputGroupButton size="icon-xs">
                <IconCopy />
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-button-18" />
            <HudInputGroupAddon align="inline-end">
              <HudInputGroupButton variant="secondary" size="icon-xs">
                <IconTrash />
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup className="[--radius:9999px]">
            <HudPopover>
              <HudPopoverTrigger asChild>
                <HudInputGroupAddon>
                  <HudInputGroupButton variant="secondary" size="icon-xs">
                    <IconInfoCircle />
                  </HudInputGroupButton>
                </HudInputGroupAddon>
              </HudPopoverTrigger>
              <HudPopoverContent
                align="start"
                className="flex flex-col gap-1 rounded-xl text-sm"
              >
                <p className="font-medium">Your connection is not secure.</p>
                <p>
                  You should not enter any sensitive information on this site.
                </p>
              </HudPopoverContent>
            </HudPopover>
            <HudInputGroupAddon className="text-muted-foreground">
              https://
            </HudInputGroupAddon>
            <HudInputGroupInput id="input-secure-19" />
            <HudInputGroupAddon align="inline-end">
              <HudInputGroupButton
                size="icon-xs"
                onClick={() => toast.success("Added to favorites")}
              >
                <IconStar />
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-addon-20">Addon (block-start)</FieldLabel>
          <HudInputGroup className="h-auto">
            <HudInputGroupInput id="input-addon-20" />
            <HudInputGroupAddon align="block-start">
              <HudInputGroupText>First Name</HudInputGroupText>
              <IconInfoCircle className="text-muted-foreground ml-auto" />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-addon-21">Addon (block-end)</FieldLabel>
          <HudInputGroup className="h-auto">
            <HudInputGroupInput id="input-addon-21" />
            <HudInputGroupAddon align="block-end">
              <HudInputGroupText>20/240 characters</HudInputGroupText>
              <IconInfoCircle className="text-muted-foreground ml-auto" />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-comment-33">Default HudButton</FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="textarea-comment-33"
              placeholder="Share your thoughts..."
              className="py-2.5"
            />
            <HudInputGroupAddon align="block-end">
              <HudButtonGroup>
                <HudButton variant="outline" size="sm">
                  HudButton
                </HudButton>
                <HudButton variant="outline" size="icon" className="size-8">
                  <IconChevronDown />
                </HudButton>
              </HudButtonGroup>
              <HudButton variant="ghost" className="ml-auto" size="sm">
                Cancel
              </HudButton>
              <HudButton variant="default" size="sm">
                Post <ArrowRightIcon />
              </HudButton>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
      </div>
      <div className="flex flex-col gap-10">
        <Field>
          <FieldLabel htmlFor="input-kbd-22">Input Group with HudKbd</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-kbd-22" />
            <HudInputGroupAddon>
              <HudKbd>⌘K</HudKbd>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput id="input-kbd-23" />
            <HudInputGroupAddon align="inline-end">
              <HudKbd>⌘K</HudKbd>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput
              id="input-search-apps-24"
              placeholder="Search for Apps..."
            />
            <HudInputGroupAddon align="inline-end">Ask AI</HudInputGroupAddon>
            <HudInputGroupAddon align="inline-end">
              <HudKbd>Tab</HudKbd>
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudInputGroup>
            <HudInputGroupInput
              id="input-search-type-25"
              placeholder="Type to search..."
            />
            <HudInputGroupAddon align="inline-start">
              <IconServerSpark />
            </HudInputGroupAddon>
            <HudInputGroupAddon align="inline-end">
              <HudKbdGroup>
                <HudKbd>Ctrl</HudKbd>
                <HudKbd>C</HudKbd>
              </HudKbdGroup>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="input-username-26">Username</FieldLabel>
          <HudInputGroup>
            <HudInputGroupInput id="input-username-26" defaultValue="shadcn" />
            <HudInputGroupAddon align="inline-end">
              <div className="flex size-4 items-center justify-center rounded-full bg-green-500 dark:bg-green-800">
                <IconCheck className="size-3 text-white" />
              </div>
            </HudInputGroupAddon>
          </HudInputGroup>
          <FieldDescription className="text-green-700">
            This username is available.
          </FieldDescription>
        </Field>
        <HudInputGroup>
          <HudInputGroupInput
            id="input-search-docs-27"
            placeholder="Search documentation..."
          />
          <HudInputGroupAddon>
            <IconSearch />
          </HudInputGroupAddon>
          <HudInputGroupAddon align="inline-end">12 results</HudInputGroupAddon>
        </HudInputGroup>
        <HudInputGroup data-disabled="true">
          <HudInputGroupInput
            id="input-search-disabled-28"
            placeholder="Search documentation..."
            disabled
          />
          <HudInputGroupAddon>
            <IconSearch />
          </HudInputGroupAddon>
          <HudInputGroupAddon align="inline-end">Disabled</HudInputGroupAddon>
        </HudInputGroup>
        <Field>
          <FieldLabel htmlFor="url">With HudButton Group</FieldLabel>
          <HudButtonGroup>
            <HudButtonGroupText>https://</HudButtonGroupText>
            <HudInputGroup>
              <HudInputGroupInput id="url" />
              <HudInputGroupAddon align="inline-end">
                <IconInfoCircle />
              </HudInputGroupAddon>
            </HudInputGroup>
            <HudButtonGroupText>.com</HudButtonGroupText>
          </HudButtonGroup>
          <FieldDescription>
            This is a description of the input group.
          </FieldDescription>
        </Field>
        <Field data-disabled="true">
          <FieldLabel htmlFor="input-group-29">Loading</FieldLabel>
          <FieldDescription>
            This is a description of the input group.
          </FieldDescription>
          <HudInputGroup>
            <HudInputGroupInput
              id="input-group-29"
              disabled
              defaultValue="shadcn"
            />
            <HudInputGroupAddon align="inline-end">
              <HudSpinner />
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>

        <Field>
          <FieldLabel htmlFor="textarea-code-32">Code Editor</FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="textarea-code-32"
              placeholder="console.log('Hello, world!');"
              className="min-h-[300px] py-3"
            />
            <HudInputGroupAddon align="block-start" className="border-b">
              <HudInputGroupText className="font-mono font-medium">
                <IconBrandJavascript />
                script.js
              </HudInputGroupText>
              <HudInputGroupButton size="icon-xs" className="ml-auto">
                <IconRefresh />
              </HudInputGroupButton>
              <HudInputGroupButton size="icon-xs" variant="ghost">
                <IconCopy />
              </HudInputGroupButton>
            </HudInputGroupAddon>
            <HudInputGroupAddon align="block-end" className="border-t">
              <HudInputGroupText>Line 1, Column 1</HudInputGroupText>
              <HudInputGroupText className="ml-auto">JavaScript</HudInputGroupText>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
      </div>
      <div className="flex flex-col gap-10">
        <Field>
          <FieldLabel htmlFor="textarea-header-footer-12">Default</FieldLabel>
          <HudTextarea
            id="textarea-header-footer-12"
            placeholder="Enter your text here..."
          />
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-header-footer-13">
            Input Group
          </FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="textarea-header-footer-13"
              placeholder="Enter your text here..."
            />
          </HudInputGroup>
          <FieldDescription>
            This is a description of the input group.
          </FieldDescription>
        </Field>
        <Field data-invalid="true">
          <FieldLabel htmlFor="textarea-header-footer-14">Invalid</FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="textarea-header-footer-14"
              placeholder="Enter your text here..."
              aria-invalid="true"
            />
          </HudInputGroup>
          <FieldDescription>
            This is a description of the input group.
          </FieldDescription>
        </Field>
        <Field data-disabled="true">
          <FieldLabel htmlFor="textarea-header-footer-15">Disabled</FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="textarea-header-footer-15"
              placeholder="Enter your text here..."
              disabled
            />
          </HudInputGroup>
          <FieldDescription>
            This is a description of the input group.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-header-footer-30">Textarea</FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="textarea-header-footer-30"
              placeholder="Enter your text here..."
            />
            <HudInputGroupAddon align="block-end">
              <HudInputGroupText>0/280 characters</HudInputGroupText>
              <HudInputGroupButton
                variant="default"
                size="icon-xs"
                className="ml-auto rounded-full"
              >
                <ArrowUpIcon />
                <span className="sr-only">Send</span>
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
        <Field>
          <FieldLabel htmlFor="prompt-31">Enter your prompt</FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="prompt-31"
              placeholder="Ask, Search or Chat..."
            />
            <HudInputGroupAddon align="block-end">
              <HudInputGroupButton
                variant="outline"
                className="rounded-full"
                size="icon-xs"
              >
                <IconPlus />
              </HudInputGroupButton>
              <HudDropdownMenu>
                <HudDropdownMenuTrigger asChild>
                  <HudInputGroupButton variant="ghost">Auto</HudInputGroupButton>
                </HudDropdownMenuTrigger>
                <HudDropdownMenuContent side="top" align="start">
                  <HudDropdownMenuItem>Auto</HudDropdownMenuItem>
                  <HudDropdownMenuItem>Agent</HudDropdownMenuItem>
                  <HudDropdownMenuItem>Manual</HudDropdownMenuItem>
                </HudDropdownMenuContent>
              </HudDropdownMenu>
              <HudInputGroupText className="ml-auto">
                12 messages left
              </HudInputGroupText>
              <HudInputGroupButton
                variant="default"
                className="rounded-full"
                size="icon-xs"
              >
                <ArrowUpIcon />
                <span className="sr-only">Send</span>
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
          <FieldDescription>
            This is a description of the input group.
          </FieldDescription>
        </Field>
        <Field>
          <FieldLabel htmlFor="textarea-comment-31">Comment Box</FieldLabel>
          <HudInputGroup>
            <HudInputGroupTextarea
              id="textarea-comment-31"
              placeholder="Share your thoughts..."
            />
            <HudInputGroupAddon align="block-end">
              <HudInputGroupButton variant="ghost" className="ml-auto" size="sm">
                Cancel
              </HudInputGroupButton>
              <HudInputGroupButton variant="default" size="sm">
                Post Comment
              </HudInputGroupButton>
            </HudInputGroupAddon>
          </HudInputGroup>
        </Field>
      </div>
    </div>
  )
}