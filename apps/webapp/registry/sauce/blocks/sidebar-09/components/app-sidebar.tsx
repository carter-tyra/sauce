"use client"

import * as React from "react"
import { ArchiveX, Command, File, Inbox, Send, Trash2 } from "lucide-react"

import { NavUser } from "@/registry/sauce/blocks/sidebar-09/components/nav-user"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSidebar,
  HudSidebarContent,
  HudSidebarFooter,
  HudSidebarGroup,
  HudSidebarGroupContent,
  HudSidebarHeader,
  HudSidebarInput,
  HudSidebarMenu,
  HudSidebarMenuButton,
  HudSidebarMenuItem,
  useHudSidebar,
} from "@/registry/sauce/ui/hud-sidebar-two"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"

// This is sample data
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Inbox",
      url: "#",
      icon: Inbox,
      isActive: true,
    },
    {
      title: "Drafts",
      url: "#",
      icon: File,
      isActive: false,
    },
    {
      title: "Sent",
      url: "#",
      icon: Send,
      isActive: false,
    },
    {
      title: "Junk",
      url: "#",
      icon: ArchiveX,
      isActive: false,
    },
    {
      title: "Trash",
      url: "#",
      icon: Trash2,
      isActive: false,
    },
  ],
  mails: [
    {
      name: "William Smith",
      email: "williamsmith@example.com",
      subject: "Meeting Tomorrow",
      date: "09:34 AM",
      teaser:
        "Hi team, just a reminder about our meeting tomorrow at 10 AM.\nPlease come prepared with your project updates.",
    },
    {
      name: "Alice Smith",
      email: "alicesmith@example.com",
      subject: "Re: Project Update",
      date: "Yesterday",
      teaser:
        "Thanks for the update. The progress looks great so far.\nLet's schedule a call to discuss the next steps.",
    },
    {
      name: "Bob Johnson",
      email: "bobjohnson@example.com",
      subject: "Weekend Plans",
      date: "2 days ago",
      teaser:
        "Hey everyone! I'm thinking of organizing a team outing this weekend.\nWould you be interested in a hiking trip or a beach day?",
    },
    {
      name: "Emily Davis",
      email: "emilydavis@example.com",
      subject: "Re: Question about Budget",
      date: "2 days ago",
      teaser:
        "I've reviewed the budget numbers you sent over.\nCan we set up a quick call to discuss some potential adjustments?",
    },
    {
      name: "Michael Wilson",
      email: "michaelwilson@example.com",
      subject: "Important Announcement",
      date: "1 week ago",
      teaser:
        "Please join us for an all-hands meeting this Friday at 3 PM.\nWe have some exciting news to share about the company's future.",
    },
    {
      name: "Sarah Brown",
      email: "sarahbrown@example.com",
      subject: "Re: Feedback on Proposal",
      date: "1 week ago",
      teaser:
        "Thank you for sending over the proposal. I've reviewed it and have some thoughts.\nCould we schedule a meeting to discuss my feedback in detail?",
    },
    {
      name: "David Lee",
      email: "davidlee@example.com",
      subject: "New Project Idea",
      date: "1 week ago",
      teaser:
        "I've been brainstorming and came up with an interesting project concept.\nDo you have time this week to discuss its potential impact and feasibility?",
    },
    {
      name: "Olivia Wilson",
      email: "oliviawilson@example.com",
      subject: "Vacation Plans",
      date: "1 week ago",
      teaser:
        "Just a heads up that I'll be taking a two-week vacation next month.\nI'll make sure all my projects are up to date before I leave.",
    },
    {
      name: "James Martin",
      email: "jamesmartin@example.com",
      subject: "Re: Conference Registration",
      date: "1 week ago",
      teaser:
        "I've completed the registration for the upcoming tech conference.\nLet me know if you need any additional information from my end.",
    },
    {
      name: "Sophia White",
      email: "sophiawhite@example.com",
      subject: "Team Dinner",
      date: "1 week ago",
      teaser:
        "To celebrate our recent project success, I'd like to organize a team dinner.\nAre you available next Friday evening? Please let me know your preferences.",
    },
  ],
}

