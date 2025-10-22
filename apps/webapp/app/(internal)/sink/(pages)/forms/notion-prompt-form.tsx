"use client"

import { useMemo, useState } from "react"
import {
  IconApps,
  IconArrowUp,
  IconAt,
  IconBook,
  IconBrandAbstract,
  IconBrandOpenai,
  IconBrandZeit,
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
      workspace: "Cursor",
    },
    {
      type: "user",
      title: "evilrabbit",
      image: "https://github.com/evilrabbit.png",
      workspace: "Vercel",
    },
  ],
  models: [
    {
      name: "Auto",
      icon: IconBrandZeit,
    },
    {
      name: "Claude Sonnet 4",
      icon: IconBrandAbstract,
      badge: "Beta",
    },
    {
      name: "GPT-5",
      icon: IconBrandOpenai,
      badge: "Beta",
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
        <HudInputGroup className="bg-background dark:bg-background shadow-none">
          <HudInputGroupTextarea
            id="notion-prompt"
            placeholder="Ask, search, or make anything..."
          />
          <HudInputGroupAddon align="block-start">
            <HudPopover
              open={mentionPopoverOpen}
              onOpenChange={setMentionPopoverOpen}
            >
              <HudTooltip>
                <HudTooltipTrigger asChild>
                  <HudPopoverTrigger asChild>
                    <HudInputGroupButton
                      variant="outline"
                      size={!hasMentions ? "sm" : "icon-sm"}
                      className="rounded-full transition-transform"
                    >
                      <IconAt /> {!hasMentions && "Add context"}
                    </HudInputGroupButton>
                  </HudPopoverTrigger>
                </HudTooltipTrigger>
                <HudTooltipContent>Mention a person, page, or date</HudTooltipContent>
              </HudTooltip>
              <HudPopoverContent className="p-0 [--radius:1.2rem]" align="start">
                <HudCommand>
                  <HudCommandInput placeholder="Search pages..." />
                  <HudCommandList>
                    <HudCommandEmpty>No pages found</HudCommandEmpty>
                    {Object.entries(grouped).map(([type, items]) => (
                      <HudCommandGroup
                        key={type}
                        heading={type === "page" ? "Pages" : "Users"}
                      >
                        {items.map((item) => (
                          <HudCommandItem
                            key={item.title}
                            value={item.title}
                            onSelect={(currentValue) => {
                              setMentions((prev) => [...prev, currentValue])
                              setMentionPopoverOpen(false)
                            }}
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
                    variant="secondary"
                    className="rounded-full !pl-2"
                    onClick={() => {
                      setMentions((prev) => prev.filter((m) => m !== mention))
                    }}
                  >
                    <MentionableIcon item={item} />
                    {item.title}
                    <IconX />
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
                  className="rounded-full"
                  aria-label="Attach file"
                >
                  <IconPaperclip />
                </HudInputGroupButton>
              </HudTooltipTrigger>
              <HudTooltipContent>Attach file</HudTooltipContent>
            </HudTooltip>
            <HudDropdownMenu
              open={modelPopoverOpen}
              onOpenChange={setModelPopoverOpen}
            >
              <HudTooltip>
                <HudTooltipTrigger asChild>
                  <HudDropdownMenuTrigger asChild>
                    <HudInputGroupButton size="sm" className="rounded-full">
                      {selectedModel.icon && selectedModel.name !== "Auto" && (
                        <selectedModel.icon />
                      )}
                      {selectedModel.name}
                    </HudInputGroupButton>
                  </HudDropdownMenuTrigger>
                </HudTooltipTrigger>
                <HudTooltipContent>Select AI model</HudTooltipContent>
              </HudTooltip>
              <HudDropdownMenuContent
                side="top"
                align="start"
                className="[--radius:1.2rem]"
              >
                <HudDropdownMenuGroup className="w-72">
                  <HudDropdownMenuLabel className="text-muted-foreground text-xs">
                    Get answers about your workspace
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
                      className="pl-2 *:[span:first-child]:right-2 *:[span:first-child]:left-auto"
                    >
                      {model.icon && <model.icon />}
                      {model.name}
                      {model.badge && (
                        <HudBadge
                          variant="secondary"
                          className="h-5 rounded-sm bg-blue-100 px-1 text-xs text-blue-800 dark:bg-blue-900 dark:text-blue-100"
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
                <HudInputGroupButton size="sm" className="rounded-full">
                  <IconWorld /> All Sources
                </HudInputGroupButton>
              </HudDropdownMenuTrigger>
              <HudDropdownMenuContent
                side="top"
                align="start"
                className="[--radius:1.2rem]"
              >
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem
                    asChild
                    onSelect={(e) => e.preventDefault()}
                  >
                    <label htmlFor="web-search">
                      <IconWorld /> Web Search{" "}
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
                      <IconApps /> Apps and Integrations
                      <HudSwitch id="apps" className="ml-auto" defaultChecked />
                    </label>
                  </HudDropdownMenuItem>
                  <HudDropdownMenuItem>
                    <IconCircleDashedPlus /> All Sources I can access
                  </HudDropdownMenuItem>
                  <HudDropdownMenuSub>
                    <HudDropdownMenuSubTrigger>
                      <HudAvatar className="size-4">
                        <HudAvatarImage src="https://github.com/shadcn.png" />
                        <HudAvatarFallback>CN</HudAvatarFallback>
                      </HudAvatar>
                      shadcn
                    </HudDropdownMenuSubTrigger>
                    <HudDropdownMenuSubContent className="w-72 p-0 [--radius:1.2rem]">
                      <HudCommand>
                        <HudCommandInput
                          placeholder="Find or use knowledge in..."
                          autoFocus
                        />
                        <HudCommandList>
                          <HudCommandEmpty>No knowledge found</HudCommandEmpty>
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
                                >
                                  <HudAvatar className="size-4">
                                    <HudAvatarImage src={user.image} />
                                    <HudAvatarFallback>
                                      {user.title[0]}
                                    </HudAvatarFallback>
                                  </HudAvatar>
                                  {user.title}{" "}
                                  <span className="text-muted-foreground">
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
                    <IconBook /> Help Center
                  </HudDropdownMenuItem>
                </HudDropdownMenuGroup>
                <HudDropdownMenuSeparator />
                <HudDropdownMenuGroup>
                  <HudDropdownMenuItem>
                    <IconPlus /> Connect Apps
                  </HudDropdownMenuItem>
                  <HudDropdownMenuLabel className="text-muted-foreground text-xs">
                    We&apos;ll only search in the sources selected here.
                  </HudDropdownMenuLabel>
                </HudDropdownMenuGroup>
              </HudDropdownMenuContent>
            </HudDropdownMenu>
            <HudInputGroupButton
              aria-label="Send"
              className="ml-auto rounded-full"
              variant="default"
              size="icon-sm"
            >
              <IconArrowUp />
            </HudInputGroupButton>
          </HudInputGroupAddon>
        </HudInputGroup>
      </Field>
    </form>
  )
}