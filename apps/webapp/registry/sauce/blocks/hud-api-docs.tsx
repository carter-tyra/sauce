"use client"

import * as React from "react"
import { Book, Check, Code, Copy, Zap } from "lucide-react"

import { cn } from "@/lib/utils"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import {
  HudTabs,
  HudTabsContent,
  HudTabsList,
  HudTabsTrigger,
} from "@/registry/sauce/ui/hud-tabs"

export interface HudApiDocsProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string
}

export function HudApiDocs({
  className,
  title = "API DOCUMENTATION",
  ...props
}: HudApiDocsProps) {
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null)

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const endpoints = [
    {
      method: "GET",
      path: "/api/v1/users",
      description: "Retrieve a list of all users",
      auth: "Required",
    },
    {
      method: "POST",
      path: "/api/v1/users",
      description: "Create a new user account",
      auth: "Required",
    },
    {
      method: "GET",
      path: "/api/v1/users/:id",
      description: "Get details of a specific user",
      auth: "Required",
    },
    {
      method: "PUT",
      path: "/api/v1/users/:id",
      description: "Update user information",
      auth: "Required",
    },
    {
      method: "DELETE",
      path: "/api/v1/users/:id",
      description: "Delete a user account",
      auth: "Required",
    },
  ]

  const examples = {
    curl: `curl -X GET "https://api.example.com/v1/users" \\
  -H "Authorization: Bearer YOUR_API_KEY" \\
  -H "Content-Type: application/json"`,
    javascript: `fetch('https://api.example.com/v1/users', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer YOUR_API_KEY',
    'Content-Type': 'application/json'
  }
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));`,
    python: `import requests

url = "https://api.example.com/v1/users"
headers = {
    "Authorization": "Bearer YOUR_API_KEY",
    "Content-Type": "application/json"
}

response = requests.get(url, headers=headers)
data = response.json()
print(data)`,
  }

  const response = `{
  "success": true,
  "data": {
    "users": [
      {
        "id": "usr_abc123",
        "name": "John Doe",
        "email": "john@example.com",
        "role": "admin",
        "created_at": "2024-01-15T10:30:00Z"
      },
      {
        "id": "usr_def456",
        "name": "Jane Smith",
        "email": "jane@example.com",
        "role": "user",
        "created_at": "2024-01-16T14:20:00Z"
      }
    ],
    "pagination": {
      "total": 247,
      "page": 1,
      "per_page": 20,
      "pages": 13
    }
  }
}`

  const statusCodes = [
    { code: 200, meaning: "OK", description: "Request successful" },
    {
      code: 201,
      meaning: "Created",
      description: "Resource created successfully",
    },
    {
      code: 400,
      meaning: "Bad Request",
      description: "Invalid request parameters",
    },
    {
      code: 401,
      meaning: "Unauthorized",
      description: "Missing or invalid API key",
    },
    { code: 404, meaning: "Not Found", description: "Resource not found" },
    {
      code: 429,
      meaning: "Too Many Requests",
      description: "Rate limit exceeded",
    },
    {
      code: 500,
      meaning: "Internal Server Error",
      description: "Server error occurred",
    },
  ]

  return (
    <div
      className={cn("bg-background min-h-screen p-8 font-mono", className)}
      {...props}
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-foreground text-3xl font-bold tracking-wider uppercase">
          {title}
        </h1>
        <p className="text-foreground/60 text-xs tracking-wider uppercase">
          RESTful API Reference v1.0
        </p>
        <div className="mt-4 flex items-center gap-3">
          <HudBadge variant="success">v1.0 Stable</HudBadge>
          <HudBadge variant="outline">REST</HudBadge>
          <HudBadge variant="outline">JSON</HudBadge>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left Sidebar - Navigation */}
        <div className="space-y-6 lg:col-span-3">
          <HudContainer variant="panel" className="p-6">
            <h3 className="text-foreground mb-4 text-xs font-bold tracking-wider uppercase">
              Quick Start
            </h3>
            <div className="space-y-2">
              <button className="border-foreground/20 bg-foreground/5 hover:bg-foreground/10 w-full border py-2 text-left text-xs transition-colors">
                <div className="px-3">Introduction</div>
              </button>
              <button className="text-foreground/60 hover:text-foreground w-full py-2 text-left text-xs transition-colors">
                <div className="px-3">Authentication</div>
              </button>
              <button className="text-foreground/60 hover:text-foreground w-full py-2 text-left text-xs transition-colors">
                <div className="px-3">Rate Limits</div>
              </button>
              <button className="text-foreground/60 hover:text-foreground w-full py-2 text-left text-xs transition-colors">
                <div className="px-3">Webhooks</div>
              </button>
            </div>
          </HudContainer>

          <HudContainer variant="angular" className="p-6">
            <h3 className="text-foreground mb-4 text-xs font-bold tracking-wider uppercase">
              Endpoints
            </h3>
            <div className="space-y-1 text-xs">
              <button className="text-foreground/60 hover:text-foreground w-full py-1.5 text-left transition-colors">
                Users
              </button>
              <button className="text-foreground/60 hover:text-foreground w-full py-1.5 text-left transition-colors">
                Authentication
              </button>
              <button className="text-foreground/60 hover:text-foreground w-full py-1.5 text-left transition-colors">
                Organizations
              </button>
              <button className="text-foreground/60 hover:text-foreground w-full py-1.5 text-left transition-colors">
                Projects
              </button>
              <button className="text-foreground/60 hover:text-foreground w-full py-1.5 text-left transition-colors">
                Analytics
              </button>
            </div>
          </HudContainer>

          <HudContainer
            variant="window"
            className="border-l-4 border-l-blue-500 p-6"
          >
            <div className="mb-2 flex items-center gap-2">
              <Zap className="h-4 w-4 text-blue-500" />
              <h3 className="text-foreground text-xs font-bold tracking-wider uppercase">
                API Status
              </h3>
            </div>
            <div className="text-foreground/80 text-xs">
              All systems operational
            </div>
            <div className="mt-2 flex items-center gap-2">
              <div className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
              <span className="text-foreground/60 text-xs">99.99% uptime</span>
            </div>
          </HudContainer>
        </div>

        {/* Main Content */}
        <div className="space-y-6 lg:col-span-9">
          {/* Introduction */}
          <HudContainer variant="notched" className="p-6">
            <div className="mb-6 flex items-center gap-3">
              <Book className="text-foreground/60 h-6 w-6" />
              <div>
                <h2 className="text-foreground text-xl font-bold tracking-wider uppercase">
                  Introduction
                </h2>
                <p className="text-foreground/60 text-xs">
                  Getting started with the API
                </p>
              </div>
            </div>

            <div className="text-foreground/80 space-y-4 text-sm">
              <p>
                Welcome to the API documentation. This RESTful API uses standard
                HTTP methods and returns JSON-encoded responses. All API
                requests must be made over HTTPS.
              </p>

              <div className="border-foreground/20 border-l-2 pl-4">
                <p className="text-foreground text-xs font-bold uppercase">
                  Base URL
                </p>
                <code className="bg-foreground/10 text-foreground mt-1 block rounded px-3 py-2 font-mono text-xs">
                  https://api.example.com/v1
                </code>
              </div>
            </div>
          </HudContainer>

          {/* Endpoints List */}
          <HudContainer variant="panel" className="p-6">
            <h2 className="text-foreground mb-6 text-xl font-bold tracking-wider uppercase">
              User Endpoints
            </h2>

            <div className="space-y-4">
              {endpoints.map((endpoint, i) => (
                <div
                  key={i}
                  className="border-foreground/20 bg-foreground/5 hover:border-foreground/40 border p-4 transition-colors"
                >
                  <div className="mb-3 flex items-center gap-3">
                    <HudBadge
                      variant={
                        endpoint.method === "GET"
                          ? "outline"
                          : endpoint.method === "POST"
                            ? "success"
                            : endpoint.method === "PUT"
                              ? "warning"
                              : "destructive"
                      }
                    >
                      {endpoint.method}
                    </HudBadge>
                    <code className="text-foreground font-mono text-sm">
                      {endpoint.path}
                    </code>
                    {endpoint.auth === "Required" && (
                      <HudBadge
                        variant="secondary"
                        className="ml-auto text-[9px]"
                      >
                        AUTH REQUIRED
                      </HudBadge>
                    )}
                  </div>
                  <p className="text-foreground/80 text-xs">
                    {endpoint.description}
                  </p>
                </div>
              ))}
            </div>
          </HudContainer>

          {/* Code Examples */}
          <HudContainer variant="angular" className="p-6">
            <h2 className="text-foreground mb-6 text-xl font-bold tracking-wider uppercase">
              Request Examples
            </h2>

            <HudTabs defaultValue="curl" className="w-full">
              <HudTabsList className="mb-4 grid w-full grid-cols-3">
                <HudTabsTrigger value="curl">cURL</HudTabsTrigger>
                <HudTabsTrigger value="javascript">JavaScript</HudTabsTrigger>
                <HudTabsTrigger value="python">Python</HudTabsTrigger>
              </HudTabsList>

              {Object.entries(examples).map(([lang, code]) => (
                <HudTabsContent key={lang} value={lang}>
                  <div className="relative">
                    <button
                      onClick={() => copyToClipboard(code, lang)}
                      className="border-foreground/20 bg-background hover:bg-foreground/10 absolute top-3 right-3 rounded border p-2 transition-colors"
                    >
                      {copiedCode === lang ? (
                        <Check className="h-4 w-4 text-green-500" />
                      ) : (
                        <Copy className="text-foreground/60 h-4 w-4" />
                      )}
                    </button>
                    <pre className="border-foreground/20 bg-foreground/5 text-foreground overflow-x-auto rounded border p-4 font-mono text-xs">
                      <code>{code}</code>
                    </pre>
                  </div>
                </HudTabsContent>
              ))}
            </HudTabs>
          </HudContainer>

          {/* Response Example */}
          <HudContainer variant="window" className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-foreground text-sm font-bold tracking-wider uppercase">
                Response Example
              </h3>
              <HudBadge variant="success">200 OK</HudBadge>
            </div>
            <div className="relative">
              <button
                onClick={() => copyToClipboard(response, "response")}
                className="border-foreground/20 bg-background hover:bg-foreground/10 absolute top-3 right-3 rounded border p-2 transition-colors"
              >
                {copiedCode === "response" ? (
                  <Check className="h-4 w-4 text-green-500" />
                ) : (
                  <Copy className="text-foreground/60 h-4 w-4" />
                )}
              </button>
              <pre className="border-foreground/20 bg-foreground/5 text-foreground overflow-x-auto rounded border p-4 font-mono text-xs">
                <code>{response}</code>
              </pre>
            </div>
          </HudContainer>

          {/* Status Codes */}
          <HudContainer variant="panel" className="p-6">
            <h2 className="text-foreground mb-6 text-xl font-bold tracking-wider uppercase">
              HTTP Status Codes
            </h2>

            <div className="space-y-3">
              {statusCodes.map((status) => (
                <div
                  key={status.code}
                  className="border-foreground/10 grid grid-cols-12 gap-4 border-b pb-3 last:border-0"
                >
                  <div className="col-span-2">
                    <HudBadge
                      variant={
                        status.code < 300
                          ? "success"
                          : status.code < 400
                            ? "outline"
                            : status.code < 500
                              ? "warning"
                              : "destructive"
                      }
                    >
                      {status.code}
                    </HudBadge>
                  </div>
                  <div className="col-span-3">
                    <div className="text-foreground text-sm font-bold">
                      {status.meaning}
                    </div>
                  </div>
                  <div className="col-span-7">
                    <div className="text-foreground/80 text-xs">
                      {status.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </HudContainer>
        </div>
      </div>
    </div>
  )
}