export function AppSidebar({
  ...props
}: React.ComponentProps<typeof HudSidebar>) {
  // Note: I'm using state to show active item.
  // IRL you should use the url/router.
  const [activeItem, setActiveItem] = React.useState(data.navMain[0])
  const [mails, setMails] = React.useState(data.mails)
  const { setOpen } = useHudSidebar()

  return (
    <HudSidebar
      collapsible="icon"
      className="overflow-hidden *:data-[sidebar=sidebar]:flex-row"
      {...props}
    >
      {/* This is the first sidebar */}
      {/* We disable collapsible and adjust width to icon. */}
      {/* This will make the sidebar appear as icons. */}
      <HudSidebar
        collapsible="none"
        className="w-[calc(var(--sidebar-width-icon)+1px)]! border-r"
      >
        <HudSidebarHeader>
          <HudSidebarMenu>
            <HudSidebarMenuItem>
              <HudSidebarMenuButton size="lg" asChild className="md:h-8 md:p-0">
                <a href="#">
                  <div className="bg-sidebar-primary text-sidebar-primary-foreground flex aspect-square size-8 items-center justify-center">
                    <Command className="text-foreground-secondary size-4" />
                  </div>
                  <div className="grid flex-1 text-left leading-tight">
                    <span className="text-foreground-secondary truncate font-mono text-sm tracking-[-0.03em]">
                      Acme Inc
                    </span>
                    <span className="text-foreground-secondary truncate font-mono text-xs tracking-[-0.03em]">
                      Enterprise
                    </span>
                  </div>
                </a>
              </HudSidebarMenuButton>
            </HudSidebarMenuItem>
          </HudSidebarMenu>
        </HudSidebarHeader>
        <HudSidebarContent>
          <HudSidebarGroup>
            <HudSidebarGroupContent className="px-1.5 md:px-0">
              <HudSidebarMenu>
                {data.navMain.map((item) => (
                  <HudSidebarMenuItem key={item.title}>
                    <HudSidebarMenuButton
                      tooltip={{
                        children: item.title,
                        hidden: false,
                      }}
                      onClick={() => {
                        setActiveItem(item)
                        const mail = data.mails.sort(() => Math.random() - 0.5)
                        setMails(
                          mail.slice(
                            0,
                            Math.max(5, Math.floor(Math.random() * 10) + 1)
                          )
                        )
                        setOpen(true)
                      }}
                      isActive={activeItem?.title === item.title}
                      className="text-primary/90 px-2.5 font-mono text-sm tracking-[-0.03em] uppercase md:px-2"
                    >
                      <item.icon className="text-primary/90 size-4" />
                      <span className="text-primary/90 font-mono text-sm tracking-[-0.03em] uppercase">
                        {item.title}
                      </span>
                    </HudSidebarMenuButton>
                  </HudSidebarMenuItem>
                ))}
              </HudSidebarMenu>
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        </HudSidebarContent>
        <HudSidebarFooter>
          <NavUser user={data.user} />
        </HudSidebarFooter>
      </HudSidebar>

      {/* This is the second sidebar */}
      {/* We disable collapsible and let it fill remaining space */}
      <HudSidebar collapsible="none" className="hidden flex-1 md:flex">
        <HudSidebarHeader className="gap-3.5 border-b p-4">
          <div className="flex w-full items-center justify-between">
            <div className="text-foreground-secondary font-mono text-sm tracking-[-0.03em]">
              {activeItem?.title}
            </div>
            <HudLabel className="flex items-center gap-2 text-sm">
              <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                Unreads
              </span>
              <HudSwitch className="shadow-none" />
            </HudLabel>
          </div>
          <HudSidebarInput
            placeholder="Type to search..."
            className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]"
          />
        </HudSidebarHeader>
        <HudSidebarContent>
          <HudSidebarGroup className="px-0">
            <HudSidebarGroupContent>
              {mails.map((mail) => (
                <a
                  href="#"
                  key={mail.email}
                  className="hover:bg-sidebar-accent hover:text-sidebar-accent-foreground text-foreground-secondary flex flex-col items-start gap-2 border-b p-4 font-mono text-sm text-xs leading-tight tracking-[-0.03em] whitespace-nowrap last:border-b-0"
                >
                  <div className="flex w-full items-center gap-2">
                    <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                      {mail.name}
                    </span>{" "}
                    <span className="text-foreground-secondary ml-auto font-mono text-xs tracking-[-0.03em]">
                      {mail.date}
                    </span>
                  </div>
                  <span className="text-foreground-secondary font-mono text-xs tracking-[-0.03em]">
                    {mail.subject}
                  </span>
                  <span className="text-foreground-secondary line-clamp-2 w-[260px] font-mono text-xs tracking-[-0.03em] whitespace-break-spaces">
                    {mail.teaser}
                  </span>
                </a>
              ))}
            </HudSidebarGroupContent>
          </HudSidebarGroup>
        </HudSidebarContent>
      </HudSidebar>
    </HudSidebar>
  )
}
