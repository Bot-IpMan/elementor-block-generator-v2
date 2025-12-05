"use client"

import { Save, Download, History, Search } from "lucide-react"
import { useAppStore } from "@/lib/store"
import { useState } from "react"
import type { TemplateType } from "@/lib/types"

const TEMPLATE_CATEGORIES = {
  Популярні: [
    { id: "pricing-card", label: "Pricing Card" },
    { id: "feature-list", label: "Feature List" },
    { id: "hero-section", label: "Hero Section" },
  ] as const,
  Спеціальні: [
    { id: "cta-block", label: "CTA Блок" },
    { id: "faq-block", label: "FAQ Блок" },
    { id: "testimonials", label: "Testimonials" },
    { id: "team-cards", label: "Team Cards" },
  ] as const,
}

export default function Sidebar() {
  const { currentTemplate, setTemplate } = useAppStore()
  const [searchTerm, setSearchTerm] = useState("")

  const filteredCategories = Object.entries(TEMPLATE_CATEGORIES).reduce(
    (acc, [category, templates]) => {
      const filtered = templates.filter((t) => t.label.toLowerCase().includes(searchTerm.toLowerCase()))
      if (filtered.length > 0) {
        acc[category] = filtered
      }
      return acc
    },
    {} as typeof TEMPLATE_CATEGORIES,
  )

  return (
    <aside className="w-64 bg-card border-r border-border overflow-y-auto flex flex-col">
      <div className="p-6">
        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" size={16} />
          <input
            type="text"
            placeholder="Пошук шаблонів..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Template Categories */}
        <div className="space-y-6">
          {Object.entries(filteredCategories).map(([category, templates]) => (
            <div key={category}>
              <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">{category}</h3>
              <div className="space-y-2">
                {templates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => setTemplate(template.id as TemplateType)}
                    className={`w-full text-left px-3 py-2 rounded-lg transition text-sm font-medium ${
                      currentTemplate === template.id
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    {template.label}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="border-t border-border mt-auto p-6 space-y-2">
        <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-3">Швидкі дії</h3>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition">
          <Save size={16} />
          Зберегти
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition">
          <Download size={16} />
          Експорт
        </button>
        <button className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium text-foreground hover:bg-muted transition">
          <History size={16} />
          Історія
        </button>
      </div>
    </aside>
  )
}
