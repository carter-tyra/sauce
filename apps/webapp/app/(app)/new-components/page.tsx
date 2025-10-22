"use client"

import * as React from "react"
import { HudTransferList, type TransferListItem } from "@/registry/sauce/ui/hud-transfer-list"
import { HudVirtualList } from "@/registry/sauce/ui/hud-virtual-list"
import { HudRating } from "@/registry/sauce/ui/hud-rating"
import { HudPricingTable, type PricingPlan } from "@/registry/sauce/ui/hud-pricing-table"
import { HudSplitPane } from "@/registry/sauce/ui/hud-split-pane"
import { HudMasonryGrid } from "@/registry/sauce/ui/hud-masonry-grid"
import { HudTourGuide, type TourStep } from "@/registry/sauce/ui/hud-tour-guide"
import { HudFloatingActionButton, type FloatingAction } from "@/registry/sauce/ui/hud-floating-action-button"
import { HudFeatureComparison, type ComparisonFeature, type ComparisonItem } from "@/registry/sauce/ui/hud-feature-comparison"
import { HudInfiniteScroll } from "@/registry/sauce/ui/hud-infinite-scroll"
import { HudAnnouncementBanner } from "@/registry/sauce/ui/hud-announcement-banner"
import { HudColorSwatchPicker } from "@/registry/sauce/ui/hud-color-swatch-picker"
import { HudSplitButton, type SplitButtonOption } from "@/registry/sauce/ui/hud-split-button"
import { HudStatsGrid, type StatItem } from "@/registry/sauce/ui/hud-stats-grid"
import { HudImageCropper } from "@/registry/sauce/ui/hud-image-cropper"
import { HudTimelineVertical, type TimelineEvent } from "@/registry/sauce/ui/hud-timeline-vertical"
import { HudMediaGallery, type GalleryImage } from "@/registry/sauce/ui/hud-media-gallery"
import { HudContainer } from "@/registry/sauce/ui/hud-container"
import { HudButton } from "@/registry/sauce/ui/hud-button"
import { HudBadge } from "@/registry/sauce/ui/hud-badge"
import { HudMarsDashboard } from "@/registry/sauce/blocks/hud-mars-dashboard"
import { Plus, Download, Share2, Settings, Star, TrendingUp, Users, DollarSign, Activity } from "lucide-react"

