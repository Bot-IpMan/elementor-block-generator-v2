"use client"

import type { BlockConfig } from "@/app/page"

const ICONS = ["checkmark", "arrow", "star"]

interface ListsTabProps {
  config: BlockConfig
  setConfig: (config: BlockConfig) => void
}

export default function ListsTab({ config, setConfig }: ListsTabProps) {
  const addItem = () => {
    setConfig({
      ...config,
      listItems: [...config.listItems, { text: "", icon: "checkmark" }],
    })
  }

  const removeItem = (index: number) => {
    setConfig({
      ...config,
      listItems: config.listItems.filter((_, i) => i !== index),
    })
  }

  const updateItem = (index: number, field: string, value: string) => {
    const items = [...config.listItems]
    items[index] = { ...items[index], [field]: value }
    setConfig({ ...config, listItems: items })
  }

  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <h3 className="font-semibold text-foreground text-sm mb-3">Пункти списку</h3>

        <div className="space-y-3">
          {config.listItems.map((item, idx) => (
            <div key={idx} className="flex gap-2 items-start">
              <input
                type="text"
                value={item.text}
                onChange={(e) => updateItem(idx, "text", e.target.value)}
                placeholder="Текст пункту"
                className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
              />
              <select
                value={item.icon}
                onChange={(e) => updateItem(idx, "icon", e.target.value)}
                className="px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
              >
                {ICONS.map((icon) => (
                  <option key={icon} value={icon}>
                    {icon}
                  </option>
                ))}
              </select>
              <button
                onClick={() => removeItem(idx)}
                className="px-3 py-2 text-sm bg-destructive text-destructive-foreground rounded-md hover:opacity-90 transition"
              >
                Видалити
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addItem}
          className="w-full mt-3 px-3 py-2 text-sm bg-primary text-primary-foreground rounded-md hover:bg-accent transition"
        >
          Додати пункт
        </button>

        <p className="text-xs text-muted-foreground mt-3">Ці пункти будуть відображені у вигляді списку в блоці.</p>
      </div>
    </div>
  )
}
