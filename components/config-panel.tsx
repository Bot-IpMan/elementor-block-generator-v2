"use client"
import ContentTab from "./tabs/content-tab"
import StyleTab from "./tabs/style-tab"
import ListsIconsTab from "./tabs/lists-icons-tab"
import BackgroundTab from "./tabs/background-tab"
import SpacingEffectsTab from "./tabs/spacing-effects-tab"
import CodeTab from "./tabs/code-tab"
import { useState } from "react"

const TABS = [
  { id: "content", label: "Контент" },
  { id: "style", label: "Стиль" },
  { id: "lists", label: "Списки та іконки" },
  { id: "background", label: "Фон" },
  { id: "spacing", label: "Відступи та ефекти" },
  { id: "code", label: "Код" },
]

export default function ConfigPanel() {
  const [activeTab, setActiveTab] = useState("content")

  return (
    <div className="w-96 flex flex-col gap-4 overflow-hidden bg-card rounded-lg border border-border">
      {/* Tab Navigation */}
      <div className="flex gap-2 overflow-x-auto px-4 pt-4 pb-2 border-b border-border">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-3 py-2 text-sm font-medium whitespace-nowrap rounded-md transition relative ${
              activeTab === tab.id
                ? "text-primary-foreground bg-primary"
                : "text-foreground hover:text-primary hover:bg-muted"
            }`}
          >
            {tab.label}
            {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary rounded-t-md" />}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto px-4 pb-4 transition-all duration-200">
        <div key={activeTab} className="opacity-100 animate-in fade-in duration-200">
          {activeTab === "content" && <ContentTab />}
          {activeTab === "style" && <StyleTab />}
          {activeTab === "lists" && <ListsIconsTab />}
          {activeTab === "background" && <BackgroundTab />}
          {activeTab === "spacing" && <SpacingEffectsTab />}
          {activeTab === "code" && <CodeTab />}
        </div>
      </div>
    </div>
  )
}
