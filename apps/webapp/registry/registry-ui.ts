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
    name: "hud-advanced-schematic-panel",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-advanced-schematic-panel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-actions",
    type: "registry:ui",
    dependencies: [],
    registryDependencies: ["hud-button", "hud-tooltip"],
    files: [
      {
        path: "ui/hud-ai-actions.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-artifact",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button", "hud-tooltip"],
    files: [
      {
        path: "ui/hud-ai-artifact.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-branch",
    type: "registry:ui",
    dependencies: ["ai", "lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-ai-branch.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-canvas",
    type: "registry:ui",
    dependencies: ["@xyflow/react"],
    registryDependencies: ["hud-ai-controls"],
    files: [
      {
        path: "ui/hud-ai-canvas.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-chain-of-thought",
    type: "registry:ui",
    dependencies: ["lucide-react", "@radix-ui/react-use-controllable-state"],
    registryDependencies: ["hud-badge", "hud-collapsible"],
    files: [
      {
        path: "ui/hud-ai-chain-of-thought.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-chat",
    type: "registry:ui",
    dependencies: ["lucide-react", "motion/react"],
    registryDependencies: ["hud-input", "hud-button", "hud-badge"],
    files: [
      {
        path: "ui/hud-ai-chat.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-code-block",
    type: "registry:ui",
    dependencies: ["lucide-react", "react-syntax-highlighter"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-ai-code-block.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-connection",
    type: "registry:ui",
    dependencies: ["@xyflow/react"],
    files: [
      {
        path: "ui/hud-ai-connection.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-context",
    type: "registry:ui",
    dependencies: ["ai", "lucide-react", "tokenlens"],
    registryDependencies: ["hud-button", "hud-hover-card", "hud-progress"],
    files: [
      {
        path: "ui/hud-ai-context.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-controls",
    type: "registry:ui",
    dependencies: ["@xyflow/react"],
    files: [
      {
        path: "ui/hud-ai-controls.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-conversation",
    type: "registry:ui",
    dependencies: ["lucide-react", "use-stick-to-bottom"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-ai-conversation.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-edge",
    type: "registry:ui",
    dependencies: ["@xyflow/react"],
    files: [
      {
        path: "ui/hud-ai-edge.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-image",
    type: "registry:ui",
    dependencies: ["ai"],
    registryDependencies: ["hud-image"],
    files: [
      {
        path: "ui/hud-ai-image.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-inline-citation",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-badge", "hud-carousel", "hud-hover-card"],
    files: [
      {
        path: "ui/hud-ai-inline-citation.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-loader",
    type: "registry:ui",
    dependencies: [],
    files: [
      {
        path: "ui/hud-ai-loader.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-message",
    type: "registry:ui",
    dependencies: ["lucide-react", "class-variance-authority", "ai"],
    registryDependencies: ["hud-avatar"],
    files: [
      {
        path: "ui/hud-ai-message.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-metrics",
    type: "registry:ui",
    dependencies: ["lucide-react", "motion/react"],
    registryDependencies: ["hud-card"],
    files: [
      {
        path: "ui/hud-ai-metrics.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-model-selector",
    type: "registry:ui",
    registryDependencies: ["hud-select"],
    files: [
      {
        path: "ui/hud-ai-model-selector.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-node",
    type: "registry:ui",
    dependencies: ["@xyflow/react"],
    registryDependencies: ["hud-card"],
    files: [
      {
        path: "ui/hud-ai-node.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-open-in-chat",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button", "hud-dropdown-menu"],
    files: [
      {
        path: "ui/hud-ai-open-in-chat.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-prompt-input",
    type: "registry:ui",
    dependencies: ["nanoid", "ai", "lucide-react"],
    registryDependencies: [
      "hud-button",
      "hud-dropdown-menu",
      "hud-input-group",
      "hud-select",
      "hud-tooltip",
    ],
    files: [
      {
        path: "ui/hud-ai-prompt-input.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-reasoning",
    type: "registry:ui",
    dependencies: [
      "@radix-ui/react-use-controllable-state",
      "ai",
      "lucide-react",
    ],
    registryDependencies: ["hud-collapsible", "hud-response"],
    files: [
      {
        path: "ui/hud-ai-reasoning.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-response",
    type: "registry:ui",
    dependencies: ["streamdown"],
    files: [
      {
        path: "ui/hud-ai-response.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-sources",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-collapsible"],
    files: [
      {
        path: "ui/hud-ai-sources.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-status",
    type: "registry:ui",
    dependencies: ["lucide-react", "motion/react"],
    files: [
      {
        path: "ui/hud-ai-status.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-streaming-text",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-ai-streaming-text.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-suggestion",
    type: "registry:ui",
    registryDependencies: ["hud-button", "hud-scroll-area"],
    files: [
      {
        path: "ui/hud-ai-suggestion.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-task",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-collapsible"],
    files: [
      {
        path: "ui/hud-ai-task.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-thinking",
    type: "registry:ui",
    dependencies: ["lucide-react", "motion/react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-ai-thinking.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-token-usage",
    type: "registry:ui",
    dependencies: ["motion/react"],
    registryDependencies: ["hud-progress"],
    files: [
      {
        path: "ui/hud-ai-token-usage.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-tool",
    type: "registry:ui",
    dependencies: ["lucide-react", "ai"],
    registryDependencies: ["hud-collapsible", "hud-ai-code-block", "hud-badge"],
    files: [
      {
        path: "ui/hud-ai-tool.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-toolbar",
    type: "registry:ui",
    dependencies: ["@xyflow/react"],
    files: [
      {
        path: "ui/hud-ai-toolbar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ai-web-preview",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-button",
      "hud-collapsible",
      "hud-input",
      "hud-tooltip",
    ],
    files: [
      {
        path: "ui/hud-ai-web-preview.tsx",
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
    name: "hud-alert",
    type: "registry:ui",
    dependencies: ["class-variance-authority"],
    files: [
      {
        path: "ui/hud-alert.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-announcement-banner",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-announcement-banner.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-area-chart",
    type: "registry:ui",
    dependencies: ["recharts"],
    registryDependencies: ["chart-utils"],
    files: [
      {
        path: "ui/hud-area-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ascii-background",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-ascii-background.tsx",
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
    dependencies: ["@radix-ui/react-slot", "class-variance-authority"],
    files: [
      {
        path: "ui/hud-badge.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-bar-chart",
    type: "registry:ui",
    dependencies: ["recharts"],
    registryDependencies: ["chart-utils"],
    files: [
      {
        path: "ui/hud-bar-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-biometric-scan",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-biometric-scan.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-breadcrumb",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-slot", "lucide-react"],
    files: [
      {
        path: "ui/hud-breadcrumb.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-button-group",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-slot", "class-variance-authority"],
    registryDependencies: ["hud-separator"],
    files: [
      {
        path: "ui/hud-button-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-button",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-slot", "class-variance-authority"],
    files: [
      {
        path: "ui/hud-button.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-cal",
    type: "registry:ui",
    dependencies: ["lucide-react", "react-day-picker@latest"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-cal.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-calendar",
    type: "registry:ui",
    dependencies: ["react-day-picker@latest"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-calendar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-callout",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-callout.tsx",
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
    dependencies: ["embla-carousel-react", "lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-carousel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-chart",
    type: "registry:ui",
    dependencies: ["recharts@2.15.4", "lucide-react"],
    files: [
      {
        path: "ui/hud-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-chat-input",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-chat-input.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-chat-interface",
    type: "registry:ui",
    registryDependencies: ["hud-chat-input", "hud-chat-message"],
    files: [
      {
        path: "ui/hud-chat-interface.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-chat-message",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-chat-message.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-checkbox",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-checkbox", "lucide-react"],
    files: [
      {
        path: "ui/hud-checkbox.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-circuit-trace",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-circuit-trace.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-circular-progress",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-circular-progress.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-clock",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-clock.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-code-block",
    type: "registry:ui",
    dependencies: ["lucide-react", "react-syntax-highlighter"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-code-block.tsx",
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
    name: "hud-color-picker",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-color-picker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-color-swatch-picker",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-color-swatch-picker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-combobox",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-combobox.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-command-panel",
    type: "registry:ui",
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-command-panel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-command-terminal",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-command-terminal.tsx",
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
    name: "hud-compare-panel",
    type: "registry:ui",
    registryDependencies: ["hud-badge"],
    files: [
      {
        path: "ui/hud-compare-panel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-composite-chart",
    type: "registry:ui",
    dependencies: ["recharts"],
    registryDependencies: ["chart-utils"],
    files: [
      {
        path: "ui/hud-composite-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-container",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-container.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-context-menu",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-context-menu", "lucide-react"],
    files: [
      {
        path: "ui/hud-context-menu.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-crosshair-cursor",
    type: "registry:ui",
    dependencies: ["gsap"],
    files: [
      {
        path: "ui/hud-crosshair-cursor.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-crypto-card",
    type: "registry:ui",
    dependencies: ["lucide-react", "motion/react"],
    registryDependencies: ["hud-sparkline"],
    files: [
      {
        path: "ui/hud-crypto-card.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-cursor",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-cursor.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-data-grid",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-data-grid.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-dashboard-data-panel",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-dashboard-data-panel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-data-panel",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-data-panel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-data-stream",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-data-stream.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-diagonal-background",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-diagonal-background.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-dialog",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-dialog", "lucide-react"],
    files: [
      {
        path: "ui/hud-dialog.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-dock",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-dock.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-donut-chart",
    type: "registry:ui",
    dependencies: ["recharts"],
    files: [
      {
        path: "ui/hud-donut-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-dotted-background",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-dotted-background.tsx",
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
    dependencies: ["@radix-ui/react-dropdown-menu", "lucide-react"],
    files: [
      {
        path: "ui/hud-dropdown-menu.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-dropdown",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-dropdown.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-empty",
    type: "registry:ui",
    dependencies: ["class-variance-authority"],
    files: [
      {
        path: "ui/hud-empty.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-feature-comparison",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-feature-comparison.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-field",
    type: "registry:ui",
    dependencies: ["class-variance-authority"],
    registryDependencies: ["hud-label", "hud-separator"],
    files: [
      {
        path: "ui/hud-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-file-upload",
    type: "registry:ui",
    dependencies: ["lucide-react", "class-variance-authority"],
    files: [
      {
        path: "ui/hud-file-upload.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-filter-panel",
    type: "registry:ui",
    registryDependencies: [
      "hud-badge",
      "hud-checkbox",
      "hud-select",
      "hud-slider",
      "hud-switch",
      "hud-button",
    ],
    files: [
      {
        path: "ui/hud-filter-panel.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-floating-action-button",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-floating-action-button.tsx",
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
      "react-hook-form",
      "zod",
      "@hookform/resolvers",
    ],
    registryDependencies: ["hud-label"],
    files: [
      {
        path: "ui/hud-form.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-gauge",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-gauge.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-geometric-icon",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-geometric-icon.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-geometric-morph",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-geometric-morph.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-glitch-text",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-glitch-text.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-glitch-typography",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-glitch-typography.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-globe-three",
    type: "registry:ui",
    dependencies: ["react-three-fiber", "three"],
    files: [
      {
        path: "ui/hud-globe-three.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-globe",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-globe.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-grid-frame",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-grid-frame.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-grid",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-grid.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-heat-map",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-heat-map.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-heatmap",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-heatmap.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-hexagonal-grid",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-hexagonal-grid.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-holographic-card",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-holographic-card.tsx",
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
    name: "hud-image-cropper",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-image-cropper.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-image",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-image.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-infinite-scroll",
    type: "registry:ui",
    registryDependencies: ["hud-spinner"],
    files: [
      {
        path: "ui/hud-infinite-scroll.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-input-group",
    type: "registry:ui",
    dependencies: ["class-variance-authority"],
    registryDependencies: ["hud-button", "hud-input", "hud-textarea"],
    files: [
      {
        path: "ui/hud-input-group.tsx",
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
    dependencies: ["input-otp", "lucide-react"],
    files: [
      {
        path: "ui/hud-input-otp.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-item",
    type: "registry:ui",
    dependencies: ["class-variance-authority"],
    registryDependencies: ["hud-separator"],
    files: [
      {
        path: "ui/hud-item.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-joystick",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-joystick.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-kbd",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-kbd.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-keyboard",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-keyboard.tsx",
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
    name: "hud-lanyard",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-lanyard.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-line-chart",
    type: "registry:ui",
    dependencies: ["recharts"],
    registryDependencies: ["chart-utils"],
    files: [
      {
        path: "ui/hud-line-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-lock-animation",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-lock-animation.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-log-viewer",
    type: "registry:ui",
    dependencies: ["lucide-react", "class-variance-authority"],
    registryDependencies: ["hud-badge", "hud-switch", "hud-scroll-area"],
    files: [
      {
        path: "ui/hud-log-viewer.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-masonry-grid",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-masonry-grid.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-matrix-rain",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-matrix-rain.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-media-gallery",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-media-gallery.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-menubar",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-menubar", "lucide-react"],
    files: [
      {
        path: "ui/hud-menubar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-meter",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-meter.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-modal",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-modal.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-navbar",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-navbar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-navigation-menu",
    type: "registry:ui",
    dependencies: [
      "@radix-ui/react-navigation-menu",
      "lucide-react",
      "class-variance-authority",
    ],
    files: [
      {
        path: "ui/hud-navigation-menu.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-noise-texture",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-noise-texture.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-notification-center",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-badge", "hud-scroll-area"],
    files: [
      {
        path: "ui/hud-notification-center.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-notification",
    type: "registry:ui",
    dependencies: ["lucide-react", "class-variance-authority"],
    files: [
      {
        path: "ui/hud-notification.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-orb",
    type: "registry:ui",
    dependencies: ["@react-three/fiber", "three", "@react-three/drei"],
    files: [
      {
        path: "ui/hud-orb.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-order-book",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-order-book.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-oscilloscope",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-oscilloscope.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-pagination",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-pagination.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-particle-field",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-particle-field.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-pattern",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-pattern.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-point-material",
    type: "registry:ui",
    dependencies: ["three"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "ui/hud-point-material.tsx",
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
    name: "hud-portfolio-summary",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-portfolio-summary.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-price-ticker",
    type: "registry:ui",
    dependencies: ["motion/react", "lucide-react"],
    files: [
      {
        path: "ui/hud-price-ticker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-pricing-table",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button", "hud-badge"],
    files: [
      {
        path: "ui/hud-pricing-table.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-product-grid",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-product-grid.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-progress",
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
    name: "hud-radar-chart",
    type: "registry:ui",
    dependencies: ["recharts"],
    registryDependencies: ["chart-utils"],
    files: [
      {
        path: "ui/hud-radar-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-radar-scan",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-radar-scan.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-radial-chart",
    type: "registry:ui",
    dependencies: ["recharts"],
    registryDependencies: ["chart-utils"],
    files: [
      {
        path: "ui/hud-radial-chart.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-radio-group",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-radio-group", "lucide-react"],
    files: [
      {
        path: "ui/hud-radio-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-radio",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-radio.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-rating",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-rating.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-region-map",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-region-map.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-resizable",
    type: "registry:ui",
    dependencies: ["react-resizable-panels", "lucide-react"],
    files: [
      {
        path: "ui/hud-resizable.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-reticle",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-reticle.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-risk-matrix",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-risk-matrix.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-scan-line-overlay",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-scan-line-overlay.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-scanner",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-scanner.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-scroll-area",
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
    name: "hud-select",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-select", "lucide-react"],
    files: [
      {
        path: "ui/hud-select.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-separator",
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
    name: "hud-sheet",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-dialog", "lucide-react"],
    files: [
      {
        path: "ui/hud-sheet.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-command",
    type: "registry:ui",
    dependencies: ["motion/react", "lucide-react"],
    files: [
      {
        path: "ui/hud-sidebar-command.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-dashboard",
    type: "registry:ui",
    dependencies: ["motion/react", "lucide-react"],
    files: [
      {
        path: "ui/hud-sidebar-dashboard.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-floating",
    type: "registry:ui",
    dependencies: ["motion/react", "lucide-react"],
    files: [
      {
        path: "ui/hud-sidebar-floating.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-minimal",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-sidebar-minimal.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-rail",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-sidebar-rail.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-tabbed",
    type: "registry:ui",
    dependencies: ["motion/react"],
    files: [
      {
        path: "ui/hud-sidebar-tabbed.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-tree",
    type: "registry:ui",
    dependencies: ["motion/react", "lucide-react"],
    files: [
      {
        path: "ui/hud-sidebar-tree.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-sidebar-two",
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
    name: "hud-sidebar",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-sidebar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-simulation-material",
    type: "registry:ui",
    dependencies: ["three"],
    registryDependencies: ["utils"],
    files: [
      {
        path: "ui/hud-simulation-material.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-skeleton",
    type: "registry:ui",
    dependencies: ["class-variance-authority"],
    files: [
      {
        path: "ui/hud-skeleton.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-slider",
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
    name: "hud-sonner",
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
    name: "hud-sparkline",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-sparkline.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-spectrum-analyzer",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-spectrum-analyzer.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-spinner",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-spinner.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-split-button",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button", "hud-dropdown-menu"],
    files: [
      {
        path: "ui/hud-split-button.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-split-pane",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-split-pane.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-stat-card",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-stat-card.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-stats-grid",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-stats-grid.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-status-bar",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-status-bar.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-stepper",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-stepper.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-svg-loader",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-svg-loader.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-switch",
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
    name: "hud-table",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-table.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-tabs",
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
    name: "hud-target",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-target.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-targeting-system",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-targeting-system.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-target-reticle",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-target-reticle.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-task-board",
    type: "registry:ui",
    dependencies: ["lucide-react", "class-variance-authority"],
    registryDependencies: [
      "hud-badge",
      "hud-scroll-area",
      "hud-progress",
      "hud-avatar",
    ],
    files: [
      {
        path: "ui/hud-task-board.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-team-selector",
    type: "registry:ui",
    dependencies: ["lucide-react", "class-variance-authority"],
    files: [
      {
        path: "ui/hud-team-selector.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-terminal",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-team-selector.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-textarea",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-textarea.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-ticket",
    type: "registry:ui",
    dependencies: ["class-variance-authority", "motion/react"],
    files: [
      {
        path: "ui/hud-ticket.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-time-picker",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-time-picker.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-timeline-vertical",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-timeline-vertical.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-timeline",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-timeline.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-tire-pressure",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-tire-pressure.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-toggle",
    type: "registry:ui",
    dependencies: ["@radix-ui/react-toggle", "class-variance-authority"],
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
    dependencies: ["@radix-ui/react-toggle-group", "class-variance-authority"],
    registryDependencies: ["hud-toggle"],
    files: [
      {
        path: "ui/hud-toggle-group.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-toggle-switch",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-toggle-switch.tsx",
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
  {
    name: "hud-tour-guide",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button", "hud-badge"],
    files: [
      {
        path: "ui/hud-tour-guide.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-transfer-list",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-input",
      "hud-button",
      "hud-checkbox",
      "hud-scroll-area",
    ],
    files: [
      {
        path: "ui/hud-transfer-list.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-tree-view",
    type: "registry:ui",
    dependencies: ["lucide-react"],
    files: [
      {
        path: "ui/hud-tree-view.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-vignette-shader",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-vignette-shader.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-virtual-list",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-virtual-list.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-watchlist",
    type: "registry:ui",
    dependencies: ["motion/react", "lucide-react"],
    registryDependencies: ["hud-button"],
    files: [
      {
        path: "ui/hud-watchlist.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-waveform",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-waveform.tsx",
        type: "registry:ui",
      },
    ],
  },
  {
    name: "hud-wireframe",
    type: "registry:ui",
    files: [
      {
        path: "ui/hud-wireframe.tsx",
        type: "registry:ui",
      },
    ],
  },
]
