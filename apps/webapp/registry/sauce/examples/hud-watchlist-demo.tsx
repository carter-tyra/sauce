"use client"

import { useState } from "react"

import {
  HudWatchlist,
  type WatchlistItem,
} from "@/registry/sauce/ui/hud-watchlist"

export default function HudWatchlistDemo() {
  const [items, setItems] = useState<WatchlistItem[]>([
    {
      id: "1",
      symbol: "BTC",
      name: "Bitcoin",
      price: 45250.32,
      change: 1250.45,
      changePercent: 2.84,
      volume: 28500000,
      isFavorite: true,
    },
    {
      id: "2",
      symbol: "ETH",
      name: "Ethereum",
      price: 3125.67,
      change: -45.23,
      changePercent: -1.42,
      volume: 15200000,
      isFavorite: false,
    },
    {
      id: "3",
      symbol: "SOL",
      name: "Solana",
      price: 98.45,
      change: 5.67,
      changePercent: 6.11,
      volume: 2800000,
      isFavorite: true,
    },
  ])

  const handleToggleFavorite = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isFavorite: !item.isFavorite } : item
      )
    )
  }

  return (
    <HudWatchlist
      items={items}
      onItemClick={(item) => console.log("Clicked:", item.symbol)}
      onToggleFavorite={handleToggleFavorite}
      corners
      glow
      showVolume
    />
  )
}
