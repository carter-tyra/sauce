import { Metadata } from "next"

import { cn } from "@/lib/utils"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import {
  HudCard,
  HudCardAction,
  HudCardContent,
  HudCardDescription,
  HudCardFooter,
  HudCardHeader,
  HudCardTitle,
} from "@/registry/sauce/ui/hud-card"
import { HudCheckbox } from "@/registry/sauce/ui/hud-checkbox"
import { HudInput } from "@/registry/sauce/ui/hud-input"
import { HudLabel } from "@/registry/sauce/ui/hud-label"
import {
  HudSelect,
  HudSelectContent,
  HudSelectGroup,
  HudSelectItem,
  HudSelectLabel,
  HudSelectTrigger,
  HudSelectValue,
} from "@/registry/sauce/ui/hud-select"
import { HudSwitch } from "@/registry/sauce/ui/hud-switch"
import {
  HudTable,
  HudTableBody,
  HudTableCell,
  HudTableHead,
  HudTableHeader,
  HudTableRow,
} from "@/registry/sauce/ui/hud-table"
import {
  HudTabs,
  HudTabsContent,
  HudTabsList,
  HudTabsTrigger,
} from "@/registry/sauce/ui/hud-tabs"

export const metadata: Metadata = {
  title: "Settings",
  description: "Manage your account settings",
}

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

const loginHistory = [
  {
    date: "2024-01-01",
    ip: "192.168.1.1",
    location: "New York, USA",
  },
  {
    date: "2023-12-29",
    ip: "172.16.0.100",
    location: "London, UK",
  },
  {
    date: "2023-12-28",
    ip: "10.0.0.50",
    location: "Toronto, Canada",
  },
  {
    date: "2023-12-25",
    ip: "192.168.2.15",
    location: "Sydney, Australia",
  },
] as const

const activeSessions = [
  {
    device: "MacBook Pro",
    browser: "Chrome",
    os: "macOS",
  },
  {
    device: "iPhone",
    browser: "Safari",
    os: "iOS",
  },
  {
    device: "iPad",
    browser: "Safari",
    os: "iOS",
  },
  {
    device: "Android Phone",
    browser: "Chrome",
    os: "Android",
  },
] as const

