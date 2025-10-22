"use client"

import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { Check, ChevronsUpDown, Plus } from "lucide-react"

import { cn } from "@/lib/utils"

export interface Team {
  id: string
  name: string
  logo: React.ReactNode | React.ComponentType<{ className?: string }>
  plan?: string
  subtitle?: string
}

const teamSelectorVariants = cva("relative inline-block w-full font-mono", {
  variants: {
    size: {
      sm: "text-xs",
      md: "text-sm",
      lg: "text-base",
    },
    variant: {
      default: "",
      outline: "",
      ghost: "",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "default",
  },
})

export interface HudTeamSelectorProps
  extends VariantProps<typeof teamSelectorVariants> {
  teams: Team[]
  activeTeam?: Team
  defaultTeam?: Team
  onTeamChange?: (team: Team) => void
  onAddTeam?: () => void
  showPlan?: boolean
  showAddTeam?: boolean
  corners?: boolean
  glow?: boolean
  className?: string
  triggerClassName?: string
  dropdownClassName?: string
}

const HudTeamSelector = React.forwardRef<HTMLDivElement, HudTeamSelectorProps>(
  (
    {
      teams,
      activeTeam: controlledActiveTeam,
      defaultTeam,
      onTeamChange,
      onAddTeam,
      size = "md",
      variant = "default",
      showPlan = true,
      showAddTeam = true,
      corners = true,
      glow = false,
      className,
      triggerClassName,
      dropdownClassName,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const [internalActiveTeam, setInternalActiveTeam] = React.useState<Team>(
      defaultTeam || teams[0]
    )
    const dropdownRef = React.useRef<HTMLDivElement>(null)

    const activeTeam = controlledActiveTeam ?? internalActiveTeam
    const isControlled = controlledActiveTeam !== undefined

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(event.target as Node)
        ) {
          setOpen(false)
        }
      }

      if (open) {
        document.addEventListener("mousedown", handleClickOutside)
        return () =>
          document.removeEventListener("mousedown", handleClickOutside)
      }
    }, [open])

    const handleTeamSelect = (team: Team) => {
      if (!isControlled) {
        setInternalActiveTeam(team)
      }
      onTeamChange?.(team)
      setOpen(false)
    }

    React.useEffect(() => {
      const handleKeyDown = (event: KeyboardEvent) => {
        if (
          (event.metaKey || event.ctrlKey) &&
          event.key >= "1" &&
          event.key <= "9"
        ) {
          const index = Number.parseInt(event.key) - 1
          if (index < teams.length) {
            event.preventDefault()
            handleTeamSelect(teams[index])
          }
        }
      }

      document.addEventListener("keydown", handleKeyDown)
      return () => document.removeEventListener("keydown", handleKeyDown)
    }, [teams])

    if (!activeTeam) {
      return null
    }

    const renderLogo = (logo: Team["logo"], className?: string) => {
      if (React.isValidElement(logo)) {
        return React.cloneElement(
          logo as React.ReactElement<{ className?: string }>,
          { className }
        )
      }
      const LogoComponent = logo as React.ComponentType<{ className?: string }>
      return <LogoComponent className={className} />
    }

    const sizeClasses = {
      sm: {
        trigger: "h-10 px-2 gap-2",
        logo: "size-6",
        logoIcon: "size-3",
        text: "text-xs",
        subtitle: "text-[10px]",
        dropdown: "min-w-[180px]",
        item: "px-3 py-1.5 gap-2",
        itemLogo: "size-5",
        itemLogoIcon: "size-3",
      },
      md: {
        trigger: "h-12 px-3 gap-3",
        logo: "size-8",
        logoIcon: "size-4",
        text: "text-sm",
        subtitle: "text-xs",
        dropdown: "min-w-[220px]",
        item: "px-4 py-2 gap-2",
        itemLogo: "size-6",
        itemLogoIcon: "size-3.5",
      },
      lg: {
        trigger: "h-14 px-4 gap-4",
        logo: "size-10",
        logoIcon: "size-5",
        text: "text-base",
        subtitle: "text-sm",
        dropdown: "min-w-[260px]",
        item: "px-5 py-3 gap-3",
        itemLogo: "size-7",
        itemLogoIcon: "size-4",
      },
    }

    const sizes = sizeClasses[size || "md"]

    return (
      <div
        ref={ref}
        className={cn(teamSelectorVariants({ size, variant }), className)}
      >
        <div ref={dropdownRef} className="relative">
          <button
            onClick={() => setOpen(!open)}
            className={cn(
              "border-hud-border bg-hud-bg flex w-full items-center border-2",
              "hover:border-hud-accent hover:bg-hud-accent/5",
              "transition-all duration-200",
              sizes.trigger,
              glow &&
                "shadow-[0_0_10px_rgba(255,255,255,0.1)] hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]",
              corners && "hud-corners",
              open && "border-hud-accent bg-hud-accent/5",
              triggerClassName
            )}
          >
            <div
              className={cn(
                "border-hud-border bg-hud-bg-secondary flex items-center justify-center rounded border",
                sizes.logo
              )}
            >
              {renderLogo(
                activeTeam.logo,
                cn(sizes.logoIcon, "text-hud-accent")
              )}
            </div>

            <div className="min-w-0 flex-1 text-left">
              <div
                className={cn(
                  "text-hud-text truncate font-medium tracking-wide uppercase",
                  sizes.text
                )}
              >
                {activeTeam.name}
              </div>
              {showPlan && activeTeam.plan && (
                <div
                  className={cn(
                    "text-hud-text-secondary truncate",
                    sizes.subtitle
                  )}
                >
                  {activeTeam.plan}
                </div>
              )}
            </div>

            <ChevronsUpDown
              className={cn(
                "text-hud-text-secondary flex-shrink-0",
                sizes.logoIcon
              )}
            />
          </button>

          {open && (
            <div
              className={cn(
                "absolute top-full right-0 left-0 z-50 mt-2",
                "border-hud-border bg-hud-bg border-2",
                "animate-in fade-in slide-in-from-top-2 duration-150",
                corners && "hud-corners",
                glow && "shadow-[0_0_20px_rgba(255,255,255,0.15)]",
                sizes.dropdown,
                dropdownClassName
              )}
            >
              <div
                className={cn(
                  "border-hud-border border-b-2 px-4 py-2",
                  sizes.subtitle
                )}
              >
                <span className="text-hud-text-secondary tracking-wider uppercase">
                  Teams
                </span>
              </div>

              <div className="max-h-[300px] overflow-y-auto">
                {teams.map((team, index) => (
                  <button
                    key={team.id}
                    onClick={() => handleTeamSelect(team)}
                    className={cn(
                      "border-hud-border flex w-full items-center border-b-2 last:border-b-0",
                      "text-hud-text hover:text-hud-accent hover:bg-hud-accent/5",
                      "transition-colors duration-150",
                      activeTeam.id === team.id &&
                        "bg-hud-accent/10 text-hud-accent",
                      sizes.item
                    )}
                  >
                    <div
                      className={cn(
                        "border-hud-border flex items-center justify-center rounded border",
                        sizes.itemLogo
                      )}
                    >
                      {renderLogo(team.logo, sizes.itemLogoIcon)}
                    </div>

                    <span className="flex-1 text-left tracking-wide uppercase">
                      {team.name}
                    </span>

                    {index < 9 && (
                      <span className="text-hud-text-muted text-xs">
                        ⌘{index + 1}
                      </span>
                    )}

                    {activeTeam.id === team.id && (
                      <Check
                        className={cn(
                          "text-hud-accent flex-shrink-0",
                          sizes.itemLogoIcon
                        )}
                      />
                    )}
                  </button>
                ))}
              </div>

              {showAddTeam && onAddTeam && (
                <>
                  <div className="border-hud-border border-t-2" />
                  <button
                    onClick={() => {
                      onAddTeam()
                      setOpen(false)
                    }}
                    className={cn(
                      "flex w-full items-center",
                      "text-hud-text-secondary hover:text-hud-accent hover:bg-hud-accent/5",
                      "transition-colors duration-150",
                      sizes.item
                    )}
                  >
                    <div
                      className={cn(
                        "border-hud-border flex items-center justify-center rounded border border-dashed",
                        sizes.itemLogo
                      )}
                    >
                      <Plus className={sizes.itemLogoIcon} />
                    </div>
                    <span className="tracking-wide uppercase">Add Team</span>
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    )
  }
)

HudTeamSelector.displayName = "HudTeamSelector"

export { HudTeamSelector, teamSelectorVariants }
