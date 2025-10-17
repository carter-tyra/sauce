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
    ref,
  ) => {
    const [open, setOpen] = React.useState(false)
    const [search, setSearch] = React.useState("")
    const containerRef = React.useRef<HTMLDivElement>(null)

    const filteredOptions = options.filter((option) => option.label.toLowerCase().includes(search.toLowerCase()))

    const selectedOption = options.find((option) => option.value === value)

    React.useEffect(() => {
      const handleClickOutside = (event: MouseEvent) => {
        if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
          setOpen(false)
        }
      }

      document.addEventListener("mousedown", handleClickOutside)
      return () => document.removeEventListener("mousedown", handleClickOutside)
    }, [])

    return (
      <div ref={containerRef} className={cn("relative font-mono", className)}>
        <button
          ref={ref as React.RefObject<HTMLButtonElement>}
          type="button"
          onClick={() => !disabled && setOpen(!open)}
          disabled={disabled}
          className={cn(
            "w-full flex items-center justify-between gap-2 px-3 py-2",
            "bg-black/50 border-2 border-white/20 text-white text-sm",
            "hud-corners transition-all duration-200",
            "hover:border-white/30 focus:outline-none focus:border-white/40",
            disabled && "opacity-50 cursor-not-allowed",
            !disabled && "cursor-pointer",
          )}
        >
          <span className={cn(!selectedOption && "text-white/60")}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
          <ChevronsUpDown className="w-4 h-4 text-white/60" />
        </button>

        {open && (
          <div className="absolute z-50 w-full mt-2 bg-black/95 border-2 border-white/30 hud-corners backdrop-blur-sm">
            <div className="p-2 border-b border-white/20">
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={searchPlaceholder}
                className="w-full px-3 py-2 bg-black/50 border border-white/20 text-white text-sm focus:outline-none focus:border-white/40"
              />
            </div>

            <div className="max-h-60 overflow-y-auto">
              {filteredOptions.length === 0 ? (
                <div className="px-3 py-6 text-center text-sm text-white/60">{emptyText}</div>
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
                      "w-full flex items-center justify-between px-3 py-2 text-sm text-left",
                      "hover:bg-white/10 transition-colors",
                      option.disabled && "opacity-50 cursor-not-allowed",
                      value === option.value && "bg-white/5",
                    )}
                  >
                    <span>{option.label}</span>
                    {value === option.value && <Check className="w-4 h-4 text-white" />}
                  </button>
                ))
              )}
            </div>
          </div>
        )}
      </div>
    )
  },
)
HudCombobox.displayName = "HudCombobox"

export { HudCombobox }
