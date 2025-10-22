"use client"

import * as React from "react"
import { ChevronRight, File, Folder, Search } from "lucide-react"
import { AnimatePresence, motion } from "motion/react"

import { cn } from "@/lib/utils"

export interface TreeNode {
  id: string
  label: string
  icon?: React.ElementType
  type?: "folder" | "file"
  children?: TreeNode[]
  href?: string
  badge?: number
  metadata?: Record<string, any>
}

interface HudSidebarTreeProps {
  data: TreeNode[]
  width?: number
  maxDepth?: number
  indentSize?: number
  showLines?: boolean
  searchable?: boolean
  defaultExpanded?: string[]
  onNodeClick?: (node: TreeNode) => void
  onNodeExpand?: (node: TreeNode, expanded: boolean) => void
  corners?: boolean
  glow?: "none" | "subtle" | "medium" | "strong"
  className?: string
}

const glowClasses = {
  none: "",
  subtle: "shadow-[0_0_10px_rgba(255,255,255,0.1)]",
  medium: "shadow-[0_0_20px_rgba(255,255,255,0.2)]",
  strong: "shadow-[0_0_30px_rgba(255,255,255,0.3)]",
}

export function HudSidebarTree({
  data,
  width = 280,
  maxDepth = 10,
  indentSize = 16,
  showLines = true,
  searchable = true,
  defaultExpanded = [],
  onNodeClick,
  onNodeExpand,
  corners = true,
  glow = "subtle",
  className,
}: HudSidebarTreeProps) {
  const [expandedNodes, setExpandedNodes] = React.useState<Set<string>>(
    new Set(defaultExpanded)
  )
  const [searchQuery, setSearchQuery] = React.useState("")
  const [filteredData, setFilteredData] = React.useState(data)

  // Filter tree based on search
  React.useEffect(() => {
    if (!searchQuery) {
      setFilteredData(data)
      return
    }

    const filterTree = (nodes: TreeNode[]): TreeNode[] => {
      return nodes.reduce((acc, node) => {
        const matches = node.label
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
        const filteredChildren = node.children ? filterTree(node.children) : []

        if (matches || filteredChildren.length > 0) {
          acc.push({
            ...node,
            children:
              filteredChildren.length > 0 ? filteredChildren : node.children,
          })
          // Auto-expand matching nodes
          if (filteredChildren.length > 0) {
            setExpandedNodes((prev) => new Set([...prev, node.id]))
          }
        }

        return acc
      }, [] as TreeNode[])
    }

    setFilteredData(filterTree(data))
  }, [searchQuery, data])

  const toggleNode = (nodeId: string, node: TreeNode) => {
    const newExpanded = new Set(expandedNodes)
    const isExpanding = !newExpanded.has(nodeId)

    if (isExpanding) {
      newExpanded.add(nodeId)
    } else {
      newExpanded.delete(nodeId)
    }

    setExpandedNodes(newExpanded)
    onNodeExpand?.(node, isExpanding)
  }

  const handleNodeClick = (node: TreeNode) => {
    if (node.children && node.children.length > 0) {
      toggleNode(node.id, node)
    }
    onNodeClick?.(node)
  }

  return (
    <div
      className={cn(
        "bg-hud-background border-hud-border relative h-full border-r",
        glowClasses[glow],
        className
      )}
      style={{ width }}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="border-hud-accent absolute top-0 left-0 h-3 w-3 border-t border-l" />
          <div className="border-hud-accent absolute top-0 right-0 h-3 w-3 border-t border-r" />
          <div className="border-hud-accent absolute bottom-0 left-0 h-3 w-3 border-b border-l" />
          <div className="border-hud-accent absolute right-0 bottom-0 h-3 w-3 border-r border-b" />
        </>
      )}

      {/* Search Bar */}
      {searchable && (
        <div className="border-hud-border border-b p-3">
          <div className="relative">
            <Search className="text-hud-text-muted absolute top-1/2 left-2 h-4 w-4 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-hud-background-secondary border-hud-border text-hud-text placeholder:text-hud-text-muted focus:border-hud-accent w-full rounded border py-1.5 pr-3 pl-8 font-mono text-xs focus:outline-none"
            />
          </div>
        </div>
      )}

      {/* Tree Content */}
      <div className="h-[calc(100%-60px)] overflow-y-auto p-2">
        <TreeNodeList
          nodes={filteredData}
          expandedNodes={expandedNodes}
          onNodeClick={handleNodeClick}
          indentSize={indentSize}
          showLines={showLines}
          depth={0}
          maxDepth={maxDepth}
        />
      </div>
    </div>
  )
}

