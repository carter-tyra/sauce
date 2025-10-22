"use client"

import { useState } from "react"
import {
  IconArrowRight,
  IconBrandGithubCopilot,
  IconChevronDown,
  IconCircleCheck,
  IconCloudCode,
  IconHeart,
  IconMinus,
  IconPin,
  IconPlus,
  IconUserCircle,
} from "@tabler/icons-react"
import {
  AlertTriangleIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
  AudioLinesIcon,
  CheckIcon,
  ChevronDownIcon,
  CopyIcon,
  FlipHorizontalIcon,
  FlipVerticalIcon,
  MoreHorizontalIcon,
  PercentIcon,
  RotateCwIcon,
  SearchIcon,
  ShareIcon,
  TrashIcon,
  UserRoundXIcon,
  VolumeOffIcon,
} from "lucide-react"

import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudButtonGroup,
  HudButtonGroupSeparator,
  HudButtonGroupText,
} from "@/registry/sauce/ui/hud-button-group"
import {
  HudDropdownMenu,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuSeparator,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import { Field, FieldGroup } from "@/registry/sauce/ui/hud-field"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupInput,
} from "@/registry/sauce/ui/hud-input-group"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import {
  HudSelect,
  HudSelectContent,
  HudSelectItem,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudSeparator } from "@/registry/sauce/ui/hud-separator"
import { HudTextarea } from "@/registry/sauce/ui/hud-textarea"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

