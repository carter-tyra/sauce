"use client"

import * as React from "react"
import { ChevronDown, ChevronRight, File, Folder } from "lucide-react"

import { cn } from "@/lib/utils"

export interface HudTreeNode {
  id: string
  label: string
  icon?: React.ReactNode
  children?: HudTreeNode[]
}

export interface HudTreeViewProps {
  data: HudTreeNode[]
  onNodeClick?: (node: HudTreeNode) => void
  defaultExpanded?: string[]
  className?: string
}

const TreeNode: React.FC<{
  node: HudTreeNode
  level: number
  onNodeClick?: (node: HudTreeNode) => void
  defaultExpanded?: string[]
}> = ({ node, level, onNodeClick, defaultExpanded }) => {
  const [isExpanded, setIsExpanded] = React.useState(
    defaultExpanded?.includes(node.id) ?? false
  )
  const hasChildren = node.children && node.children.length > 0

  return (
    <div>
      <button
        onClick={() => {
          if (hasChildren) setIsExpanded(!isExpanded)
          onNodeClick?.(node)
        }}
        className="flex w-full items-center gap-2 px-2 py-1.5 text-left text-sm text-white transition-colors hover:bg-white/5"
        style={{ paddingLeft: `${level * 1.5 + 0.5}rem` }}
      >
        {hasChildren ? (
          isExpanded ? (
            <ChevronDown className="h-4 w-4 flex-shrink-0 text-white/60" />
          ) : (
            <ChevronRight className="h-4 w-4 flex-shrink-0 text-white/60" />
          )
        ) : (
          <div className="w-4" />
        )}
        {node.icon ||
          (hasChildren ? (
            <Folder className="h-4 w-4 text-white/60" />
          ) : (
            <File className="h-4 w-4 text-white/60" />
          ))}
        <span>{node.label}</span>
      </button>
      {hasChildren && isExpanded && (
        <div>
          {node.children!.map((child) => (
            <TreeNode
              key={child.id}
              node={child}
              level={level + 1}
              onNodeClick={onNodeClick}
              defaultExpanded={defaultExpanded}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const HudTreeView = React.forwardRef<HTMLDivElement, HudTreeViewProps>(
  ({ data, onNodeClick, defaultExpanded, className }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "hud-corners overflow-auto border-2 border-white/20 bg-black/50 font-mono",
          className
        )}
      >
        {data.map((node) => (
          <TreeNode
            key={node.id}
            node={node}
            level={0}
            onNodeClick={onNodeClick}
            defaultExpanded={defaultExpanded}
          />
        ))}
      </div>
    )
  }
)
HudTreeView.displayName = "HudTreeView"

export { HudTreeView }
