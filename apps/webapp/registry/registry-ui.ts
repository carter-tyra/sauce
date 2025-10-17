import { type Registry } from "@/registry/schema"

export const ui: Registry["items"] = [
  {
    name: "hud-accordion",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-accordion"],
    files: [
      {
        path: "ui/hud-accordion.tsx",
        type: "registry:ui",
      },
    ],
    tailwind: {
      config: {
        theme: {
          extend: {
            keyframes: {
              "accordion-down": {
                from: { height: "0" },
                to: { height: "var(--radix-accordion-content-height)" },
              },
              "accordion-up": {
                from: { height: "var(--radix-accordion-content-height)" },
                to: { height: "0" },
              },
            },
            animation: {
              "accordion-down": "accordion-down 0.2s ease-out",
              "accordion-up": "accordion-up 0.2s ease-out",
            },
          },
        },
      },
    },
  },
  {
    name: "hud-alert",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-alert.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-alert-dialog",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-alert-dialog"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-alert-dialog.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-aspect-ratio",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-aspect-ratio"],
    files: [
      {
        path: "ui/hud-aspect-ratio.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-avatar",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-avatar"],
    files: [
      {
        path: "ui/hud-avatar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-badge",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-slot"],
    files: [
      {
        path: "ui/hud-badge.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-breadcrumb",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-slot"],
    files: [
      {
        path: "ui/hud-breadcrumb.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-button",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-slot"],
    files: [
      {
        path: "ui/hud-button.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-calendar",
    type: "registry:ui",
    dependencies: ["react-day-picker@latest", "date-fns"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-calendar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-card",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-card.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-carousel",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-carousel.tsx",
        type: "registry:ui",
      },
    ],
    registryDependencies: ["hud-button"],
    dependencies: ["embla-carousel-react"],
  },
  {
    name: "chart",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-chart.tsx",
        type: "registry:ui",
      },
    ],
    registryDependencies: ["hud-card"],
    dependencies: ["recharts@2.15.4", "lucide-react"],
  },
  {
    name: "hud-checkbox",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-checkbox"],
    files: [
      {
        path: "ui/hud-checkbox.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-collapsible",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-collapsible"],
    files: [
      {
        path: "ui/hud-collapsible.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-command",
    type: "registry:ui",
    dependencies: ["cmdk"],
    registryDependencies: ["hud-dialog"],
    files: [
      {
        path: "ui/hud-command.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-context-menu",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-context-menu"],
    files: [
      {
        path: "ui/hud-context-menu.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-dialog",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-dialog"],
    files: [
      {
        path: "ui/hud-dialog.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-drawer",
    type: "registry:ui",
    dependencies: ["vaul", "@radix-ui/react-dialog"],
    files: [
      {
        path: "ui/hud-drawer.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-dropdown-menu",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-dropdown-menu"],
    files: [
      {
        path: "ui/hud-dropdown-menu.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-form",
    type: "registry:ui",
    dependencies: [
      "@radix-ui/react-label",
      "@radix-ui/react-slot",
      "@hookform/resolvers",
      "zod",
      "react-hook-form",
    ],
    registryDependencies: ["hud-button", "hud-label"],
    files: [
      {
        path: "ui/hud-form.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-hover-card",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-hover-card"],
    files: [
      {
        path: "ui/hud-hover-card.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-input",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-input.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-input-otp",
    type: "registry:ui",
    dependencies: ["input-otp"],
    files: [
      {
        path: "ui/hud-input-otp.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-label",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-label"],
    files: [
      {
        path: "ui/hud-label.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-menubar",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-menubar"],
    files: [
      {
        path: "ui/hud-menubar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-navigation-menu",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-navigation-menu"],
    files: [
      {
        path: "ui/hud-navigation-menu.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-pagination",
    type: "registry:ui",
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-pagination.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-popover",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-popover"],
    files: [
      {
        path: "ui/hud-popover.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "progress",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-progress"],
    files: [
      {
        path: "ui/hud-progress.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "radio-group",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-radio-group"],
    files: [
      {
        path: "ui/hud-radio-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "resizable",
    type: "registry:ui",
    dependencies: ["react-resizable-panels"],
    files: [
      {
        path: "ui/hud-resizable.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "scroll-area",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-scroll-area"],
    files: [
      {
        path: "ui/hud-scroll-area.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "select",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-select"],
    files: [
      {
        path: "ui/hud-select.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "separator",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-separator"],
    files: [
      {
        path: "ui/hud-separator.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sheet",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-dialog"],
    files: [
      {
        path: "ui/hud-sheet.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sidebar",
    type: "registry:ui",
    dependencies: [
      "@radix-ui/react-slot",
      "class-variance-authority",
      "lucide-react",
    ],
    registryDependencies: [
      "hud-button",
      "hud-separator",
      "hud-sheet",
      "hud-tooltip",
      "hud-input",
      "use-mobile",
      "hud-skeleton",
    ],
    files: [
      {
        path: "ui/hud-sidebar.tsx",
        type: "registry:ui",
      },
    ],
    tailwind: {
      config: {
        theme: {
          extend: {
            colors: {
              sidebar: {
                DEFAULT: "hsl(var(--sidebar-background))",
                foreground: "hsl(var(--sidebar-foreground))",
                primary: "hsl(var(--sidebar-primary))",
                "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
                accent: "hsl(var(--sidebar-accent))",
                "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
                border: "hsl(var(--sidebar-border))",
                ring: "hsl(var(--sidebar-ring))",
              },
            },
          },
        },
      },
    },
    cssVars: {
      light: {
        "sidebar-background": "0 0% 98%",
        "sidebar-foreground": "240 5.3% 26.1%",
        "sidebar-primary": "240 5.9% 10%",
        "sidebar-primary-foreground": "0 0% 98%",
        "sidebar-accent": "240 4.8% 95.9%",
        "sidebar-accent-foreground": "240 5.9% 10%",
        "sidebar-border": "220 13% 91%",
        "sidebar-ring": "217.2 91.2% 59.8%",
      },
      dark: {
        "sidebar-background": "240 5.9% 10%",
        "sidebar-foreground": "240 4.8% 95.9%",
        "sidebar-primary": "224.3 76.3% 48%",
        "sidebar-primary-foreground": "0 0% 100%",
        "sidebar-accent": "240 3.7% 15.9%",
        "sidebar-accent-foreground": "240 4.8% 95.9%",
        "sidebar-border": "240 3.7% 15.9%",
        "sidebar-ring": "217.2 91.2% 59.8%",
      },
    },
  },
  {
    name: "skeleton",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-skeleton.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "slider",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-slider"],
    files: [
      {
        path: "ui/hud-slider.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "sonner",
    type: "registry:ui",
    dependencies: ["sonner", "next-themes"],
    files: [
      {
        path: "ui/hud-sonner.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "switch",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-switch"],
    files: [
      {
        path: "ui/hud-switch.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "table",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-table.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "tabs",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-tabs"],
    files: [
      {
        path: "ui/hud-tabs.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "textarea",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-textarea.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-toggle",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-toggle"],
    files: [
      {
        path: "ui/hud-toggle.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-toggle-group",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-toggle-group"],
    registryDependencies: ["hud-toggle-button"],
    files: [
      {
        path: "ui/hud-toggle-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-tooltip",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-tooltip"],
    files: [
      {
        path: "ui/hud-tooltip.tsx",
        type: "registry:ui",
      },
    ],
  },
]