export function ButtonGroupDemo() {
  const [currency, setCurrency] = useState("$")
  return (
    <div className="flex gap-12">
      <div className="flex max-w-sm flex-col gap-6">
        <HudButtonGroup>
          <HudButton>HudButton</HudButton>
          <HudButton>
            Get Started <IconArrowRight />
          </HudButton>
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButton>HudButton</HudButton>
          <HudButtonGroupSeparator className="bg-primary/80" />
          <HudButton>
            Get Started <IconArrowRight />
          </HudButton>
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButton variant="outline">HudButton</HudButton>
          <HudInput placeholder="Type something here..." />
        </HudButtonGroup>
        <HudButtonGroup>
          <HudInput placeholder="Type something here..." />
          <HudButton variant="outline">HudButton</HudButton>
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButton variant="outline">HudButton</HudButton>
          <HudButton variant="outline">Another HudButton</HudButton>
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButtonGroupText>Text</HudButtonGroupText>
          <HudButton variant="outline">Another HudButton</HudButton>
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButtonGroupText asChild>
            <HudLabel htmlFor="input">
              <IconCloudCode /> GPU Size
            </HudLabel>
          </HudButtonGroupText>
          <HudInput id="input" placeholder="Type something here..." />
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButtonGroupText>Prefix</HudButtonGroupText>
          <HudInput id="input" placeholder="Type something here..." />
          <HudButtonGroupText>Suffix</HudButtonGroupText>
        </HudButtonGroup>
        <div className="flex gap-4">
          <HudButtonGroup>
            <HudButton variant="outline">Update</HudButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudButton variant="outline">
                  <ChevronDownIcon />
                </HudButton>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent align="end">
                <HudDropdownMenuItem>Disable</HudDropdownMenuItem>
                <HudDropdownMenuItem variant="destructive">
                  Uninstall
                </HudDropdownMenuItem>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudButtonGroup>
          <HudButtonGroup className="[--radius:9999px]">
            <HudButton variant="outline">Follow</HudButton>
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudButton variant="outline" className="!pl-2">
                  <ChevronDownIcon />
                </HudButton>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent align="end" className="[--radius:0.95rem]">
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem>
                    <VolumeOffIcon />
                    Mute Conversation
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <CheckIcon />
                    Mark as Read
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <AlertTriangleIcon />
                    Report Conversation
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <UserRoundXIcon />
                    Block User
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <ShareIcon />
                    Share Conversation
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <CopyIcon />
                    Copy Conversation
                  </HudDropdownMenuItem>
                </HudDropdownMenuGroup>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem variant="destructive">
                    <TrashIcon />
                    Delete Conversation
                  </HudDropdownMenuItem>
                </HudDropdownMenuGroup>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudButtonGroup>
          <HudButtonGroup className="[--radius:0.9rem]">
            <HudButton variant="secondary">Actions</HudButton>
            <HudButtonGroupSeparator />
            <HudDropdownMenu>
              <HudDropdownMenuTrigger asChild>
                <HudButton variant="secondary">
                  <MoreHorizontalIcon />
                </HudButton>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent align="end" className="[--radius:0.9rem]">
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem>
                    <IconCircleCheck />
                    HudSelect Messages
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <IconPin />
                    Edit Pins
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <IconUserCircle />
                    Set Up Name & Photo
                  </HudDropdownMenuItem>
                </HudDropdownMenuGroup>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
          </HudButtonGroup>
        </div>
        <Field>
          <HudLabel htmlFor="amount">Amount</HudLabel>
          <HudButtonGroup>
            <HudSelect value={currency} onValueChange={setCurrency}>
              <HudSelectTrigger className="font-mono">{currency}</HudSelectTrigger>
              <HudSelectContent>
                <HudSelectItem value="$">$</HudSelectItem>
                <HudSelectItem value="€">€</HudSelectItem>
                <HudSelectItem value="£">£</HudSelectItem>
              </HudSelectContent>
            </HudSelect>
            <HudInput placeholder="Enter amount to send" />
            <HudButton variant="outline">
              <ArrowRightIcon />
            </HudButton>
          </HudButtonGroup>
        </Field>
      </div>
      <div className="flex max-w-xs flex-col gap-6">
        <HudButtonGroup className="[--spacing:0.2rem]">
          <HudButton variant="outline">
            <FlipHorizontalIcon />
          </HudButton>
          <HudButton variant="outline">
            <FlipVerticalIcon />
          </HudButton>
          <HudButton variant="outline">
            <RotateCwIcon />
          </HudButton>
          <HudInputGroup>
            <HudInputGroupInput placeholder="0.00" />
            <HudInputGroupAddon
              align="inline-end"
              className="text-muted-foreground"
            >
              <PercentIcon />
            </HudInputGroupAddon>
          </HudInputGroup>
        </HudButtonGroup>
        <div className="flex gap-2 [--radius:0.95rem] [--ring:var(--color-blue-300)] [--spacing:0.22rem] **:[.shadow-xs]:shadow-none">
          <HudInputGroup>
            <HudInputGroupInput placeholder="Type to search..." />
            <HudInputGroupAddon
              align="inline-start"
              className="text-muted-foreground"
            >
              <SearchIcon />
            </HudInputGroupAddon>
          </HudInputGroup>
          <HudButtonGroup>
            <HudButton variant="outline">
              <IconBrandGithubCopilot />
            </HudButton>
            <HudPopover>
              <HudPopoverTrigger asChild>
                <HudButton variant="outline">
                  <IconCloudCode />
                  <IconChevronDown />
                </HudButton>
              </HudPopoverTrigger>
              <HudPopoverContent align="end" className="rounded-xl p-0 text-sm">
                <div className="px-4 py-3">
                  <div className="text-sm font-medium">Agent Tasks</div>
                </div>
                <HudSeparator />
                <div className="p-4 *:[p:not(:last-child)]:mb-2">
                  <HudTextarea
                    placeholder="Describe your task in natural language."
                    className="mb-4 resize-none"
                  />
                  <p className="font-medium">Start a new task with Copilot</p>
                  <p className="text-muted-foreground">
                    Describe your task in natural language. Copilot will work in
                    the background and open a pull request for your review.
                  </p>
                </div>
              </HudPopoverContent>
            </HudPopover>
          </HudButtonGroup>
        </div>
        <FieldGroup className="grid grid-cols-2 gap-4 [--spacing:0.22rem]">
          <Field>
            <HudLabel htmlFor="width">Width</HudLabel>
            <HudButtonGroup>
              <HudInputGroup>
                <HudInputGroupInput id="width" />
                <HudInputGroupAddon className="text-muted-foreground">
                  W
                </HudInputGroupAddon>
                <HudInputGroupAddon
                  align="inline-end"
                  className="text-muted-foreground"
                >
                  px
                </HudInputGroupAddon>
              </HudInputGroup>
              <HudButton variant="outline" size="icon">
                <IconMinus />
              </HudButton>
              <HudButton variant="outline" size="icon">
                <IconPlus />
              </HudButton>
            </HudButtonGroup>
          </Field>
          <Field className="w-full">
            <HudLabel htmlFor="color">Color</HudLabel>
            <HudButtonGroup className="w-full">
              <HudInputGroup>
                <HudInputGroupInput id="color" />
                <HudInputGroupAddon align="inline-start">
                  <HudPopover>
                    <HudPopoverTrigger asChild>
                      <HudInputGroupButton>
                        <span className="size-4 rounded-xs bg-blue-600" />
                      </HudInputGroupButton>
                    </HudPopoverTrigger>
                    <HudPopoverContent
                      align="start"
                      className="max-w-48 rounded-lg p-2"
                      alignOffset={-8}
                      sideOffset={8}
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {[
                          "#EA4335", // Red
                          "#FBBC04", // Yellow
                          "#34A853", // Green
                          "#4285F4", // Blue
                          "#9333EA", // Purple
                          "#EC4899", // Pink
                          "#10B981", // Emerald
                          "#F97316", // Orange
                          "#6366F1", // Indigo
                          "#14B8A6", // Teal
                          "#8B5CF6", // Violet
                          "#F59E0B", // Amber
                        ].map((color) => (
                          <div
                            key={color}
                            className="size-6 cursor-pointer rounded-sm transition-transform hover:scale-110"
                            style={{ backgroundColor: color }}
                          />
                        ))}
                      </div>
                    </HudPopoverContent>
                  </HudPopover>
                </HudInputGroupAddon>
                <HudInputGroupAddon
                  align="inline-end"
                  className="text-muted-foreground"
                >
                  %
                </HudInputGroupAddon>
              </HudInputGroup>
            </HudButtonGroup>
          </Field>
        </FieldGroup>
        <HudButtonGroup>
          <HudButton variant="outline">
            <IconHeart /> Like
          </HudButton>
          <HudButton
            variant="outline"
            asChild
            className="text-muted-foreground pointer-events-none px-2"
          >
            <span>1.2K</span>
          </HudButton>
        </HudButtonGroup>
        <ExportButtonGroup />
        <HudButtonGroup>
          <HudSelect defaultValue="hours">
            <HudSelectTrigger id="duration">
              <HudSelectValue placeholder="HudSelect duration" />
            </HudSelectTrigger>
            <HudSelectContent>
              <HudSelectItem value="hours">Hours</HudSelectItem>
              <HudSelectItem value="days">Days</HudSelectItem>
              <HudSelectItem value="weeks">Weeks</HudSelectItem>
            </HudSelectContent>
          </HudSelect>
          <HudInput />
        </HudButtonGroup>
        <HudButtonGroup className="[--radius:9999rem]">
          <HudButtonGroup>
            <HudButton variant="outline" size="icon">
              <IconPlus />
            </HudButton>
          </HudButtonGroup>
          <HudButtonGroup>
            <HudInputGroup>
              <HudInputGroupInput placeholder="Send a message..." />
              <HudTooltip>
                <HudTooltipTrigger asChild>
                  <HudInputGroupAddon align="inline-end">
                    <AudioLinesIcon />
                  </HudInputGroupAddon>
                </HudTooltipTrigger>
                <HudTooltipContent>Voice Mode</HudTooltipContent>
              </HudTooltip>
            </HudInputGroup>
          </HudButtonGroup>
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButton variant="outline" size="sm">
            <ArrowLeftIcon />
            Previous
          </HudButton>
          <HudButton variant="outline" size="sm">
            1
          </HudButton>
          <HudButton variant="outline" size="sm">
            2
          </HudButton>
          <HudButton variant="outline" size="sm">
            3
          </HudButton>
          <HudButton variant="outline" size="sm">
            4
          </HudButton>
          <HudButton variant="outline" size="sm">
            5
          </HudButton>
          <HudButton variant="outline" size="sm">
            Next
            <ArrowRightIcon />
          </HudButton>
        </HudButtonGroup>
        <HudButtonGroup className="[--radius:0.9rem] [--spacing:0.22rem]">
          <HudButtonGroup>
            <HudButton variant="outline">1</HudButton>
            <HudButton variant="outline">2</HudButton>
            <HudButton variant="outline">3</HudButton>
            <HudButton variant="outline">4</HudButton>
            <HudButton variant="outline">5</HudButton>
          </HudButtonGroup>
          <HudButtonGroup>
            <HudButton variant="outline" size="icon">
              <ArrowLeftIcon />
            </HudButton>
            <HudButton variant="outline" size="icon">
              <ArrowRightIcon />
            </HudButton>
          </HudButtonGroup>
        </HudButtonGroup>
        <HudButtonGroup>
          <HudButtonGroup>
            <HudButton variant="outline">
              <ArrowLeftIcon />
            </HudButton>
            <HudButton variant="outline">
              <ArrowRightIcon />
            </HudButton>
          </HudButtonGroup>
          <HudButtonGroup aria-label="Single navigation button">
            <HudButton variant="outline" size="icon">
              <ArrowLeftIcon />
            </HudButton>
          </HudButtonGroup>
        </HudButtonGroup>
      </div>
      <div className="flex max-w-xs flex-col gap-6">
        <Field>
          <HudLabel id="alignment-label">Text Alignment</HudLabel>
          <HudButtonGroup aria-labelledby="alignment-label">
            <HudButton variant="outline" size="sm">
              Left
            </HudButton>
            <HudButton variant="outline" size="sm">
              Center
            </HudButton>
            <HudButton variant="outline" size="sm">
              Right
            </HudButton>
            <HudButton variant="outline" size="sm">
              Justify
            </HudButton>
          </HudButtonGroup>
        </Field>
        <div className="flex gap-6">
          <HudButtonGroup
            orientation="vertical"
            aria-label="Media controls"
            className="h-fit"
          >
            <HudButton variant="outline" size="icon">
              <IconPlus />
            </HudButton>
            <HudButton variant="outline" size="icon">
              <IconMinus />
            </HudButton>
          </HudButtonGroup>
          <HudButtonGroup orientation="vertical" aria-label="Design tools palette">
            <HudButtonGroup orientation="vertical">
              <HudButton variant="outline" size="icon">
                <SearchIcon />
              </HudButton>
              <HudButton variant="outline" size="icon">
                <CopyIcon />
              </HudButton>
              <HudButton variant="outline" size="icon">
                <ShareIcon />
              </HudButton>
            </HudButtonGroup>
            <HudButtonGroup orientation="vertical">
              <HudButton variant="outline" size="icon">
                <FlipHorizontalIcon />
              </HudButton>
              <HudButton variant="outline" size="icon">
                <FlipVerticalIcon />
              </HudButton>
              <HudButton variant="outline" size="icon">
                <RotateCwIcon />
              </HudButton>
            </HudButtonGroup>
            <HudButtonGroup>
              <HudButton variant="outline" size="icon">
                <TrashIcon />
              </HudButton>
            </HudButtonGroup>
          </HudButtonGroup>
          <HudButtonGroup orientation="vertical">
            <HudButton variant="outline" size="sm">
              <IconPlus /> Increase
            </HudButton>
            <HudButton variant="outline" size="sm">
              <IconMinus /> Decrease
            </HudButton>
          </HudButtonGroup>
          <HudButtonGroup orientation="vertical">
            <HudButton variant="secondary" size="sm">
              <IconPlus /> Increase
            </HudButton>
            <HudButtonGroupSeparator orientation="horizontal" />
            <HudButton variant="secondary" size="sm">
              <IconMinus /> Decrease
            </HudButton>
          </HudButtonGroup>
        </div>
      </div>
    </div>
  )
}

function ExportButtonGroup() {
  const [exportType, setExportType] = useState("pdf")

  return (
    <HudButtonGroup>
      <HudInput />
      <HudSelect value={exportType} onValueChange={setExportType}>
        <HudSelectTrigger>
          <HudSelectValue asChild>
            <span>{exportType}</span>
          </HudSelectValue>
        </HudSelectTrigger>
        <HudSelectContent align="end">
          <HudSelectItem value="pdf">pdf</HudSelectItem>
          <HudSelectItem value="xlsx">xlsx</HudSelectItem>
          <HudSelectItem value="csv">csv</HudSelectItem>
          <HudSelectItem value="json">json</HudSelectItem>
        </HudSelectContent>
      </HudSelect>
    </HudButtonGroup>
  )
}