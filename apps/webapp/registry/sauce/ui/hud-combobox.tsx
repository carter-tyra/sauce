"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudComboboxOption {
  value: string
  label: string
  disabled?: boolean
}

export interface HudComboboxProps {
  options: HudComboboxOption[]
  value?: string
  onValueChange?: (value: string) => void
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  disabled?: boolean
  className?: string
}

const HudCombobox = React.forwardRef<HTMLDivElement, HudComboboxProps>(
  (
    {
      options,
      value,
      onValueChange,
      placeholder = "Select option...",
      searchPlaceholder = "Search...",
      emptyText = "No results found.",
      disabled,
      className,
    },
    ref
  ) => {
    const [open, setOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")
    const containerRef = React.useRef<HTMLDivElement>(null)

    const filteredOptions = options.filter((option) =>
      option.label.toLowerCase().includes(search.toLowerCase())
    )

    const selectedOption = options.find((option) => option.value === value)

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (
          containerRef.current &&
          !containerRef.current.contains(event.target as Node)
        ) {
          setOpen(false)
        }
      }

      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
      <div ref={containerRef} className={cn("relative font-mono", className)}>
        <button
          ref={ref as unknown as React.RefObject<HTMLButtonElement>}
          type="button"
          onClick={() => !disabled && setOpen(!open)}
          disabled={disabled}
          className={cn(
            "flex w-full items-center justify-between gap-2 px-3 py-2",
            "border-2 border-white/20 bg-black/50 text-sm text-white",
            "hud-corners transition-all duration-200",
            "hover:border-white/30 focus:border-white/40 focus:outline-none",
            disabled && "cursor-not-allowed opacity-50",
            !disabled && "cursor-pointer"
          )}
        >
          <span className={cn(!selectedOption && "text-white/60")}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronsUpDown className="h-4 w-4 text-white/60" />
        </button>

        {open && (
          <div className="hud-corners absolute z-50 mt-2 w-full border-2 border-white/30 bg-black/95 backdrop-blur-sm">
            <div className="border-b border-white/20 p-2">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full border border-white/20 bg-black/50 px-3 py-2 text-sm text-white focus:border-white/40 focus:outline-none"
              />
            </div>

            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-6 text-center text-sm text-white/60">
                  {emptyText}
                </div>
              ) : (
                filteredOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => {
                      if (!option.disabled) {
                        onValueChange?.(option.value)
                        setOpen(false)
                        setSearch("")
                      }
                    }}
                    disabled={option.disabled}
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2 text-left text-sm",
                      "transition-colors hover:bg-white/10",
                      option.disabled && "cursor-not-allowed opacity-50",
                      value === option.value && "bg-white/5"
                    )}
                  >
                    <span>{option.label}</span>
                    {value === option.value && (
                      <Check className="h-4 w-4 text-white" />
                    )}
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    )
  }
)
HudCombobox.displayName = "HudCombobox"

export { HudCombobox }
