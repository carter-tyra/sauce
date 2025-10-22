"use client"

import {
  HudDataGrid,
  HudDataGridColumn,
} from "@/registry/sauce/ui/hud-data-grid"

interface User {
  id: number
  name: string
  email: string
  role: string
  status: string
}

const data: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "User",
    status: "Inactive",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    role: "Editor",
    status: "Active",
  },
]

const columns: HudDataGridColumn<User>[] = [
  { key: "id", header: "ID", sortable: true },
  { key: "name", header: "Name", sortable: true },
  { key: "email", header: "Email", sortable: true },
  { key: "role", header: "Role", filterable: true },
  { key: "status", header: "Status", filterable: true },
]

export default function DataGridDemo() {
  return (
    <HudDataGrid
      data={data}
      columns={columns}
      onRowClick={(row) => console.log("Clicked:", row)}
    />
  )
}
