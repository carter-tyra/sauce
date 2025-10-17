"use client"

import * as React from "react"
import { ArrowUpIcon, CheckIcon, PlusIcon } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardFooter,
  HudCardHeader,
} from "@/registry/sauce/ui/hud-card"
import {
  HudCommand,
  HudCommandEmpty,
  HudCommandGroup,
  HudCommandInput,
  HudCommandItem,
  HudCommandList,
} from "@/registry/sauce/ui/hud-command"
import {
  HudDialog,
  HudDialogContent,
  HudDialogDescription,
  HudDialogFooter,
  HudDialogHeader,
  HudDialogTitle,
} from "@/registry/sauce/ui/hud-dialog"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import {
  HudTooltip,
  HudTooltipContent,
  HudTooltipProvider,
  HudTooltipTrigger,
} from "@/registry/sauce/ui/hud-tooltip"

const users = [
  {
    name: "Olivia Martin",
    email: "m@example.com",
    avatar: "/avatars/01.png",
  },
  {
    name: "Isabella Nguyen",
    email: "isabella.nguyen@email.com",
    avatar: "/avatars/03.png",
  },
  {
    name: "Emma Wilson",
    email: "emma@example.com",
    avatar: "/avatars/05.png",
  },
  {
    name: "Jackson Lee",
    email: "lee@example.com",
    avatar: "/avatars/02.png",
  },
  {
    name: "William Kim",
    email: "will@email.com",
    avatar: "/avatars/04.png",
  },
] as const

type User = (typeof users)[number]

export function CardsChat() {
  const [open, setOpen] = React.useState(false)
  const [selectedUsers, setSelectedUsers] = React.useState<User[]>([])

  const [messages, setMessages] = React.useState([
    {
      role: "agent",
      content: "Hi, how can I help you today?",
    },
    {
      role: "user",
      content: "Hey, I'm having trouble with my account.",
    },
    {
      role: "agent",
      content: "What seems to be the problem?",
    },
    {
      role: "user",
      content: "I can't log in.",
    },
  ])
  const [input, setInput] = React.useState("")
  const inputLength = input.trim().length

  return (
    <>
      <HudCard>
        <HudCardHeader className="flex flex-row items-center">
          <div className="flex items-center gap-4">
            <HudAvatar className="border">
              <HudAvatarImage src="/avatars/01.png" alt="Image" />
              <HudAvatarFallback>S</HudAvatarFallback>
            </HudAvatar>
            <div className="flex flex-col gap-0.5">
              <p className="leading-none font-medium text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Sofia Davis</p>
              <p className="text-muted-foreground text-[11px] font-mono tracking-[-0.03em]">m@example.com</p>
            </div>
          </div>
          <HudTooltipProvider delayDuration={0}>
            <HudTooltip>
              <HudTooltipTrigger asChild>
                <HudButton
                  size="icon"
                  variant="secondary"
                  className="ml-auto size-8"
                  onClick={() => setOpen(true)}
                >
                  <PlusIcon />
                  <span className="sr-only">New message</span>
                </HudButton>
              </HudTooltipTrigger>
              <HudTooltipContent sideOffset={10}>New message</HudTooltipContent>
            </HudTooltip>
          </HudTooltipProvider>
        </HudCardHeader>
        <HudCardContent>
          <div className="flex flex-col gap-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={cn(
                  "flex w-max max-w-[75%] flex-col gap-2  px-3 py-2 text-xs",
                  message.role === "user"
                    ? "bg-primary/60 text-primary-foreground ml-auto font-mono tracking-[-0.03em]"
                    : "bg-muted text-foreground-secondary font-mono tracking-[-0.03em]"
                )}
              >
                {message.content}
              </div>
            ))}
          </div>
        </HudCardContent>
        <HudCardFooter>
          <form
            onSubmit={(event) => {
              event.preventDefault()
              if (inputLength === 0) return
              setMessages([
                ...messages,
                {
                  role: "user",
                  content: input,
                },
              ])
              setInput("")
            }}
            className="relative w-full"
          >
            <HudInput
              id="message"
              placeholder="Type your message..."
              className="flex-1 pr-10"
              autoComplete="off"
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <HudButton
              type="submit"
              size="icon"
              className="absolute top-1/2 right-2 size-6 -translate-y-1/2 rounded-full"
              disabled={inputLength === 0}
            >
              <ArrowUpIcon className="size-3.5" />
              <span className="sr-only">Send</span>
            </HudButton>
          </form>
        </HudCardFooter>
      </HudCard>
      <HudDialog open={open} onOpenChange={setOpen}>
        <HudDialogContent className="gap-0 p-0 outline-none">
          <HudDialogHeader className="px-4 pt-5 pb-4">
            <HudDialogTitle>New message</HudDialogTitle>
            <HudDialogDescription>
              Invite a user to this thread. This will create a new group
              message.
            </HudDialogDescription>
          </HudDialogHeader>
          <HudCommand className="overflow-hidden rounded-t-none border-t bg-transparent">
            <HudCommandInput placeholder="Search user..." />
            <HudCommandList>
              <HudCommandEmpty>No users found.</HudCommandEmpty>
              <HudCommandGroup>
                {users.map((user) => (
                  <HudCommandItem
                    key={user.email}
                    data-active={selectedUsers.includes(user)}
                    className="data-[active=true]:opacity-50"
                    onSelect={() => {
                      if (selectedUsers.includes(user)) {
                        return setSelectedUsers(
                          selectedUsers.filter(
                            (selectedUser) => selectedUser !== user
                          )
                        )
                      }

                      return setSelectedUsers(
                        [...users].filter((u) =>
                          [...selectedUsers, user].includes(u)
                        )
                      )
                    }}
                  >
                    <HudAvatar className="border">
                      <HudAvatarImage src={user.avatar} alt="Image" />
                      <HudAvatarFallback>{user.name[0]}</HudAvatarFallback>
                    </HudAvatar>
                    <div className="ml-2">
                      <p className="text-sm leading-none font-medium">
                        {user.name}
                      </p>
                      <p className="text-muted-foreground text-sm">
                        {user.email}
                      </p>
                    </div>
                    {selectedUsers.includes(user) ? (
                      <CheckIcon className="text-primary ml-auto flex size-4" />
                    ) : null}
                  </HudCommandItem>
                ))}
              </HudCommandGroup>
            </HudCommandList>
          </HudCommand>
          <HudDialogFooter className="flex items-center border-t p-4 sm:justify-between">
            {selectedUsers.length > 0 ? (
              <div className="flex -space-x-2 overflow-hidden">
                {selectedUsers.map((user) => (
                  <HudAvatar key={user.email} className="inline-block border">
                    <HudAvatarImage src={user.avatar} />
                    <HudAvatarFallback>{user.name[0]}</HudAvatarFallback>
                  </HudAvatar>
                ))}
              </div>
            ) : (
              <p className="text-muted-foreground text-sm">
                Select users to add to this thread.
              </p>
            )}
            <HudButton
              disabled={selectedUsers.length < 2}
              size="sm"
              onClick={() => {
                setOpen(false)
              }}
            >
              Continue
            </HudButton>
          </HudDialogFooter>
        </HudDialogContent>
      </HudDialog>
    </>
  )
}
