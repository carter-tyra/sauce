"use client"

import * as React from "react"
import { Check, Minus, X } from "lucide-react"

import { cn } from "@/lib/utils"

export interface ComparisonFeature {
  name: string
  category?: string
  description?: string
}

export interface ComparisonItem {
  name: string
  description?: string
  highlighted?: boolean
  features: Record<string, boolean | string | number>
}

export interface HudFeatureComparisonProps {
  items: ComparisonItem[]
  features: ComparisonFeature[]
  className?: string
}

export function HudFeatureComparison({
  items,
  features,
  className,
}: HudFeatureComparisonProps) {
  const categories = React.useMemo(() => {
    const cats = new Map<string, ComparisonFeature[]>()
    features.forEach((feature) => {
      const category = feature.category ?? "Features"
      if (!cats.has(category)) {
        cats.set(category, [])
      }
      cats.get(category)!.push(feature)
    })
    return cats
  }, [features])

  return (
    <div className={cn("w-full overflow-x-auto", className)}>
      <table className="w-full border-collapse">
        {/* Header */}
        <thead>
          <tr>
            <th className="border-foreground/20 bg-background sticky left-0 z-10 border-r border-b p-4 text-left">
              <span className="text-foreground/60 font-mono text-xs tracking-wider uppercase">
                Feature
              </span>
            </th>
            {items.map((item, index) => (
              <th
                key={index}
                className={cn(
                  "border-foreground/20 bg-background border-b p-4 text-center",
                  item.highlighted && "bg-foreground/5"
                )}
              >
                <div className="text-foreground font-mono text-sm tracking-wider uppercase">
                  {item.name}
                </div>
                {item.description && (
                  <div className="text-foreground/60 mt-1 text-xs">
                    {item.description}
                  </div>
                )}
              </th>
            ))}
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {Array.from(categories.entries()).map(
            ([category, categoryFeatures], catIndex) => (
              <React.Fragment key={catIndex}>
                {/* Category Header */}
                <tr>
                  <td
                    colSpan={items.length + 1}
                    className="border-foreground/20 bg-foreground/5 border-b px-4 py-2"
                  >
                    <span className="text-foreground font-mono text-xs tracking-wider uppercase">
                      {category}
                    </span>
                  </td>
                </tr>

                {/* Features in Category */}
                {categoryFeatures.map((feature, featureIndex) => (
                  <tr key={featureIndex} className="hover:bg-foreground/5">
                    <td className="border-foreground/10 bg-background sticky left-0 z-10 border-r border-b p-4">
                      <div className="text-foreground text-sm">
                        {feature.name}
                      </div>
                      {feature.description && (
                        <div className="text-foreground/60 mt-1 text-xs">
                          {feature.description}
                        </div>
                      )}
                    </td>
                    {items.map((item, itemIndex) => {
                      const value = item.features[feature.name]
                      return (
                        <td
                          key={itemIndex}
                          className={cn(
                            "border-foreground/10 border-b p-4 text-center",
                            item.highlighted && "bg-foreground/5"
                          )}
                        >
                          <FeatureValue value={value} />
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </React.Fragment>
            )
          )}
        </tbody>
      </table>
    </div>
  )
}

function FeatureValue({ value }: { value: boolean | string | number }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check className="text-foreground mx-auto h-4 w-4" />
    ) : (
      <X className="text-foreground/30 mx-auto h-4 w-4" />
    )
  }

  if (value === "-" || value === "—") {
    return <Minus className="text-foreground/30 mx-auto h-4 w-4" />
  }

  return <span className="text-foreground font-mono text-sm">{value}</span>
}
