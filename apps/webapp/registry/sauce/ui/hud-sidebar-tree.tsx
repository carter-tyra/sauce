"use client"

import * as React from "react"
import { ChevronRight, Folder, File, Search } from "lucide-react"
import { cn } from "@/lib/utils"
import { motion, AnimatePresence } from "motion/react"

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
  const [expandedNodes, setExpandedNodes] = React.useState<Set<string>>(new Set(defaultExpanded))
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
        const matches = node.label.toLowerCase().includes(searchQuery.toLowerCase())
        const filteredChildren = node.children ? filterTree(node.children) : []

        if (matches || filteredChildren.length > 0) {
          acc.push({
            ...node,
            children: filteredChildren.length > 0 ? filteredChildren : node.children,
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
      className={cn("relative h-full bg-hud-background border-r border-hud-border", glowClasses[glow], className)}
      style={{ width }}
    >
      {/* Corner Brackets */}
      {corners && (
        <>
          <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-hud-accent" />
          <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-hud-accent" />
          <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-hud-accent" />
          <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-hud-accent" />
        </>
      )}

      {/* Search Bar */}
      {searchable && (
        <div className="p-3 border-b border-hud-border">
          <div className="relative">
            <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-hud-text-muted" />
            <input
              type="text"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 bg-hud-background-secondary border border-hud-border rounded text-xs font-mono text-hud-text placeholder:text-hud-text-muted focus:outline-none focus:border-hud-accent"
            />
          </div>
        </div>
      )}

      {/* Tree Content */}
      <div className="overflow-y-auto h-[calc(100%-60px)] p-2">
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
  const Icon = node.icon || (node.type === "folder" || hasChildren ? Folder : File) as React.ElementType

  return (
    <div>
      <button
        onClick={() => onNodeClick(node)}
        className={cn(
          "w-full flex items-center gap-2 px-2 py-1.5 text-xs font-mono text-hud-text hover:bg-hud-background-secondary rounded transition-colors group",
          "focus:outline-none focus:bg-hud-background-secondary",
        )}
        style={{ paddingLeft: `${depth * indentSize + 8}px` }}
      >
        {/* Connection Lines */}
        {showLines && depth > 0 && (
          <div
            className="absolute left-0 top-0 bottom-0 border-l border-hud-border"
            style={{ left: `${(depth - 1) * indentSize + 8}px` }}
          />
        )}

        {/* Expand/Collapse Icon */}
        {hasChildren ? (
          <motion.div initial={false} animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronRight className="w-3 h-3 text-hud-text-muted" />
          </motion.div>
        ) : (
          <div className="w-3 h-3" />
        )}

        {/* Node Icon */}
        {typeof Icon === "function" && <Icon className="w-4 h-4 text-hud-text-muted group-hover:text-hud-accent transition-colors" />}

        {/* Node Label */}
        <span className="flex-1 text-left truncate">{node.label}</span>

        {/* Badge */}
        {node.badge !== undefined && (
          <span className="px-1.5 py-0.5 bg-hud-accent text-hud-background text-[10px] font-mono rounded uppercase tracking-[-0.03em]">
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
