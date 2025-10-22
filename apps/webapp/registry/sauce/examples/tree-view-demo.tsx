"use client"

import { FileCode, FileJson, FileText, Folder } from "lucide-react"

import {
  HudTreeView,
  type HudTreeNode,
} from "@/registry/sauce/ui/hud-tree-view"

export default function TreeViewDemo() {
  const data: HudTreeNode[] = [
    {
      id: "1",
      label: "src",
      icon: <Folder className="h-4 w-4 text-cyan-400" />,
      children: [
        {
          id: "1-1",
          label: "components",
          icon: <Folder className="h-4 w-4 text-cyan-400" />,
          children: [
            {
              id: "1-1-1",
              label: "Button.tsx",
              icon: <FileCode className="h-4 w-4 text-blue-400" />,
            },
            {
              id: "1-1-2",
              label: "Input.tsx",
              icon: <FileCode className="h-4 w-4 text-blue-400" />,
            },
            {
              id: "1-1-3",
              label: "Card.tsx",
              icon: <FileCode className="h-4 w-4 text-blue-400" />,
            },
          ],
        },
        {
          id: "1-2",
          label: "utils",
          icon: <Folder className="h-4 w-4 text-cyan-400" />,
          children: [
            {
              id: "1-2-1",
              label: "helpers.ts",
              icon: <FileCode className="h-4 w-4 text-emerald-400" />,
            },
            {
              id: "1-2-2",
              label: "constants.ts",
              icon: <FileCode className="h-4 w-4 text-emerald-400" />,
            },
          ],
        },
        {
          id: "1-3",
          label: "index.ts",
          icon: <FileCode className="h-4 w-4 text-emerald-400" />,
        },
      ],
    },
    {
      id: "2",
      label: "public",
      icon: <Folder className="h-4 w-4 text-cyan-400" />,
      children: [
        {
          id: "2-1",
          label: "images",
          icon: <Folder className="h-4 w-4 text-cyan-400" />,
          children: [
            {
              id: "2-1-1",
              label: "logo.svg",
              icon: <FileText className="h-4 w-4 text-purple-400" />,
            },
          ],
        },
      ],
    },
    {
      id: "3",
      label: "package.json",
      icon: <FileJson className="h-4 w-4 text-yellow-400" />,
    },
    {
      id: "4",
      label: "README.md",
      icon: <FileText className="h-4 w-4 text-amber-400" />,
    },
  ]

  return (
    <HudTreeView
      data={data}
      defaultExpanded={["1", "1-1"]}
      onNodeClick={(node) => {
        console.log("Clicked:", node.label)
      }}
      className="h-[400px] w-full max-w-md"
    />
  )
}
