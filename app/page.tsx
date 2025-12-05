"use client"

import { useEffect, useState } from "react"
import Navbar from "@/components/navbar"
import Sidebar from "@/components/sidebar"
import ConfigPanel from "@/components/config-panel"
import PreviewPanel from "@/components/preview-panel"
import InfoBanner from "@/components/info-banner"
import Footer from "@/components/footer"
import { useAppStore } from "@/lib/store"

export type Template = "pricing-card" | "feature-list" | "hero" | "cta" | "faq"

export interface BlockConfig {
  title: string
  description: string
  price?: string
  period?: string
  buttonText?: string
  showBadge?: boolean
  badgeText?: string
  backgroundColor: string
  textColor: string
  accentColor: string
  buttonColor: string
  fontFamily: string
  headingSize: number
  textSize: number
  fontWeight: string
  listItems: Array<{ text: string; icon: string }>
  backgroundType: "solid" | "gradient" | "image"
  gradientColor1?: string
  gradientColor2?: string
  gradientDirection?: string
  imageUrl?: string
  imagePosition?: string
  paddingTop: number
  paddingRight: number
  paddingBottom: number
  paddingLeft: number
  marginTop: number
  marginRight: number
  marginBottom: number
  marginLeft: number
  borderRadius: number
  boxShadow: boolean
  opacity: number
  hoverEffect: boolean
  previewSize: "desktop" | "tablet" | "mobile"
}

const DEFAULT_CONFIG: BlockConfig = {
  title: "Ціна",
  description: "Опишіть переваги",
  price: "$99",
  period: "/місяць",
  buttonText: "Придбати",
  showBadge: true,
  badgeText: "Найпопулярніший",
  backgroundColor: "#ffffff",
  textColor: "#000000",
  accentColor: "#4f46e5",
  buttonColor: "#4f46e5",
  fontFamily: "Inter",
  headingSize: 32,
  textSize: 16,
  fontWeight: "Bold",
  listItems: [
    { text: "Перша перевага", icon: "checkmark" },
    { text: "Друга перевага", icon: "checkmark" },
  ],
  backgroundType: "solid",
  gradientColor1: "#ffffff",
  gradientColor2: "#f3f4f6",
  gradientDirection: "to-right",
  imageUrl: "",
  imagePosition: "center",
  paddingTop: 32,
  paddingRight: 32,
  paddingBottom: 32,
  paddingLeft: 32,
  marginTop: 0,
  marginRight: 0,
  marginBottom: 0,
  marginLeft: 0,
  borderRadius: 12,
  boxShadow: true,
  opacity: 100,
  hoverEffect: true,
  previewSize: "desktop",
}

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [activeTab, setActiveTab] = useState("content")
  const { setDarkMode } = useAppStore()

  useEffect(() => {
    setMounted(true)
    // Add keyboard shortcuts
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "s") {
        e.preventDefault()
        // Save functionality
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        e.preventDefault()
        // Undo functionality
      }
    }

    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, []) // Added empty dependency array

  if (!mounted) {
    return null
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Navbar />
      <InfoBanner />

      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        <div className="flex-1 flex gap-6 p-6 overflow-hidden">
          <ConfigPanel />
          <PreviewPanel />
        </div>
      </div>

      <Footer />
    </div>
  )
}
