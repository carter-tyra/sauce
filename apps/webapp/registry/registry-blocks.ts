import { type Registry } from "@/registry/schema"

export const blocks: Registry["items"] = [
  {
    name: "admin-panel",
    type: "registry:block",
    description: "An admin panel with sidebar, charts and data table.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-container",
      "hud-input",
      "hud-badge",
      "hud-button",
    ],
    files: [
      {
        path: "blocks/admin-panel/page.tsx",
        type: "registry:page",
        target: "app/admin/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "agent-data",
    type: "registry:block",
    description: "An agent data overview with charts and data table.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-container",
      "hud-badge",
      "hud-button",
      "hud-wireframe",
    ],
    files: [
      {
        path: "blocks/agent-data/page.tsx",
        type: "registry:page",
        target: "app/agent-data/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "analytics-dashboard",
    type: "registry:block",
    description: "An analytics dashboard with charts and data table.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-container",
      "hud-stats-grid",
      "hud-line-chart",
      "hud-bar-chart",
      "hud-donut-chart",
      "hud-badge",
      "hud-button",
    ],
    files: [
      {
        path: "blocks/analytics-dashboard/page.tsx",
        type: "registry:page",
        target: "app/analytics-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "command-center",
    type: "registry:block",
    description: "A command center with command panel and terminal.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-card",
      "hud-command-panel",
      "hud-terminal",
      "hud-progress",
      "hud-badge",
      "hud-grid",
    ],
    files: [
      {
        path: "blocks/command-center/page.tsx",
        type: "registry:page",
        target: "app/command-center/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "data-analysis-dashboard",
    type: "registry:block",
    description: "A data analysis dashboard with data panel and waveform.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-card",
      "hud-data-panel",
      "hud-meter",
      "hud-waveform",
      "hud-wireframe",
      "hud-badge",
    ],
    files: [
      {
        path: "blocks/data-analysis-dashboard/page.tsx",
        type: "registry:page",
        target: "app/data-analysis-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "ecommerce-analytics-dashboard",
    type: "registry:block",
    description: "An ecommerce analytics dashboard with charts and data table.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-card",
      "hud-stat-card",
      "hud-bar-chart",
      "hud-line-chart",
      "hud-product-grid",
      "hud-donut-chart",
      "hud-heatmap",
    ],
    files: [
      {
        path: "blocks/ecommerce-analytics-dashboard/page.tsx",
        type: "registry:page",
        target: "app/ecommerce-analytics-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "anomaly-detection-dashboard",
    type: "registry:block",
    description:
      "An anomaly detection dashboard with globe three and data table.",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-globe-three", "hud-badge", "hud-button"],
    files: [
      {
        path: "blocks/anomaly-detection-dashboard/page.tsx",
        type: "registry:page",
        target: "app/anomaly-detection-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "autonomous-dashboard",
    type: "registry:block",
    description: "An autonomous dashboard.",
    dependencies: ["lucide-react"],
    registryDependencies: [],
    files: [
      {
        path: "blocks/autonomous-dashboard/page.tsx",
        type: "registry:page",
        target: "app/autonomous-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "iot-dashboard",
    type: "registry:block",
    description: "An iot dashboard with line chart, badges, buttons.",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-container",
      "hud-button",
      "hud-badge",
      "hud-line-chart",
    ],
    files: [
      {
        path: "blocks/iot-dashboard/page.tsx",
        type: "registry:page",
        target: "app/iot-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "vehicle-dashboard",
    type: "registry:block",
    description: "A vehicle dashboard",
    dependencies: ["lucide-react"],
    registryDependencies: ["hud-button", "hud-tire-pressure"],
    files: [
      {
        path: "blocks/vehicle-dashboard/page.tsx",
        type: "registry:page",
        target: "app/vehicle-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "intelligence-operations-dashboard",
    type: "registry:block",
    description: "An intelligence operations dashboard",
    dependencies: ["lucide-react"],
    registryDependencies: [
      "hud-globe",
      "hud-region-map",
      "hud-timeline",
      "hud-risk-matrix",
      "hud-button",
      "hud-badge",
      "hud-container",
    ],
    files: [
      {
        path: "blocks/intelligence-operations-dashboard/page.tsx",
        type: "registry:page",
        target: "app/intelligence-operations-dashboard/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "ai-agent",
    type: "registry:block",
    description: "An ai agent dashboard.",
    dependencies: ["lucide-react", "motion/react"],
    registryDependencies: [
      "hud-container",
      "hud-button",
      "hud-badge",
      "hud-line-chart",
      "hud-bar-chart",
      "chart-utils",
    ],
    files: [
      {
        path: "blocks/ai-agent/page.tsx",
        type: "registry:page",
        target: "app/ai-agent/page.tsx",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "dashboard-01",
    type: "registry:block",
    description: "A dashboard with sidebar, charts and data table.",
    dependencies: [
      "@dnd-kit/core",
      "@dnd-kit/modifiers",
      "@dnd-kit/sortable",
      "@dnd-kit/utilities",
      "@tanstack/react-table",
      "zod",
    ],
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-label",
      "hud-chart",
      "hud-card",
      "hud-select",
      "hud-tabs",
      "hud-table",
      "hud-toggle-group",
      "hud-badge",
      "hud-button",
      "hud-checkbox",
      "hud-dropdown-menu",
      "hud-drawer",
      "hud-input",
      "hud-avatar",
      "hud-sheet",
      "sonner",
      "hud-drawer",
    ],
    files: [
      {
        path: "blocks/dashboard-01/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/dashboard-01/data.json",
        type: "registry:file",
        target: "app/dashboard/data.json",
      },
      {
        path: "blocks/dashboard-01/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/chart-area-interactive.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/data-table.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/nav-documents.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/nav-main.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/nav-secondary.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/nav-user.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/section-cards.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/dashboard-01/components/site-header.tsx",
        type: "registry:component",
      },
    ],
    categories: ["dashboard"],
    meta: {
      iframeHeight: "1000px",
    },
  },
  {
    name: "sidebar-01",
    type: "registry:block",
    description: "A simple sidebar with navigation grouped by section.",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-label",
      "hud-dropdown-menu",
    ],
    files: [
      {
        path: "blocks/sidebar-01/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-01/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-01/components/search-form.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-01/components/version-switcher.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-02",
    description: "A sidebar with collapsible sections.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-label",
      "hud-dropdown-menu",
    ],
    files: [
      {
        path: "blocks/sidebar-02/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-02/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-02/components/search-form.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-02/components/version-switcher.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-03",
    description: "A sidebar with submenus.",
    type: "registry:block",
    registryDependencies: ["sidebar", "hud-breadcrumb", "hud-separator"],
    files: [
      {
        path: "blocks/sidebar-03/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-03/components/app-sidebar.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-04",
    description: "A floating sidebar with submenus.",
    type: "registry:block",
    registryDependencies: ["sidebar", "hud-breadcrumb", "hud-separator"],
    files: [
      {
        path: "blocks/sidebar-04/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-04/components/app-sidebar.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-05",
    description: "A sidebar with collapsible submenus.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-label",
      "hud-collapsible",
    ],
    files: [
      {
        path: "blocks/sidebar-05/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-05/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-05/components/search-form.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-06",
    description: "A sidebar with submenus as dropdowns.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-card",
      "hud-dropdown-menu",
    ],
    files: [
      {
        path: "blocks/sidebar-06/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-06/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-06/components/nav-main.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-06/components/sidebar-opt-in-form.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-07",
    type: "registry:block",
    description: "A sidebar that collapses to icons.",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-collapsible",
      "hud-dropdown-menu",
      "hud-avatar",
    ],
    files: [
      {
        path: "blocks/sidebar-07/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-07/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-07/components/nav-main.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-07/components/nav-projects.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-07/components/nav-user.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-07/components/team-switcher.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-08",
    description: "An inset sidebar with secondary navigation.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-collapsible",
      "hud-dropdown-menu",
      "hud-avatar",
    ],
    files: [
      {
        path: "blocks/sidebar-08/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-08/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-08/components/nav-main.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-08/components/nav-projects.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-08/components/nav-secondary.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-08/components/nav-user.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-09",
    description: "Collapsible nested sidebars.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-collapsible",
      "hud-dropdown-menu",
      "hud-avatar",
      "hud-switch",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/sidebar-09/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-09/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-09/components/nav-user.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-10",
    description: "A sidebar in a popover.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-popover",
      "hud-collapsible",
      "hud-dropdown-menu",
    ],
    files: [
      {
        path: "blocks/sidebar-10/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-10/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-10/components/nav-actions.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-10/components/nav-favorites.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-10/components/nav-main.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-10/components/nav-secondary.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-10/components/nav-workspaces.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-10/components/team-switcher.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-11",
    description: "A sidebar with a collapsible file tree.",
    type: "registry:block",
    registryDependencies: [
      "sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-collapsible",
    ],
    files: [
      {
        path: "blocks/sidebar-11/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-11/components/app-sidebar.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-12",
    description: "A sidebar with a calendar.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-collapsible",
      "hud-calendar",
      "hud-dropdown-menu",
      "hud-avatar",
    ],
    files: [
      {
        path: "blocks/sidebar-12/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-12/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-12/components/calendars.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-12/components/date-picker.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-12/components/nav-user.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-13",
    description: "A sidebar in a dialog.",
    type: "registry:block",
    registryDependencies: [
      "sidebar",
      "hud-breadcrumb",
      "hud-button",
      "hud-dialog",
    ],
    files: [
      {
        path: "blocks/sidebar-13/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-13/components/settings-dialog.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-14",
    description: "A sidebar on the right.",
    type: "registry:block",
    registryDependencies: ["sidebar", "hud-breadcrumb", "hud-separator"],
    files: [
      {
        path: "blocks/sidebar-14/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-14/components/app-sidebar.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-15",
    description: "A left and right sidebar.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-popover",
      "hud-collapsible",
      "hud-dropdown-menu",
      "hud-calendar",
      "hud-avatar",
    ],
    files: [
      {
        path: "blocks/sidebar-15/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-15/components/calendars.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/date-picker.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/nav-favorites.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/nav-main.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/nav-secondary.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/nav-user.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/nav-workspaces.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/sidebar-left.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/sidebar-right.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-15/components/team-switcher.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "sidebar-16",
    description: "A sidebar with a sticky site header.",
    type: "registry:block",
    registryDependencies: [
      "hud-sidebar",
      "hud-breadcrumb",
      "hud-separator",
      "hud-collapsible",
      "hud-dropdown-menu",
      "hud-avatar",
      "hud-button",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/sidebar-16/page.tsx",
        type: "registry:page",
        target: "app/dashboard/page.tsx",
      },
      {
        path: "blocks/sidebar-16/components/app-sidebar.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-16/components/nav-main.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-16/components/nav-projects.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-16/components/nav-secondary.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-16/components/nav-user.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-16/components/search-form.tsx",
        type: "registry:component",
      },
      {
        path: "blocks/sidebar-16/components/site-header.tsx",
        type: "registry:component",
      },
    ],
    categories: ["sidebar", "dashboard"],
  },
  {
    name: "login-01",
    description: "A simple login form.",
    type: "registry:block",
    registryDependencies: ["hud-button", "hud-card", "hud-input", "hud-label"],
    files: [
      {
        path: "blocks/login-01/page.tsx",
        target: "app/login/page.tsx",
        type: "registry:page",
      },
      {
        path: "blocks/login-01/components/login-form.tsx",
        type: "registry:component",
      },
    ],
    categories: ["authentication", "login"],
  },
  {
    name: "login-02",
    description: "A two column login page with a cover image.",
    type: "registry:block",
    registryDependencies: ["hud-button", "hud-card", "hud-input", "hud-label"],
    files: [
      {
        path: "blocks/login-02/page.tsx",
        target: "app/login/page.tsx",
        type: "registry:page",
      },
      {
        path: "blocks/login-02/components/login-form.tsx",
        type: "registry:component",
      },
    ],
    categories: ["authentication", "login"],
  },
  {
    name: "login-03",
    description: "A login page with a muted background color.",
    type: "registry:block",
    registryDependencies: ["hud-button", "hud-card", "hud-input", "hud-label"],
    files: [
      {
        path: "blocks/login-03/page.tsx",
        target: "app/login/page.tsx",
        type: "registry:page",
      },
      {
        path: "blocks/login-03/components/login-form.tsx",
        type: "registry:component",
      },
    ],
    categories: ["authentication", "login"],
  },
  {
    name: "login-04",
    description: "A login page with form and image.",
    type: "registry:block",
    registryDependencies: ["hud-button", "hud-card", "hud-input", "hud-label"],
    files: [
      {
        path: "blocks/login-04/page.tsx",
        target: "app/login/page.tsx",
        type: "registry:page",
      },
      {
        path: "blocks/login-04/components/login-form.tsx",
        type: "registry:component",
      },
    ],
    categories: ["authentication", "login"],
  },
  {
    name: "login-05",
    description: "A simple email-only login page.",
    type: "registry:block",
    registryDependencies: ["hud-button", "hud-card", "hud-input", "hud-label"],
    files: [
      {
        path: "blocks/login-05/page.tsx",
        target: "app/login/page.tsx",
        type: "registry:page",
      },
      {
        path: "blocks/login-05/components/login-form.tsx",
        type: "registry:component",
      },
    ],
    categories: ["authentication", "login"],
  },
  {
    name: "calendar-01",
    description: "A simple calendar.",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-01.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-4 py-12 items-start md:py-20 justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-02",
    description: "Multiple months with single selection.",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-02.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-4 py-12 items-start md:py-20 justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-03",
    description: "Multiple months with multiple selection.",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-03.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-4 py-12 items-start md:py-20 justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-04",
    description: "Single month with range selection",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-04.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-4 py-12 items-start md:py-20 justify-center min-w-0 xl:pt-28",
      mobile: "component",
    },
  },
  {
    name: "calendar-05",
    description: "Multiple months with range selection",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-05.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-06",
    description: "Range selection with minimum days",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-06.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-07",
    description: "Range selection with minimum and maximum days",
    type: "registry:block",
    registryDependencies: ["hud-calendar", "hud-card", "hud-button"],
    files: [
      {
        path: "blocks/calendar-07.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-08",
    description: "Calendar with disabled days",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-08.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-09",
    description: "Calendar with disabled weekends",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-09.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-10",
    description: "Today button",
    type: "registry:block",
    registryDependencies: ["hud-calendar", "hud-card", "hud-button"],
    files: [
      {
        path: "blocks/calendar-10.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-11",
    description: "Start and end of month",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-11.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-12",
    description: "Localized calendar",
    type: "registry:block",
    registryDependencies: ["hud-calendar", "hud-card", "hud-select"],
    files: [
      {
        path: "blocks/calendar-12.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-13",
    description: "With Month and Year Dropdown",
    type: "registry:block",
    registryDependencies: ["hud-calendar", "hud-label", "hud-select"],
    files: [
      {
        path: "blocks/calendar-13.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-14",
    description: "With Booked/Unavailable Days",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-14.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-15",
    description: "With Week Numbers",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-15.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-16",
    description: "With time picker",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-card",
      "hud-input",
      "hud-label",
      "hud-select",
    ],
    files: [
      {
        path: "blocks/calendar-16.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-17",
    description: "With time picker inline",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-card",
      "hud-input",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-17.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-18",
    description: "Variable size",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-18.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-19",
    description: "With presets",
    type: "registry:block",
    dependencies: ["date-fns"],
    registryDependencies: [
      "hud-calendar",
      "hud-card",
      "hud-input",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-19.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-20",
    description: "With time presets",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-card",
      "hud-button",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-20.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-21",
    description: "Custom days and formatters",
    type: "registry:block",
    registryDependencies: ["hud-calendar"],
    files: [
      {
        path: "blocks/calendar-21.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-22",
    description: "Date picker",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-popover",
      "hud-button",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-22.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-23",
    description: "Date range picker",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-popover",
      "hud-button",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-23.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-24",
    description: "Date and Time picker",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-popover",
      "hud-button",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-24.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-25",
    description: "Date and Time range picker",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-popover",
      "hud-button",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-25.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-26",
    description: "Date range picker with time",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-popover",
      "hud-button",
      "hud-input",
      "hud-label",
    ],
    files: [
      {
        path: "blocks/calendar-26.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-27",
    description: "Chart filter",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-chart",
      "hud-card",
      "hud-popover",
      "hud-button",
    ],
    files: [
      {
        path: "blocks/calendar-27.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-28",
    description: "Input with date picker",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-input",
      "hud-label",
      "hud-popover",
      "hud-button",
    ],
    files: [
      {
        path: "blocks/calendar-28.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-29",
    description: "Natural language date picker",
    type: "registry:block",
    dependencies: ["chrono-node"],
    registryDependencies: [
      "hud-calendar",
      "hud-input",
      "hud-label",
      "hud-popover",
      "hud-button",
    ],
    files: [
      {
        path: "blocks/calendar-29.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-30",
    description: "With little-date",
    type: "registry:block",
    registryDependencies: [
      "hud-calendar",
      "hud-input",
      "hud-label",
      "hud-popover",
      "hud-button",
    ],
    files: [
      {
        path: "blocks/calendar-30.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
  {
    name: "calendar-31",
    description: "With event slots",
    type: "registry:block",
    registryDependencies: ["hud-calendar", "hud-card", "hud-button"],
    files: [
      {
        path: "blocks/calendar-31.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "700px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0",
      mobile: "component",
    },
  },
  {
    name: "calendar-32",
    description: "Date picker in a drawer",
    type: "registry:block",
    registryDependencies: ["hud-calendar", "hud-button", "hud-drawer"],
    files: [
      {
        path: "blocks/calendar-32.tsx",
        type: "registry:component",
      },
    ],
    categories: ["calendar", "date"],
    meta: {
      iframeHeight: "600px",
      container:
        "w-full bg-surface min-h-svh flex px-6 py-12 items-start md:pt-20 justify-center min-w-0 xl:py-24",
      mobile: "component",
    },
  },
]
