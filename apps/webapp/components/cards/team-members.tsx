"use client"

import { ChevronDown } from "lucide-react"

import {
  HudAvatar,
  HudAvatarFallback,
  HudAvatarImage,
} from "@/registry/sauce/ui/hud-avatar"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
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
  HudPopover,
  HudPopoverContent,
  HudPopoverTrigger,
} from "@/registry/sauce/ui/hud-popover"

const teamMembers = [
  {
    name: "Sofia Davis",
    email: "m@example.com",
    avatar: "/avatars/01.png",
    role: "Owner",
  },
  {
    name: "Jackson Lee",
    email: "p@example.com",
    avatar: "/avatars/02.png",
    role: "Developer",
  },
  {
    name: "Isabella Nguyen",
    email: "i@example.com",
    avatar: "/avatars/03.png",
    role: "Billing",
  },
]

const roles = [
  {
    name: "Viewer",
    description: "Can view and comment.",
  },
  {
    name: "Developer",
    description: "Can view, comment and edit.",
  },
  {
    name: "Billing",
    description: "Can view, comment and manage billing.",
  },
  {
    name: "Owner",
    description: "Admin-level access to all resources.",
  },
]

export function CardsTeamMembers() {
  return (
    <HudCard>
      <HudCardHeader>
        <HudCardTitle className="text-[12px] font-brut-bold uppercase -tracking-wide pb-1">Team Members</HudCardTitle>
        <HudCardDescription className="text-[11px] font-mono tracking-[-0.03em] text-foreground-secondary">
          Invite your team members to collaborate.
        </HudCardDescription>
      </HudCardHeader>
      <HudCardContent className="grid gap-6">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            className="flex items-center justify-between gap-4"
          >
            <div className="flex items-center gap-4">
              <HudAvatar className="border rounded-none">
                <HudAvatarImage src={member.avatar} alt="Image" />
                <HudAvatarFallback className="text-[11px] font-mono uppercase tracking-[-0.03em]">{member.name.charAt(0)}</HudAvatarFallback>
              </HudAvatar>
              <div className="flex flex-col gap-0.5">
                <p className="text-sm leading-none font-medium text-[12px] font-brut-bold uppercase -tracking-wide">
                  {member.name}
                </p>
                <p className="text-muted-foreground text-xs text-[11px] font-mono tracking-[-0.03em]">{member.email}</p>
              </div>
            </div>
            <HudPopover>
              <HudPopoverTrigger asChild>
                <HudButton
                  variant="outline"
                  size="sm"
                  className="ml-auto shadow-none text-[11px] font-mono uppercase tracking-wider text-foreground-secondary"
                >
                  {member.role} <ChevronDown />
                </HudButton>
              </HudPopoverTrigger>
              <HudPopoverContent className="p-0" align="end">
                <HudCommand>
                  <HudCommandInput placeholder="Select role..." className="text-[12px] font-brut-bold uppercase -tracking-wide" />
                  <HudCommandList>
                    <HudCommandEmpty className="text-[11px] font-mono uppercase tracking-[-0.03em] text-foreground-secondary">No roles found.</HudCommandEmpty>
                    <HudCommandGroup>
                      {roles.map((role) => (
                        <HudCommandItem key={role.name}>
                          <div className="flex flex-col">
                            <p className="text-sm font-medium text-[12px] font-mono uppercase tracking-[-0.03em] pb-[2px]">{role.name}</p>
                            <p className="text-muted-foreground text-[11px] font-mono tracking-[-0.03em]">
                              {role.description}
                            </p>
                          </div>
                        </HudCommandItem>
                      ))}
                    </HudCommandGroup>
                  </HudCommandList>
                </HudCommand>
              </HudPopoverContent>
            </HudPopover>
          </div>
        ))}
      </HudCardContent>
    </HudCard>
  )
}