export default function NewComponentsPage() {
  const [leftItems, setLeftItems] = React.useState<TransferListItem[]>([
    { id: "1", label: "Authentication", description: "User auth system" },
    { id: "2", label: "Dashboard", description: "Analytics dashboard" },
    { id: "3", label: "Reports", description: "Data reports" },
    { id: "4", label: "Settings", description: "App configuration" },
    { id: "5", label: "Notifications", description: "Alert system" },
  ])

  const [rightItems, setRightItems] = React.useState<TransferListItem[]>([
    { id: "6", label: "Profile", description: "User profile" },
    { id: "7", label: "Security", description: "Security settings" },
  ])

  const [rating, setRating] = React.useState(3.5)
  const [selectedColor, setSelectedColor] = React.useState("#000000")
  const [showBanner, setShowBanner] = React.useState(true)
  const [showTour, setShowTour] = React.useState(false)

  const handleTransfer = (items: TransferListItem[], direction: "left" | "right") => {
    if (direction === "right") {
      setRightItems([...rightItems, ...items])
      setLeftItems(leftItems.filter((item) => !items.find((i) => i.id === item.id)))
    } else {
      setLeftItems([...leftItems, ...items])
      setRightItems(rightItems.filter((item) => !items.find((i) => i.id === item.id)))
    }
  }

  const virtualListItems = Array.from({ length: 10000 }, (_, i) => ({
    id: i.toString(),
    name: `Item ${i + 1}`,
    value: Math.floor(Math.random() * 1000),
  }))

  const pricingPlans: PricingPlan[] = [
    {
      name: "Starter",
      description: "For individuals and small teams",
      price: { amount: 0, currency: "$", period: "mo" },
      features: [
        { name: "Up to 5 users", included: true },
        { name: "5GB storage", included: true },
        { name: "Basic support", included: true },
        { name: "Advanced analytics", included: false },
        { name: "Custom integrations", included: false },
      ],
      cta: { label: "Get Started", onClick: () => console.log("Starter selected") },
    },
    {
      name: "Professional",
      description: "For growing businesses",
      price: { amount: 29, currency: "$", period: "mo" },
      badge: "Popular",
      highlighted: true,
      features: [
        { name: "Up to 50 users", included: true },
        { name: "100GB storage", included: true },
        { name: "Priority support", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Custom integrations", included: "5 included" },
      ],
      cta: { label: "Start Trial", onClick: () => console.log("Pro selected") },
    },
    {
      name: "Enterprise",
      description: "For large organizations",
      price: { amount: 99, currency: "$", period: "mo" },
      features: [
        { name: "Unlimited users", included: true },
        { name: "Unlimited storage", included: true },
        { name: "24/7 support", included: true },
        { name: "Advanced analytics", included: true },
        { name: "Custom integrations", included: "Unlimited" },
      ],
      cta: { label: "Contact Sales", onClick: () => console.log("Enterprise selected") },
    },
  ]

  const comparisonFeatures: ComparisonFeature[] = [
    { name: "Users", category: "Capacity" },
    { name: "Storage", category: "Capacity" },
    { name: "Bandwidth", category: "Capacity" },
    { name: "Email Support", category: "Support" },
    { name: "Phone Support", category: "Support" },
    { name: "24/7 Support", category: "Support" },
    { name: "API Access", category: "Features" },
    { name: "Webhooks", category: "Features" },
    { name: "Custom Domain", category: "Features" },
  ]

  const comparisonItems: ComparisonItem[] = [
    {
      name: "Free",
      features: {
        Users: "5",
        Storage: "5GB",
        Bandwidth: "10GB",
        "Email Support": true,
        "Phone Support": false,
        "24/7 Support": false,
        "API Access": false,
        Webhooks: false,
        "Custom Domain": false,
      },
    },
    {
      name: "Pro",
      highlighted: true,
      features: {
        Users: "50",
        Storage: "100GB",
        Bandwidth: "1TB",
        "Email Support": true,
        "Phone Support": true,
        "24/7 Support": false,
        "API Access": true,
        Webhooks: "5",
        "Custom Domain": true,
      },
    },
    {
      name: "Enterprise",
      features: {
        Users: "Unlimited",
        Storage: "Unlimited",
        Bandwidth: "Unlimited",
        "Email Support": true,
        "Phone Support": true,
        "24/7 Support": true,
        "API Access": true,
        Webhooks: "Unlimited",
        "Custom Domain": true,
      },
    },
  ]

  const statsData: StatItem[] = [
    {
      label: "Total Revenue",
      value: "$45,231",
      change: { value: 12.5, trend: "up" },
      icon: <DollarSign className="h-5 w-5" />,
      description: "Last 30 days",
    },
    {
      label: "Active Users",
      value: "2,847",
      change: { value: 8.3, trend: "up" },
      icon: <Users className="h-5 w-5" />,
      description: "Currently online",
    },
    {
      label: "Conversion Rate",
      value: "3.2%",
      change: { value: -2.1, trend: "down" },
      icon: <TrendingUp className="h-5 w-5" />,
      description: "This week",
    },
    {
      label: "System Load",
      value: "67%",
      change: { value: 0, trend: "neutral" },
      icon: <Activity className="h-5 w-5" />,
      description: "CPU usage",
    },
  ]

  const timelineEvents: TimelineEvent[] = [
    {
      id: "1",
      title: "Project Initialized",
      description: "New project created and repository setup completed",
      timestamp: new Date(2024, 0, 1),
      variant: "success",
    },
    {
      id: "2",
      title: "First Deployment",
      description: "Application deployed to production environment",
      timestamp: new Date(2024, 0, 15),
      variant: "success",
    },
    {
      id: "3",
      title: "Security Alert",
      description: "Unusual activity detected, investigation ongoing",
      timestamp: new Date(2024, 1, 1),
      variant: "warning",
    },
    {
      id: "4",
      title: "Major Update",
      description: "Version 2.0 released with new features",
      timestamp: new Date(2024, 1, 15),
      variant: "success",
    },
  ]

  const galleryImages: GalleryImage[] = [
    { src: "/images/sidebar-structure.png", alt: "Dashboard", caption: "Dashboard Overview" },
    { src: "/images/sidebar-structure-dark.png", alt: "Analytics", caption: "Analytics View" },
    { src: "/examples/authentication-01.png", alt: "Login", caption: "Authentication" },
    { src: "/examples/authentication-02.png", alt: "Settings", caption: "Settings Panel" },
  ]

  const splitButtonOptions: SplitButtonOption[] = [
    { label: "Download as PDF", onClick: () => console.log("PDF") },
    { label: "Download as PNG", onClick: () => console.log("PNG") },
    { label: "Download as SVG", onClick: () => console.log("SVG") },
  ]

  const floatingActions: FloatingAction[] = [
    { icon: <Download className="h-4 w-4" />, label: "Download", onClick: () => console.log("Download") },
    { icon: <Share2 className="h-4 w-4" />, label: "Share", onClick: () => console.log("Share") },
    { icon: <Settings className="h-4 w-4" />, label: "Settings", onClick: () => console.log("Settings") },
  ]

  const tourSteps: TourStep[] = [
    {
      target: "#rating-section",
      title: "Rating Component",
      content: "Interactive star rating with half-star precision",
      placement: "bottom",
    },
    {
      target: "#stats-section",
      title: "Stats Grid",
      content: "Display key metrics with trend indicators",
      placement: "bottom",
    },
  ]

  const colors = [
    "#000000", "#0a0a0a", "#171717", "#262626", "#404040",
    "#525252", "#737373", "#a3a3a3", "#d4d4d4", "#e5e5e5",
    "#f5f5f5", "#ffffff",
  ]

  const [infiniteItems, setInfiniteItems] = React.useState(
    Array.from({ length: 20 }, (_, i) => ({ id: i, text: `Item ${i + 1}` }))
  )
  const [hasMore, setHasMore] = React.useState(true)

  const loadMore = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000))
    const newItems = Array.from(
      { length: 20 },
      (_, i) => ({ id: infiniteItems.length + i, text: `Item ${infiniteItems.length + i + 1}` })
    )
    setInfiniteItems([...infiniteItems, ...newItems])
    if (infiniteItems.length >= 100) setHasMore(false)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Announcement Banner */}
      {showBanner && (
        <HudAnnouncementBanner
          message="New components available! Check out our latest additions to the registry."
          action={
            <HudButton variant="ghost" size="sm" className="text-[10px]">
              Learn More
            </HudButton>
          }
          onDismiss={() => setShowBanner(false)}
        />
      )}

      <div className="container mx-auto space-y-16 p-8">
        {/* Header */}
        <div className="space-y-4">
          <h1 className="font-mono text-4xl font-bold uppercase tracking-wider text-foreground">
            New Components
          </h1>
          <p className="font-mono text-sm uppercase tracking-wider text-foreground/60">
            17 Production-Ready Components for Your Registry
          </p>
          <div className="flex flex-wrap gap-2">
            <HudBadge variant="outline">Transfer List</HudBadge>
            <HudBadge variant="outline">Virtual List</HudBadge>
            <HudBadge variant="outline">Rating</HudBadge>
            <HudBadge variant="outline">Pricing Table</HudBadge>
            <HudBadge variant="outline">Split Pane</HudBadge>
            <HudBadge variant="outline">+12 More</HudBadge>
          </div>
        </div>

        {/* Transfer List */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Transfer List
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Move items between lists - permissions, assignments, multi-select
            </p>
          </div>
          <HudContainer variant="panel" className="p-6">
            <HudTransferList
              leftItems={leftItems}
              rightItems={rightItems}
              onTransfer={handleTransfer}
              leftTitle="Available Modules"
              rightTitle="Enabled Modules"
              height={400}
            />
          </HudContainer>
        </section>

        {/* Virtual List */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Virtual List
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Performance-optimized list rendering 10,000 items
            </p>
          </div>
          <HudContainer variant="notched" className="p-6">
            <HudVirtualList
              items={virtualListItems}
              itemHeight={60}
              height={400}
              renderItem={(item, index) => (
                <div className="flex items-center justify-between border-b border-foreground/10 px-4 py-4 hover:bg-foreground/5">
                  <span className="font-mono text-sm text-foreground">{item.name}</span>
                  <span className="font-mono text-xs text-foreground/60">Value: {item.value}</span>
                </div>
              )}
              emptyState={
                <span className="font-mono text-xs text-foreground/40">No items</span>
              }
            />
          </HudContainer>
        </section>

        {/* Rating */}
        <section id="rating-section" className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Rating
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Interactive star ratings with half-star precision
            </p>
          </div>
          <HudContainer variant="default" className="p-6">
            <div className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-mono text-sm uppercase text-foreground/80">Interactive Rating</h3>
                <HudRating
                  value={rating}
                  onValueChange={setRating}
                  precision={0.5}
                  showValue
                  size="lg"
                />
              </div>
              <div className="space-y-2">
                <h3 className="font-mono text-sm uppercase text-foreground/80">Read-only Display</h3>
                <div className="flex gap-8">
                  <HudRating value={5} readOnly size="sm" showValue />
                  <HudRating value={4.5} readOnly size="md" showValue />
                  <HudRating value={3} readOnly size="lg" showValue />
                </div>
              </div>
            </div>
          </HudContainer>
        </section>

        {/* Pricing Table */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Pricing Table
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              SaaS pricing with highlighted plans and feature lists
            </p>
          </div>
          <HudPricingTable plans={pricingPlans} columns={3} />
        </section>

        {/* Stats Grid */}
        <section id="stats-section" className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Stats Grid
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Dashboard metrics with trend indicators
            </p>
          </div>
          <HudStatsGrid stats={statsData} columns={4} />
        </section>

        {/* Feature Comparison */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Feature Comparison
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Side-by-side product/plan comparison table
            </p>
          </div>
          <HudContainer variant="angular" className="p-6">
            <HudFeatureComparison features={comparisonFeatures} items={comparisonItems} />
          </HudContainer>
        </section>

        {/* Split Pane */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Split Pane
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Resizable horizontal/vertical panels
            </p>
          </div>
          <HudContainer variant="window" className="h-[400px]">
            <HudSplitPane direction="horizontal" defaultSize={40}>
              <div className="h-full border-r border-foreground/20 bg-foreground/5 p-6">
                <h3 className="font-mono text-sm uppercase text-foreground">Left Panel</h3>
                <p className="mt-2 font-mono text-xs text-foreground/60">
                  Drag the divider to resize
                </p>
              </div>
              <div className="h-full bg-background p-6">
                <h3 className="font-mono text-sm uppercase text-foreground">Right Panel</h3>
                <p className="mt-2 font-mono text-xs text-foreground/60">
                  Adjustable split ratio
                </p>
              </div>
            </HudSplitPane>
          </HudContainer>
        </section>

        {/* Timeline Vertical */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Timeline Vertical
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Activity feeds and project history
            </p>
          </div>
          <HudContainer variant="tabbed" className="p-6">
            <HudTimelineVertical events={timelineEvents} orientation="left" />
          </HudContainer>
        </section>

        {/* Color Swatch Picker */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Color Swatch Picker
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Grid-based color palette selection
            </p>
          </div>
          <HudContainer variant="striped" className="p-6">
            <div className="space-y-4">
              <HudColorSwatchPicker
                colors={colors}
                value={selectedColor}
                onValueChange={setSelectedColor}
                size="md"
                columns={12}
              />
              <div className="flex items-center gap-4">
                <div
                  className="h-16 w-16 border border-foreground/20"
                  style={{ backgroundColor: selectedColor }}
                />
                <div>
                  <p className="font-mono text-sm text-foreground">Selected Color</p>
                  <p className="font-mono text-xs text-foreground/60">{selectedColor}</p>
                </div>
              </div>
            </div>
          </HudContainer>
        </section>

        {/* Split Button */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Split Button
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Primary action with dropdown options
            </p>
          </div>
          <HudContainer variant="default" className="p-6">
            <div className="flex flex-wrap gap-4">
              <HudSplitButton
                primary="Download"
                onPrimaryClick={() => console.log("Primary action")}
                options={splitButtonOptions}
              />
              <HudSplitButton
                primary="Export"
                onPrimaryClick={() => console.log("Export")}
                options={splitButtonOptions}
                variant="outline"
              />
              <HudSplitButton
                primary="Share"
                onPrimaryClick={() => console.log("Share")}
                options={splitButtonOptions}
                variant="ghost"
                size="sm"
              />
            </div>
          </HudContainer>
        </section>

        {/* Masonry Grid */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Masonry Grid
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Pinterest-style responsive grid layout
            </p>
          </div>
          <HudContainer variant="circular" className="p-6">
            <HudMasonryGrid columns={3} gap={16}>
              {Array.from({ length: 12 }, (_, i) => (
                <div
                  key={i}
                  className="border border-foreground/20 bg-foreground/5 p-4"
                  style={{ height: Math.random() * 150 + 100 }}
                >
                  <h3 className="font-mono text-sm uppercase text-foreground">
                    Item {i + 1}
                  </h3>
                  <p className="mt-2 font-mono text-xs text-foreground/60">
                    Dynamic height content
                  </p>
                </div>
              ))}
            </HudMasonryGrid>
          </HudContainer>
        </section>

        {/* Image Cropper */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Image Cropper
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Crop, zoom, and rotate images with grid overlay
            </p>
          </div>
          <HudContainer variant="folded" className="p-6">
            <HudImageCropper
              src="/images/sidebar-structure-dark.png"
              aspectRatio={16 / 9}
              cropShape="rect"
              showGrid={true}
              onCrop={(croppedImage) => console.log("Cropped:", croppedImage)}
            />
          </HudContainer>
        </section>

        {/* Media Gallery */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Media Gallery
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Image gallery with lightbox and grid/masonry layouts
            </p>
          </div>
          <HudContainer variant="labeled" label="Gallery" className="p-6">
            <HudMediaGallery images={galleryImages} layout="grid" columns={4} lightbox />
          </HudContainer>
        </section>

        {/* Infinite Scroll */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Infinite Scroll
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Load more content automatically on scroll
            </p>
          </div>
          <HudContainer variant="accent" className="p-6">
            <div className="max-h-[400px] overflow-auto">
              <HudInfiniteScroll loadMore={loadMore} hasMore={hasMore}>
                <div className="space-y-2">
                  {infiniteItems.map((item) => (
                    <div
                      key={item.id}
                      className="border border-foreground/20 bg-background p-4 hover:bg-foreground/5"
                    >
                      <p className="font-mono text-sm text-foreground">{item.text}</p>
                    </div>
                  ))}
                </div>
              </HudInfiniteScroll>
            </div>
          </HudContainer>
        </section>

        {/* Tour Guide Demo */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Tour Guide
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Onboarding walkthrough with spotlight mode
            </p>
          </div>
          <HudContainer variant="default" className="p-6">
            <HudButton onClick={() => setShowTour(true)}>Start Tour</HudButton>
            <HudTourGuide
              steps={tourSteps}
              open={showTour}
              onOpenChange={setShowTour}
              variant="spotlight"
              showProgress
            />
          </HudContainer>
        </section>

        {/* Action Buttons */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
                Action Components
              </h2>
              <p className="font-mono text-xs text-foreground/60">
                Floating Action Button and Split Button
              </p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            <HudContainer variant="panel" className="relative h-[300px] p-6">
              <p className="font-mono text-xs text-foreground/60">
                Floating Action Button positioned in corner
              </p>
              <HudFloatingActionButton
                icon={<Plus className="h-5 w-5" />}
                actions={floatingActions}
                position="bottom-right"
              />
            </HudContainer>
            <HudContainer variant="panel" className="flex items-center justify-center p-6">
              <div className="space-y-4">
                <p className="font-mono text-xs text-foreground/60">Split Button Examples</p>
                <div className="flex flex-col gap-3">
                  <HudSplitButton
                    primary="Primary Action"
                    onPrimaryClick={() => console.log("Primary")}
                    options={splitButtonOptions}
                  />
                  <HudSplitButton
                    primary="Secondary"
                    options={splitButtonOptions}
                    variant="outline"
                  />
                </div>
              </div>
            </HudContainer>
          </div>
        </section>

        {/* Mars Dashboard Block */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Mars Dashboard Block
            </h2>
            <p className="font-mono text-xs text-foreground/60">
              Full-screen HUD dashboard with planetary data visualization
            </p>
          </div>
          <div className="overflow-hidden border border-foreground/20">
            <HudMarsDashboard />
          </div>
        </section>

        {/* Additional Features */}
        <section className="space-y-4">
          <div>
            <h2 className="font-mono text-2xl uppercase tracking-wider text-foreground">
              Component Features
            </h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="border border-foreground/20 bg-background p-4">
              <Star className="mb-2 h-6 w-6 text-foreground/40" />
              <h3 className="font-mono text-sm uppercase text-foreground">Production Ready</h3>
              <p className="mt-2 font-mono text-xs text-foreground/60">
                Fully tested and optimized for real-world use
              </p>
            </div>
            <div className="border border-foreground/20 bg-background p-4">
              <Activity className="mb-2 h-6 w-6 text-foreground/40" />
              <h3 className="font-mono text-sm uppercase text-foreground">Highly Performant</h3>
              <p className="mt-2 font-mono text-xs text-foreground/60">
                Optimized rendering and minimal re-renders
              </p>
            </div>
            <div className="border border-foreground/20 bg-background p-4">
              <Settings className="mb-2 h-6 w-6 text-foreground/40" />
              <h3 className="font-mono text-sm uppercase text-foreground">Fully Customizable</h3>
              <p className="mt-2 font-mono text-xs text-foreground/60">
                Extensive props for styling and behavior
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