interface TreeNodeListProps {
  nodes: TreeNode[]
  expandedNodes: Set<string>
  onNodeClick: (node: TreeNode) => void
  indentSize: number
  showLines: boolean
  depth: number
  maxDepth: number
}

function TreeNodeList({
  nodes,
  expandedNodes,
  onNodeClick,
  indentSize,
  showLines,
  depth,
  maxDepth,
}: TreeNodeListProps) {
  if (depth >= maxDepth) return null

  return (
    <div>
      {nodes.map((node) => (
        <TreeNodeItem
          key={node.id}
          node={node}
          expanded={expandedNodes.has(node.id)}
          onNodeClick={onNodeClick}
          indentSize={indentSize}
          showLines={showLines}
          depth={depth}
          expandedNodes={expandedNodes}
          maxDepth={maxDepth}
        />
      ))}
    </div>
  )
}

interface TreeNodeItemProps {
  node: TreeNode
  expanded: boolean
  onNodeClick: (node: TreeNode) => void
  indentSize: number
  showLines: boolean
  depth: number
  expandedNodes: Set<string>
  maxDepth: number
}

function TreeNodeItem({
  node,
  expanded,
  onNodeClick,
  indentSize,
  showLines,
  depth,
  expandedNodes,
  maxDepth,
}: TreeNodeItemProps) {
  const hasChildren = node.children && node.children.length > 0
  const Icon =
    node.icon ||
    ((node.type === "folder" || hasChildren
      ? Folder
      : File) as React.ElementType)

  return (
    <div>
      <button
        onClick={() => onNodeClick(node)}
        className={cn(
          "text-hud-text hover:bg-hud-background-secondary group flex w-full items-center gap-2 rounded px-2 py-1.5 font-mono text-xs transition-colors",
          "focus:bg-hud-background-secondary focus:outline-none"
        )}
        style={{ paddingLeft: `${depth * indentSize + 8}px` }}
      >
        {/* Connection Lines */}
        {showLines && depth > 0 && (
          <div
            className="border-hud-border absolute top-0 bottom-0 left-0 border-l"
            style={{ left: `${(depth - 1) * indentSize + 8}px` }}
          />
        )}

        {/* Expand/Collapse Icon */}
        {hasChildren ? (
          <motion.div
            initial={false}
            animate={{ rotate: expanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight className="text-hud-text-muted h-3 w-3" />
          </motion.div>
        ) : (
          <div className="h-3 w-3" />
        )}

        {/* Node Icon */}
        {typeof Icon === "function" && (
          <Icon className="text-hud-text-muted group-hover:text-hud-accent h-4 w-4 transition-colors" />
        )}

        {/* Node Label */}
        <span className="flex-1 truncate text-left">{node.label}</span>

        {/* Badge */}
        {node.badge !== undefined && (
          <span className="bg-hud-accent text-hud-background rounded px-1.5 py-0.5 font-mono text-[10px] tracking-[-0.03em] uppercase">
            {node.badge}
          </span>
        )}
      </button>

      {/* Children */}
      <AnimatePresence>
        {hasChildren && expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            style={{ overflow: "hidden" }}
          >
            <TreeNodeList
              nodes={node.children!}
              expandedNodes={expandedNodes}
              onNodeClick={onNodeClick}
              indentSize={indentSize}
              showLines={showLines}
              depth={depth + 1}
              maxDepth={maxDepth}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
