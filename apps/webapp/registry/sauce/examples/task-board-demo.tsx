"use client"

import { useState } from "react"

import {
  HudTaskBoard,
  type HudTask,
  type HudTaskBoardColumn,
} from "@/registry/sauce/ui/hud-task-board"

export default function TaskBoardDemo() {
  const columns: HudTaskBoardColumn[] = [
    {
      id: "todo",
      title: "TO DO",
      description: "Tasks to be started",
      limit: 10,
    },
    {
      id: "in-progress",
      title: "IN PROGRESS",
      description: "Currently working on",
      limit: 5,
    },
    {
      id: "review",
      title: "REVIEW",
      description: "Awaiting review",
    },
    {
      id: "done",
      title: "COMPLETED",
      description: "Finished tasks",
    },
  ]

  const [tasks] = useState<HudTask[]>([
    {
      id: "1",
      columnId: "todo",
      title: "Implement Auth System",
      description: "Add user authentication with OAuth2",
      priority: "high",
      progress: 0,
      tags: [
        { label: "Security", variant: "destructive" },
        { label: "Backend", variant: "secondary" },
      ],
      dueDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
      assignees: [
        {
          id: "u1",
          name: "John Doe",
          initials: "JD",
          status: "online",
        },
      ],
    },
    {
      id: "2",
      columnId: "in-progress",
      title: "Design Dashboard UI",
      description: "Create mockups for admin dashboard",
      priority: "medium",
      progress: 65,
      tags: [
        { label: "Design", variant: "hud" },
        { label: "UI/UX", variant: "outline" },
      ],
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      assignees: [
        {
          id: "u2",
          name: "Jane Smith",
          initials: "JS",
          status: "busy",
        },
      ],
    },
    {
      id: "3",
      columnId: "in-progress",
      title: "API Integration",
      description: "Connect frontend to backend API",
      priority: "critical",
      progress: 30,
      tags: [
        { label: "API", variant: "secondary" },
        { label: "Frontend", variant: "default" },
      ],
      dueDate: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
      assignees: [
        {
          id: "u3",
          name: "Mike Johnson",
          initials: "MJ",
          status: "online",
        },
      ],
    },
    {
      id: "4",
      columnId: "review",
      title: "Update Documentation",
      description: "Add API endpoint documentation",
      priority: "low",
      progress: 100,
      tags: [{ label: "Docs", variant: "outline" }],
      dueDate: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    },
    {
      id: "5",
      columnId: "done",
      title: "Setup CI/CD Pipeline",
      description: "Configure automated deployment",
      priority: "high",
      progress: 100,
      tags: [
        { label: "DevOps", variant: "success" },
        { label: "Automation", variant: "secondary" },
      ],
      updatedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
    {
      id: "6",
      columnId: "done",
      title: "Database Migration",
      description: "Migrate from SQLite to PostgreSQL",
      priority: "medium",
      progress: 100,
      tags: [{ label: "Database", variant: "warning" }],
      updatedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    },
  ])

  return (
    <HudTaskBoard
      columns={columns}
      tasks={tasks}
      title="PROJECT BOARD"
      description="Track your development tasks"
      onTaskClick={(task) => {
        console.log("Task clicked:", task.title)
      }}
      onAddTask={(columnId) => {
        console.log("Add task to:", columnId)
      }}
      height={600}
      className="w-full"
    />
  )
}
