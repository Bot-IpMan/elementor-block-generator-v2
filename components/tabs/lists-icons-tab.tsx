"use client"

import { useAppStore } from "@/lib/store"
import FormField from "../form-field"
import { Plus, Trash2, GripVertical } from "lucide-react"

const ICON_OPTIONS = ["check", "star", "heart", "circle", "square", "triangle", "arrow-right", "play"]

export default function ListsIconsTab() {
  const { configuration, updateListsConfig } = useAppStore()
  const { lists } = configuration

  const handleAddItem = () => {
    const newItem = {
      id: Date.now().toString(),
      text: "Новий пункт",
      icon: "check",
      iconColor: "#10b981",
    }
    updateListsConfig({
      items: [...lists.items, newItem],
    })
  }

  const handleRemoveItem = (id: string) => {
    updateListsConfig({
      items: lists.items.filter((item) => item.id !== id),
    })
  }

  const handleUpdateItem = (id: string, updates: any) => {
    updateListsConfig({
      items: lists.items.map((item) => (item.id === id ? { ...item, ...updates } : item)),
    })
  }

  return (
    <div className="space-y-6">
      {/* List Items */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-foreground">Пункти списку</h3>
          <button
            onClick={handleAddItem}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-primary text-primary-foreground rounded hover:bg-accent transition"
          >
            <Plus size={14} />
            Додати
          </button>
        </div>

        <div className="space-y-2">
          {lists.items.map((item) => (
            <div key={item.id} className="bg-muted p-3 rounded-lg space-y-2">
              <div className="flex items-start gap-2">
                <GripVertical size={16} className="text-muted-foreground mt-2" />
                <div className="flex-1 space-y-2">
                  <input
                    type="text"
                    value={item.text}
                    onChange={(e) => handleUpdateItem(item.id, { text: e.target.value })}
                    className="w-full px-2 py-1 border border-border bg-background text-foreground rounded text-sm"
                    placeholder="Текст пункту"
                  />

                  <div className="flex gap-2">
                    <select
                      value={item.icon}
                      onChange={(e) => handleUpdateItem(item.id, { icon: e.target.value })}
                      className="flex-1 px-2 py-1 border border-border bg-background text-foreground rounded text-sm"
                    >
                      {ICON_OPTIONS.map((icon) => (
                        <option key={icon} value={icon}>
                          {icon}
                        </option>
                      ))}
                    </select>

                    <div className="flex gap-1">
                      <input
                        type="color"
                        value={item.iconColor}
                        onChange={(e) => handleUpdateItem(item.id, { iconColor: e.target.value })}
                        className="w-8 h-8 rounded cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  className="p-1 text-destructive hover:bg-destructive/10 rounded transition"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* List Configuration */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Налаштування списку</h3>

        <FormField label="Макет">
          <select
            value={lists.layout}
            onChange={(e) => updateListsConfig({ layout: e.target.value as any })}
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          >
            <option value="vertical">Вертикальний</option>
            <option value="horizontal">Горизонтальний</option>
          </select>
        </FormField>

        <FormField label={`Інтервал: ${lists.spacing}px`}>
          <input
            type="range"
            min="4"
            max="32"
            value={lists.spacing}
            onChange={(e) => updateListsConfig({ spacing: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>

        <FormField label="Вирівнювання">
          <select
            value={lists.alignment}
            onChange={(e) => updateListsConfig({ alignment: e.target.value as any })}
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          >
            <option value="left">Зліва</option>
            <option value="center">По центру</option>
            <option value="right">Справа</option>
          </select>
        </FormField>
      </div>
    </div>
  )
}
