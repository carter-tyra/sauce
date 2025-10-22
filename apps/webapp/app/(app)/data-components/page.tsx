"use client"

import { useState } from "react"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudCalendar } from "@/registry/sauce/ui/hud-calendar"
import { HudTimePicker } from "@/registry/sauce/ui/hud-time-picker"
import { HudTreeView, type HudTreeNode } from "@/registry/sauce/ui/hud-tree-view"
import { HudDataGrid, type HudDataGridColumn } from "@/registry/sauce/ui/hud-data-grid"
import { Database, Shield, Users } from "lucide-react"

const treeData: HudTreeNode[] = [
  {
    id: "1",
    label: "Mission Files",
    icon: <Database className="w-4 h-4" />,
    children: [
      {
        id: "1-1",
        label: "Active Operations",
        children: [
          { id: "1-1-1", label: "Operation Nightfall" },
          { id: "1-1-2", label: "Operation Ghost Fire" },
        ],
      },
      {
        id: "1-2",
        label: "Archived",
        children: [{ id: "1-2-1", label: "Operation Silent Blade" }],
      },
    ],
  },
  {
    id: "2",
    label: "Intelligence",
    icon: <Shield className="w-4 h-4" />,
    children: [
      { id: "2-1", label: "Field Reports" },
      { id: "2-2", label: "Surveillance Data" },
    ],
  },
  {
    id: "3",
    label: "Personnel",
    icon: <Users className="w-4 h-4" />,
    children: [
      { id: "3-1", label: "Active Agents" },
      { id: "3-2", label: "Support Staff" },
    ],
  },
]

interface AgentData {
  id: string
  codename: string
  status: string
  missions: number
  clearance: number
}

const agentData: AgentData[] = [
  { id: "001", codename: "Ghost Fire", status: "Active", missions: 45, clearance: 5 },
  { id: "002", codename: "Shadow Hunter", status: "Active", missions: 38, clearance: 4 },
  { id: "003", codename: "Night Stalker", status: "Standby", missions: 52, clearance: 5 },
  { id: "004", codename: "Crimson Whisper", status: "Active", missions: 29, clearance: 3 },
  { id: "005", codename: "Silent Blade", status: "Inactive", missions: 67, clearance: 5 },
]

const columns: HudDataGridColumn<AgentData>[] = [
  { key: "id", header: "ID", sortable: true, filterable: true },
  { key: "codename", header: "Codename", sortable: true, filterable: true },
  {
    key: "status",
    header: "Status",
    sortable: true,
    filterable: true,
    render: (value) => (
      <span
        className={value === "Active" ? "text-green-400" : value === "Standby" ? "text-yellow-400" : "text-white/40"}
      >
        {String(value)}
      </span>
    ),
  },
  { key: "missions", header: "Missions", sortable: true },
  { key: "clearance", header: "Clearance", sortable: true },
]

export default function DataComponentsPage() {
  const [selectedDate, setSelectedDate] = useState<Date>()
  const [time, setTime] = useState("14:30")

  return (
    <div className="min-h-screen p-8 pt-[100px]">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <HudContainer variant="panel" className="p-6">
          <h1 className="text-3xl font-bold text-white mb-2">Data Components</h1>
          <p className="text-white/60">Calendar, TimePicker, TreeView, and DataGrid components</p>
        </HudContainer>

        {/* Calendar & Time Picker */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudCalendar & HudTimePicker</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Calendar</h3>
              <HudCalendar selected={selectedDate ? { from: selectedDate, to: selectedDate } : undefined} onSelect={setSelectedDate} buttonVariant="default" />
              {selectedDate && (
                <div className="mt-3 text-sm text-white/60">Selected: {selectedDate.toLocaleDateString()}</div>
              )}
            </div>

            <div>
              <h3 className="text-sm font-bold text-white/80 mb-3">Time Picker (24h)</h3>
              <HudTimePicker value={time} onValueChange={setTime} format="24" />
              <div className="mt-4">
                <h3 className="text-sm font-bold text-white/80 mb-3">Time Picker (12h)</h3>
                <HudTimePicker value="09:30" onValueChange={(t) => console.log("[v0] Time:", t)} format="12" />
              </div>
            </div>
          </div>
        </HudContainer>

        {/* Tree View */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudTreeView</h2>

          <div>
            <h3 className="text-sm font-bold text-white/80 mb-3">File System</h3>
            <HudTreeView
              data={treeData}
              onNodeClick={(node) => console.log("[v0] Node clicked:", node.label)}
              defaultExpanded={["1", "1-1"]}
              className="max-h-96"
            />
          </div>
        </HudContainer>

        {/* Data Grid */}
        <HudContainer variant="default" className="p-6 space-y-6">
          <h2 className="text-xl font-bold text-white mb-4">HudDataGrid</h2>

          <div>
            <h3 className="text-sm font-bold text-white/80 mb-3">Agent Database</h3>
            <HudDataGrid
              data={agentData}
              columns={columns}
              onRowClick={(row) => console.log("[v0] Row clicked:", row)}
            />
          </div>
        </HudContainer>
      </div>
    </div>
  )
}
