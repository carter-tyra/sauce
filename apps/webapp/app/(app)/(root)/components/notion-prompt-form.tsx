"use client"

import { useMemo, useState } from "react"
import {
  IconApps,
  IconArrowUp,
  IconAt,
  IconBook,
  IconCircleDashedPlus,
  IconPaperclip,
  IconPlus,
  IconWorld,
  IconX,
} from "@tabler/icons-react"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
} from "@/registry/sauce/ui/hud-command"
import {
  HudDropdownMenu,
  HudDropdownMenuCheckboxItem,
  HudDropdownMenuContent,
  HudDropdownMenuGroup,
  HudDropdownMenuItem,
  HudDropdownMenuLabel,
  HudDropdownMenuSeparator,
  HudDropdownMenuSub,
  HudDropdownMenuSubContent,
  HudDropdownMenuSubTrigger,
  HudDropdownMenuTrigger,
} from "@/registry/sauce/ui/hud-dropdown-menu"
import { Field, FieldLabel } from "@/registry/sauce/ui/hud-field"
import {
  HudInputGroup,
  HudInputGroupAddon,
  HudInputGroupButton,
  HudInputGroupTextarea,
} from "@/registry/sauce/ui/hud-input-group"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

const SAMPLE_DATA = {
  mentionable: [
    {
      type: "page",
      title: "Meeting Notes",
      image: "📝",
    },
    {
      type: "page",
      title: "Project Dashboard",
      image: "📊",
    },
    {
      type: "page",
      title: "Ideas & Brainstorming",
      image: "💡",
    },
    {
      type: "page",
      title: "Calendar & Events",
      image: "📅",
    },
    {
      type: "page",
      title: "Documentation",
      image: "📚",
    },
    {
      type: "page",
      title: "Goals & Objectives",
      image: "🎯",
    },
    {
      type: "page",
      title: "Budget Planning",
      image: "💰",
    },
    {
      type: "page",
      title: "Team Directory",
      image: "👥",
    },
    {
      type: "page",
      title: "Technical Specs",
      image: "🔧",
    },
    {
      type: "page",
      title: "Analytics Report",
      image: "📈",
    },
    {
      type: "user",
      title: "shadcn",
      image: "https://github.com/shadcn.png",
      workspace: "Workspace",
    },
    {
      type: "user",
      title: "maxleiter",
      image: "https://github.com/maxleiter.png",
      workspace: "Workspace",
    },
    {
      type: "user",
      title: "evilrabbit",
      image: "https://github.com/evilrabbit.png",
      workspace: "Workspace",
    },
  ],
  models: [
    {
      name: "Auto",
    },
    {
      name: "Agent Mode",
      badge: "Beta",
    },
    {
      name: "Plan Mode",
    },
  ],
}

function MentionableIcon({
  item,
}: {
  item: (typeof SAMPLE_DATA.mentionable)[0]
}) {
  return item.type === "page" ? (
    <span className="flex size-4 items-center justify-center">
      {item.image}
    </span>
  ) : (
    <HudAvatar className="size-4">
      <HudAvatarImage src={item.image} />
      <HudAvatarFallback>{item.title[0]}</HudAvatarFallback>
    </HudAvatar>
  )
}

