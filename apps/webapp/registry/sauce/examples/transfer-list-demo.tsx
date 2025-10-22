"use client"

import { useState } from "react"

import {
  HudTransferList,
  type TransferListItem,
} from "@/registry/sauce/ui/hud-transfer-list"

export default function TransferListDemo() {
  const [leftItems, setLeftItems] = useState<TransferListItem[]>([
    {
      id: "1",
      label: "React",
      description: "A JavaScript library for building user interfaces",
    },
    {
      id: "2",
      label: "Vue",
      description: "Progressive JavaScript framework",
    },
    {
      id: "3",
      label: "Angular",
      description: "Platform for building web applications",
    },
    {
      id: "4",
      label: "Svelte",
      description: "Cybernetically enhanced web apps",
    },
    {
      id: "5",
      label: "Solid",
      description: "Simple and performant reactivity",
    },
  ])

  const [rightItems, setRightItems] = useState<TransferListItem[]>([
    {
      id: "6",
      label: "Next.js",
      description: "The React Framework for the Web",
    },
    {
      id: "7",
      label: "Nuxt",
      description: "The Intuitive Vue Framework",
    },
  ])

  const handleTransfer = (
    items: TransferListItem[],
    direction: "left" | "right"
  ) => {
    if (direction === "right") {
      setLeftItems((prev) => prev.filter((item) => !items.includes(item)))
      setRightItems((prev) => [...prev, ...items])
    } else {
      setRightItems((prev) => prev.filter((item) => !items.includes(item)))
      setLeftItems((prev) => [...prev, ...items])
    }
  }

  return (
    <HudTransferList
      leftItems={leftItems}
      rightItems={rightItems}
      onTransfer={handleTransfer}
      leftTitle="AVAILABLE"
      rightTitle="SELECTED"
      searchable={true}
      searchPlaceholder="Search..."
      height={400}
      className="w-full"
    />
  )
}
