"use client"

import * as React from "react"
import {
  CheckIcon,
  ChevronDownIcon,
  ChevronsUpDown,
  PlusCircleIcon,
} from "lucide-react"

import { cn } from "@/lib/utils"
import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
  HudCommandSeparator,
} from "@/registry/sauce/ui/hud-command"
import {
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

const frameworks = [
  {
    value: "next.js",
    label: "Next.js",
  },
  {
    value: "sveltekit",
    label: "SvelteKit",
  },
  {
    value: "nuxt.js",
    label: "Nuxt.js",
  },
  {
    value: "remix",
    label: "Remix",
  },
  {
    value: "astro",
    label: "Astro",
  },
]

type Framework = (typeof frameworks)[number]

const users = [
  {
    id: "1",
    username: "shadcn",
  },
  {
    id: "2",
    username: "leerob",
  },
  {
    id: "3",
    username: "evilrabbit",
  },
] as const

type User = (typeof users)[number]

const timezones = [
  {
    label: "Americas",
    timezones: [
      { value: "America/New_York", label: "(GMT-5) New York" },
      { value: "America/Los_Angeles", label: "(GMT-8) Los Angeles" },
      { value: "America/Chicago", label: "(GMT-6) Chicago" },
      { value: "America/Toronto", label: "(GMT-5) Toronto" },
      { value: "America/Vancouver", label: "(GMT-8) Vancouver" },
      { value: "America/Sao_Paulo", label: "(GMT-3) São Paulo" },
    ],
  },
  {
    label: "Europe",
    timezones: [
      { value: "Europe/London", label: "(GMT+0) London" },
      { value: "Europe/Paris", label: "(GMT+1) Paris" },
      { value: "Europe/Berlin", label: "(GMT+1) Berlin" },
      { value: "Europe/Rome", label: "(GMT+1) Rome" },
      { value: "Europe/Madrid", label: "(GMT+1) Madrid" },
      { value: "Europe/Amsterdam", label: "(GMT+1) Amsterdam" },
    ],
  },
  {
    label: "Asia/Pacific",
    timezones: [
      { value: "Asia/Tokyo", label: "(GMT+9) Tokyo" },
      { value: "Asia/Shanghai", label: "(GMT+8) Shanghai" },
      { value: "Asia/Singapore", label: "(GMT+8) Singapore" },
      { value: "Asia/Dubai", label: "(GMT+4) Dubai" },
      { value: "Australia/Sydney", label: "(GMT+11) Sydney" },
      { value: "Asia/Seoul", label: "(GMT+9) Seoul" },
    ],
  },
] as const

type Timezone = (typeof timezones)[number]

export function ComboboxDemo() {
  return (
    <div className="flex w-full flex-wrap items-start gap-4">
      <FrameworkCombobox frameworks={[...frameworks]} />
      <UserCombobox users={[...users]} selectedUserId={users[0].id} />
      <TimezoneCombobox
        timezones={[...timezones]}
        selectedTimezone={timezones[0].timezones[0]}
      />
      <ComboboxWithCheckbox frameworks={[...frameworks]} />
    </div>
  )
}

function FrameworkCombobox({ frameworks }: { frameworks: Framework[] }) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState("")

  return (
    <HudPopover open={open} onOpenChange={setOpen}>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between md:max-w-[200px]"
        >
          {value
            ? frameworks.find((framework) => framework.value === value)?.label
            : "HudSelect framework..."}
          <ChevronsUpDown className="text-muted-foreground" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-(--radix-popover-trigger-width) p-0">
        <HudCommand>
          <HudCommandInput placeholder="Search framework..." />
          <HudCommandList>
            <HudCommandEmpty>No framework found.</HudCommandEmpty>
            <HudCommandGroup>
              {frameworks.map((framework) => (
                <HudCommandItem
                  key={framework.value}
                  value={framework.value}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  {framework.label}
                  <CheckIcon
                    className={cn(
                      "ml-auto",
                      value === framework.value ? "opacity-100" : "opacity-0"
                    )}
                  />
                </HudCommandItem>
              ))}
            </HudCommandGroup>
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}

function UserCombobox({
  users,
  selectedUserId,
}: {
  users: User[]
  selectedUserId: string
}) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(selectedUserId)

  const selectedUser = React.useMemo(
    () => users.find((user) => user.id === value),
    [value, users]
  )

  return (
    <HudPopover open={open} onOpenChange={setOpen}>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between px-2 md:max-w-[200px]"
        >
          {selectedUser ? (
            <div className="flex items-center gap-2">
              <HudAvatar className="size-5">
                <HudAvatarImage
                  src={`https://github.com/${selectedUser.username}.png`}
                />
                <HudAvatarFallback>{selectedUser.username[0]}</HudAvatarFallback>
              </HudAvatar>
              {selectedUser.username}
            </div>
          ) : (
            "HudSelect user..."
          )}
          <ChevronsUpDown className="text-muted-foreground" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-(--radix-popover-trigger-width) p-0">
        <HudCommand>
          <HudCommandInput placeholder="Search user..." />
          <HudCommandList>
            <HudCommandEmpty>No user found.</HudCommandEmpty>
            <HudCommandGroup>
              {users.map((user) => (
                <HudCommandItem
                  key={user.id}
                  value={user.id}
                  onSelect={(currentValue) => {
                    setValue(currentValue === value ? "" : currentValue)
                    setOpen(false)
                  }}
                >
                  <HudAvatar className="size-5">
                    <HudAvatarImage
                      src={`https://github.com/${user.username}.png`}
                    />
                    <HudAvatarFallback>{user.username[0]}</HudAvatarFallback>
                  </HudAvatar>
                  {user.username}
                  <CheckIcon
                    className={cn(
                      "ml-auto",
                      value === user.id ? "opacity-100" : "opacity-0"
                    )}
                  />
                </HudCommandItem>
              ))}
            </HudCommandGroup>
            <HudCommandSeparator />
            <HudCommandGroup>
              <HudCommandItem>
                <PlusCircleIcon />
                Create user
              </HudCommandItem>
            </HudCommandGroup>
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}

function TimezoneCombobox({
  timezones,
  selectedTimezone,
}: {
  timezones: Timezone[]
  selectedTimezone: Timezone["timezones"][number]
}) {
  const [open, setOpen] = React.useState(false)
  const [value, setValue] = React.useState(selectedTimezone.value)

  const selectedGroup = React.useMemo(
    () =>
      timezones.find((group) =>
        group.timezones.find((tz) => tz.value === value)
      ),
    [value, timezones]
  )

  const selectedTimezoneLabel = React.useMemo(
    () => selectedGroup?.timezones.find((tz) => tz.value === value)?.label,
    [value, selectedGroup]
  )

  return (
    <HudPopover open={open} onOpenChange={setOpen}>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          className="h-12 w-full justify-between px-2.5 md:max-w-[200px]"
        >
          {selectedTimezone ? (
            <div className="flex flex-col items-start gap-0.5">
              <span className="text-muted-foreground text-xs font-normal">
                {selectedGroup?.label}
              </span>
              <span>{selectedTimezoneLabel}</span>
            </div>
          ) : (
            "HudSelect timezone"
          )}
          <ChevronDownIcon className="text-muted-foreground" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="p-0" align="start">
        <HudCommand>
          <HudCommandInput placeholder="Search timezone..." />
          <HudCommandList className="scroll-pb-12">
            <HudCommandEmpty>No timezone found.</HudCommandEmpty>
            {timezones.map((region) => (
              <HudCommandGroup key={region.label} heading={region.label}>
                {region.timezones.map((timezone) => (
                  <HudCommandItem
                    key={timezone.value}
                    value={timezone.value}
                    onSelect={(currentValue) => {
                      setValue(
                        currentValue as Timezone["timezones"][number]["value"]
                      )
                      setOpen(false)
                    }}
                  >
                    {timezone.label}
                    <CheckIcon
                      className="ml-auto opacity-0 data-[selected=true]:opacity-100"
                      data-selected={value === timezone.value}
                    />
                  </HudCommandItem>
                ))}
              </HudCommandGroup>
            ))}
            <HudCommandSeparator className="sticky bottom-10" />
            <HudCommandGroup className="bg-popover sticky bottom-0">
              <HudCommandItem>
                <PlusCircleIcon />
                Create timezone
              </HudCommandItem>
            </HudCommandGroup>
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}

function ComboboxWithCheckbox({ frameworks }: { frameworks: Framework[] }) {
  const [open, setOpen] = React.useState(false)
  const [selectedFrameworks, setSelectedFrameworks] = React.useState<
    Framework[]
  >([])

  return (
    <HudPopover open={open} onOpenChange={setOpen}>
      <HudPopoverTrigger asChild>
        <HudButton
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-fit min-w-[280px] justify-between"
        >
          {selectedFrameworks.length > 0
            ? selectedFrameworks.map((framework) => framework.label).join(", ")
            : "HudSelect frameworks (multi-select)..."}
          <ChevronsUpDown className="text-muted-foreground" />
        </HudButton>
      </HudPopoverTrigger>
      <HudPopoverContent className="w-[300px] p-0" align="start">
        <HudCommand>
          <HudCommandInput placeholder="Search framework..." />
          <HudCommandList>
            <HudCommandEmpty>No framework found.</HudCommandEmpty>
            <HudCommandGroup>
              {frameworks.map((framework) => (
                <HudCommandItem
                  key={framework.value}
                  value={framework.value}
                  onSelect={(currentValue) => {
                    setSelectedFrameworks(
                      selectedFrameworks.some((f) => f.value === currentValue)
                        ? selectedFrameworks.filter(
                            (f) => f.value !== currentValue
                          )
                        : [...selectedFrameworks, framework]
                    )
                  }}
                >
                  <div
                    className="border-border data-[selected=true]:border-primary data-[selected=true]:bg-primary data-[selected=true]:text-primary-foreground pointer-events-none size-4 shrink-0  border transition-all select-none *:[svg]:opacity-0 data-[selected=true]:*:[svg]:opacity-100"
                    data-selected={selectedFrameworks.some(
                      (f) => f.value === framework.value
                    )}
                  >
                    <CheckIcon className="size-3.5 text-current" />
                  </div>
                  {framework.label}
                </HudCommandItem>
              ))}
            </HudCommandGroup>
          </HudCommandList>
        </HudCommand>
      </HudPopoverContent>
    </HudPopover>
  )
}