export function NotionPromptForm() {
  const [mentions, setMentions] = useState<string[]>([])
  const [mentionPopoverOpen, setMentionPopoverOpen] = useState(false)
  const [modelPopoverOpen, setModelPopoverOpen] = useState(false)
  const [selectedModel, setSelectedModel] = useState<
    (typeof SAMPLE_DATA.models)[0]
  >(SAMPLE_DATA.models[0])
  const [scopeMenuOpen, setScopeMenuOpen] = useState(false)

  const grouped = useMemo(() => {
    return SAMPLE_DATA.mentionable.reduce(
      (acc, item) => {
        const isAvailable = !mentions.includes(item.title)

        if (isAvailable) {
          if (!acc[item.type]) {
            acc[item.type] = []
          }
          acc[item.type].push(item)
        }
        return acc
      },
      {} as Record<string, typeof SAMPLE_DATA.mentionable>
    )
  }, [mentions])

  const hasMentions = mentions.length > 0

  return (
    <form className="[--radius:1.2rem]">
      <Field>
        <FieldLabel htmlFor="notion-prompt" className="sr-only">
          Prompt
        </FieldLabel>
        <HudInputGroup className="border border-border">
          <HudInputGroupTextarea
            id="notion-prompt"
            placeholder="Ask, search, or make anything..."
            className="placeholder:text-xs text-xs font-mono tracking-[-0.03em] text-foreground-secondary"
          />
          <HudInputGroupAddon align="block-start">
            <HudPopover
              open={mentionPopoverOpen}
              onOpenChange={setMentionPopoverOpen}
            >
              <HudTooltip>
                <HudTooltipTrigger
                  asChild
                  onFocusCapture={(e) => e.stopPropagation()}
                >
                  <HudPopoverTrigger asChild>
                    <HudInputGroupButton
                      variant="default"
                      size={!hasMentions ? "sm" : "icon-sm"}
                      className="transition-transform text-foreground-secondary font-mono tracking-[-0.03em] text-[11px] bg-accent border border-border"
                    >
                      <IconAt className="text-foreground/90" /> {!hasMentions && "Add context"}
                    </HudInputGroupButton>
                  </HudPopoverTrigger>
                </HudTooltipTrigger>
                <HudTooltipContent className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">Mention a person, page, or date</HudTooltipContent>
              </HudTooltip>
              <HudPopoverContent className="p-0 radius-md" align="start">
                <HudCommand>
                  <HudCommandInput placeholder="Search pages..." className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border" />
                  <HudCommandList>
                    <HudCommandEmpty className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">No pages found</HudCommandEmpty>
                    {Object.entries(grouped).map(([type, items]) => (
                      <HudCommandGroup
                        key={type}
                        heading={type === "page" ? "Pages" : "Users"}
                        className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                      >
                        {items.map((item) => (
                          <HudCommandItem
                            key={item.title}
                            value={item.title}
                            onSelect={(currentValue) => {
                              setMentions((prev) => [...prev, currentValue])
                              setMentionPopoverOpen(false)
                            }}
                            className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                          >
                            <MentionableIcon item={item} />
                            {item.title}
                          </HudCommandItem>
                        ))}
                      </HudCommandGroup>
                    ))}
                  </HudCommandList>
                </HudCommand>
              </HudPopoverContent>
            </HudPopover>
            <div className="no-scrollbar -m-1.5 flex gap-1 overflow-y-auto p-1.5">
              {mentions.map((mention) => {
                const item = SAMPLE_DATA.mentionable.find(
                  (item) => item.title === mention
                )

                if (!item) {
                  return null
                }

                return (
                  <HudInputGroupButton
                    key={mention}
                    size="sm"
                    variant="cornered"
                    className="!pl-2 text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                    onClick={() => {
                      setMentions((prev) => prev.filter((m) => m !== mention))
                    }}
                  >
                    <MentionableIcon item={item} />
                    {item.title}
                    <IconX className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
                  </HudInputGroupButton>
                )
              })}
            </div>
          </HudInputGroupAddon>
          <HudInputGroupAddon align="block-end" className="gap-1">
            <HudTooltip>
              <HudTooltipTrigger asChild>
                <HudInputGroupButton
                  size="icon-sm"
                  aria-label="Attach file"
                >
                  <IconPaperclip className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
                </HudInputGroupButton>
              </HudTooltipTrigger>
              <HudTooltipContent className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Attach file</HudTooltipContent>
            </HudTooltip>
            <HudDropdownMenu
              open={modelPopoverOpen}
              onOpenChange={setModelPopoverOpen}
            >
              <HudTooltip>
                <HudTooltipTrigger asChild>
                  <HudDropdownMenuTrigger asChild>
                    <HudInputGroupButton size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
                      {selectedModel.name}
                    </HudInputGroupButton>
                  </HudDropdownMenuTrigger>
                </HudTooltipTrigger>
                <HudTooltipContent className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">Select AI model</HudTooltipContent>
              </HudTooltip>
              <HudDropdownMenuContent
                side="top"
                align="start"
                className="[--radius:1rem]"
              >
                <HudDropdownMenuGroup className="w-42">
                  <HudDropdownMenuLabel className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                    Select Agent Mode
                  </HudDropdownMenuLabel>
                  {SAMPLE_DATA.models.map((model) => (
                    <HudDropdownMenuCheckboxItem
                      key={model.name}
                      checked={model.name === selectedModel.name}
                      onCheckedChange={(checked) => {
                        if (checked) {
                          setSelectedModel(model)
                        }
                      }}
                      className="pl-2 *:[span:first-child]:right-2 *:[span:first-child]:left-auto text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                    >
                      {model.name}
                      {model.badge && (
                        <HudBadge
                          variant="secondary"
                          className="h-5 bg-blue-100 px-1 text-xs text-blue-800 dark:bg-blue-900 dark:text-blue-100 font-mono tracking-[-0.03em]"
                        >
                          {model.badge}
                        </HudBadge>
                      )}
                    </HudDropdownMenuCheckboxItem>
                  ))}
                </HudDropdownMenuGroup>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
            <HudDropdownMenu open={scopeMenuOpen} onOpenChange={setScopeMenuOpen}>
              <HudDropdownMenuTrigger asChild>
                <HudInputGroupButton size="sm" className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border">
                  <IconWorld className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" /> All Sources
                </HudInputGroupButton>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                side="top"
                align="end"
                className="[--radius:1rem]"
              >
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem
                    asChild
                    onSelect={(e) => e.preventDefault()}
                  >
                    <label htmlFor="web-search">
                      <IconWorld className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" /> Web Search{" "}
                      <HudSwitch
                        id="web-search"
                        className="ml-auto"
                        defaultChecked
                      />
                    </label>
                  </HudDropdownMenuItem>
                </HudDropdownMenuGroup>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem
                    asChild
                    onSelect={(e) => e.preventDefault()}
                  >
                    <label htmlFor="apps">
                      <IconApps className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" /> Apps and Integrations
                      <HudSwitch id="apps" className="ml-auto" defaultChecked />
                    </label>
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <IconCircleDashedPlus className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" /> All Sources I can access
                  </HudDropdownMenuItem>
                  <HudDropdownMenuSub>
                    <HudDropdownMenuSubTrigger>
                      <HudAvatar className="size-4 rounded-none">
                        <HudAvatarImage src="https://github.com/shadcn.png" />
                        <HudAvatarFallback className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">CN</HudAvatarFallback>
                      </HudAvatar>
                      shadcn
                    </HudDropdownMenuSubTrigger>
                    <HudDropdownMenuSubContent className="w-72 p-0 [--radius:1rem]">
                      <HudCommand>
                        <HudCommandInput
                          placeholder="Find or use knowledge in..."
                          autoFocus
                          className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border"
                        />
                        <HudCommandList>
                          <HudCommandEmpty className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">No knowledge found</HudCommandEmpty>
                          <HudCommandGroup>
                            {SAMPLE_DATA.mentionable
                              .filter((item) => item.type === "user")
                              .map((user) => (
                                <HudCommandItem
                                  key={user.title}
                                  value={user.title}
                                  onSelect={() => {
                                    // Handle user selection here
                                    console.log("Selected user:", user.title)
                                  }}
                                  className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs"
                                >
                                  <HudAvatar className="size-4 rounded-none">
                                    <HudAvatarImage src={user.image} />
                                    <HudAvatarFallback className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                                      {user.title[0]}
                                    </HudAvatarFallback>
                                  </HudAvatar>
                                  {user.title}{" "}
                                  <span className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                                    - {user.workspace}
                                  </span>
                                </HudCommandItem>
                              ))}
                          </HudCommandGroup>
                        </HudCommandList>
                      </HudCommand>
                    </HudDropdownMenuSubContent>
                  </HudDropdownMenuSub>
                  <HudDropdownMenuItem>
                    <IconBook className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" /> Help Center
                  </HudDropdownMenuItem>
                </HudDropdownMenuGroup>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem>
                    <IconPlus className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" /> Connect Apps
                  </HudDropdownMenuItem>
                  <HudDropdownMenuLabel className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs">
                    We&apos;ll only search in the sources selected here.
                  </HudDropdownMenuLabel>
                </HudDropdownMenuGroup>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
            <HudInputGroupButton
              aria-label="Send"
              className="ml-auto text-foreground-secondary font-mono tracking-[-0.03em] text-xs bg-black/95 border border-border"
              variant="default"
              size="icon-sm"
            >
              <IconArrowUp className="text-foreground-secondary font-mono tracking-[-0.03em] text-xs" />
            </HudInputGroupButton>
          </HudInputGroupAddon>
        </HudInputGroup>
      </Field>
    </form>
  )
}