export default function SettingsPage() {
  return (
    <div className="@container/page flex flex-1 flex-col gap-8 p-6">
      <HudTabs defaultValue="account" className="gap-6">
        <div
          data-slot="dashboard-header"
          className="flex items-center justify-between"
        >
          <HudTabsList>
            <HudTabsTrigger value="account">Account</HudTabsTrigger>
            <HudTabsTrigger value="security">Security</HudTabsTrigger>
            <HudTabsTrigger value="notifications">Notifications</HudTabsTrigger>
            <HudTabsTrigger value="privacy">Privacy</HudTabsTrigger>
          </HudTabsList>
        </div>
        <HudTabsContent value="account" className="grid gap-6">
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Account Settings</HudCardTitle>
              <HudCardDescription>
                Make changes to your account here.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <form id="form-account" className="@container">
                <FieldGroup>
                  <Field>
                    <HudLabel htmlFor="name">Name</HudLabel>
                    <FieldControl>
                      <HudInput
                        id="name"
                        placeholder="First and last name"
                        required
                      />
                    </FieldControl>
                    <FieldDescription>
                      This is your public display name.
                    </FieldDescription>
                  </Field>
                  <Field>
                    <HudLabel htmlFor="email">Email</HudLabel>
                    <FieldControl>
                      <HudInput
                        id="email"
                        placeholder="you@example.com"
                        required
                      />
                    </FieldControl>
                  </Field>
                  <Field>
                    <HudLabel htmlFor="timezone">Timezone</HudLabel>
                    <FieldControl>
                      <HudSelect>
                        <HudSelectTrigger id="timezone">
                          <HudSelectValue placeholder="Select a timezone" />
                        </HudSelectTrigger>
                        <HudSelectContent>
                          {timezones.map((timezone) => (
                            <HudSelectGroup key={timezone.label}>
                              <HudSelectLabel>{timezone.label}</HudSelectLabel>
                              {timezone.timezones.map((time) => (
                                <HudSelectItem key={time.value} value={time.value}>
                                  {time.label}
                                </HudSelectItem>
                              ))}
                            </HudSelectGroup>
                          ))}
                        </HudSelectContent>
                      </HudSelect>
                    </FieldControl>
                  </Field>
                </FieldGroup>
              </form>
            </HudCardContent>
            <HudCardFooter className="border-t">
              <HudButton type="submit" form="form-account" variant="default" className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs hover:text-foreground-secondary">
                Save changes
              </HudButton>
            </HudCardFooter>
          </HudCard>
          <HudCard>
            <HudCardHeader>
              <HudCardTitle>Notifications</HudCardTitle>
              <HudCardDescription>
                Manage how you receive notifications.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <form id="form-notifications" className="@container">
                <FieldGroup>
                  <Field>
                    <HudLabel htmlFor="channels">Notification Channels</HudLabel>
                    <FieldControl className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <HudCheckbox id="notification-email" />
                        <HudLabel htmlFor="notification-email">Email</HudLabel>
                      </div>
                      <div className="flex items-center gap-2">
                        <HudCheckbox id="notification-sms" />
                        <HudLabel htmlFor="notification-sms">SMS</HudLabel>
                      </div>
                      <div className="flex items-center gap-2">
                        <HudCheckbox id="notification-push" />
                        <HudLabel htmlFor="notification-push">Push</HudLabel>
                      </div>
                    </FieldControl>
                    <FieldDescription>
                      Choose how you want to receive notifications.
                    </FieldDescription>
                  </Field>
                  <Field>
                    <HudLabel htmlFor="types">Notification Types</HudLabel>
                    <FieldControl className="flex flex-col gap-2">
                      <div className="flex items-center gap-2">
                        <HudCheckbox id="notification-account" />
                        <HudLabel htmlFor="notification-account">
                          Account Activity
                        </HudLabel>
                      </div>
                      <div className="flex items-center gap-2">
                        <HudCheckbox
                          id="notification-security"
                          defaultChecked
                          disabled
                        />
                        <HudLabel htmlFor="notification-security">
                          Security Alerts
                        </HudLabel>
                      </div>
                      <div className="flex items-center gap-2">
                        <HudCheckbox id="notification-marketing" />
                        <HudLabel htmlFor="notification-marketing">
                          Marketing & Promotions
                        </HudLabel>
                      </div>
                    </FieldControl>
                    <FieldDescription>
                      Choose how you want to receive notifications.
                    </FieldDescription>
                  </Field>
                </FieldGroup>
              </form>
            </HudCardContent>
            <HudCardFooter className="border-t">
              <HudButton
                type="submit"
                form="form-notifications"
                variant="default"
                className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs hover:text-foreground-secondary"
              >
                Save changes
              </HudButton>
            </HudCardFooter>
          </HudCard>
        </HudTabsContent>
        <HudTabsContent
          value="security"
          className="grid gap-6 @3xl/page:grid-cols-2"
        >
          <HudCard className="@3xl/page:col-span-2">
            <HudCardHeader>
              <HudCardTitle>Security Settings</HudCardTitle>
              <HudCardDescription>
                Make changes to your security settings here.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent className="@container">
              <form id="form-security">
                <FieldGroup>
                  <Field>
                    <HudLabel htmlFor="current-password">Current Password</HudLabel>
                    <FieldControl>
                      <HudInput
                        id="current-password"
                        placeholder="Current password"
                        required
                      />
                    </FieldControl>
                    <FieldDescription>
                      This is your current password.
                    </FieldDescription>
                  </Field>
                  <Field>
                    <HudLabel htmlFor="new-password">New Password</HudLabel>
                    <FieldControl>
                      <HudInput
                        id="new-password"
                        placeholder="New password"
                        required
                      />
                    </FieldControl>
                  </Field>
                  <Field>
                    <HudLabel htmlFor="confirm-password">Confirm Password</HudLabel>
                    <FieldControl>
                      <HudInput
                        id="confirm-password"
                        placeholder="Confirm password"
                      />
                    </FieldControl>
                  </Field>
                  <Field>
                    <FieldControl>
                      <HudSwitch
                        id="enable-two-factor-auth"
                        className="self-start"
                      />
                    </FieldControl>
                    <HudLabel htmlFor="enable-two-factor-auth">
                      Enable two-factor authentication
                    </HudLabel>
                    <FieldDescription>
                      This will add an extra layer of security to your account.
                      Make this an extra long description to test the layout.
                    </FieldDescription>
                  </Field>
                </FieldGroup>
              </form>
            </HudCardContent>
            <HudCardFooter className="border-t">
              <HudButton type="submit" form="form-security" variant="default" className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs hover:text-foreground-secondary">
                Save changes
              </HudButton>
            </HudCardFooter>
          </HudCard>
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Login History</HudCardTitle>
              <HudCardDescription>
                Recent login activities on your account.
              </HudCardDescription>
            </HudCardHeader>
            <HudCardContent>
              <HudTable>
                <HudTableHeader>
                  <HudTableRow>
                    <HudTableHead className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Date</HudTableHead>
                    <HudTableHead className="hidden @md/page:table-cell">
                      IP
                    </HudTableHead>
                    <HudTableHead className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Location</HudTableHead>
                  </HudTableRow>
                </HudTableHeader>
                <HudTableBody>
                  {loginHistory.map((login) => (
                    <HudTableRow key={login.date}>
                      <HudTableCell className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                        <div className="flex flex-col gap-1">
                          {new Date(login.date).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                          <span className="flex @md/page:hidden font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                            {login.ip}
                          </span>
                        </div>
                      </HudTableCell>
                      <HudTableCell className="hidden @md/page:table-cell">
                        <span className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{login.ip}</span>
                      </HudTableCell>
                      <HudTableCell className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{login.location}</HudTableCell>
                    </HudTableRow>
                  ))}
                </HudTableBody>
              </HudTable>
            </HudCardContent>
          </HudCard>
          <HudCard>
            <HudCardHeader>
              <HudCardTitle className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Active Sessions</HudCardTitle>
              <HudCardDescription className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                Current active sessions on your account.
              </HudCardDescription>
              <HudCardAction>
                <HudButton variant="outline" size="sm" className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs hover:text-foreground-secondary">
                  <span className="hidden @md/card-header:block font-mono text-foreground-secondary tracking-[-0.03em] text-xs">
                    Manage Sessions
                  </span>
                  <span className="block @md/card-header:hidden font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Manage</span>
                </HudButton>
              </HudCardAction>
            </HudCardHeader>
            <HudCardContent>
              <HudTable>
                <HudTableHeader>
                  <HudTableRow>
                    <HudTableHead className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Device</HudTableHead>
                    <HudTableHead className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">Browser</HudTableHead>
                    <HudTableHead className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">OS</HudTableHead>
                  </HudTableRow>
                </HudTableHeader>
                <HudTableBody>
                  {activeSessions.map((session) => (
                    <HudTableRow key={session.device}>
                      <HudTableCell className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{session.device}</HudTableCell>
                      <HudTableCell className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{session.browser}</HudTableCell>
                      <HudTableCell className="font-mono text-foreground-secondary tracking-[-0.03em] text-xs">{session.os}</HudTableCell>
                    </HudTableRow>
                  ))}
                </HudTableBody>
              </HudTable>
            </HudCardContent>
          </HudCard>
        </HudTabsContent>
      </HudTabs>
    </div>
  )
}

function FieldGroup({ children }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-group"
      className="@container/field-group flex max-w-4xl min-w-0 flex-col gap-8 @3xl:gap-6"
    >
      {children}
    </div>
  )
}

function Field({ children, className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field"
      className={cn(
        "grid auto-rows-min items-start gap-3 *:data-[slot=label]:col-start-1 *:data-[slot=label]:row-start-1 @3xl/field-group:grid-cols-2 @3xl/field-group:gap-6",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function FieldControl({
  children,
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="field-control"
      className={cn(
        "@3xl/field-group:col-start-2 @3xl/field-group:row-span-2 @3xl/field-group:row-start-1 @3xl/field-group:self-start",
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}

function FieldDescription({
  children,
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn(
        "text-muted-foreground text-sm @3xl/field-group:col-start-1 @3xl/field-group:row-start-1 @3xl/field-group:translate-y-6",
        className
      )}
      {...props}
    >
      {children}
    </p>
  )
}