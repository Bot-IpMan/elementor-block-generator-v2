"use client"

import { useAppStore } from "@/lib/store"
import FormField from "../form-field"

const FONT_FAMILIES = ["Inter", "Roboto", "Open Sans", "Playfair Display", "Poppins"]
const COLOR_SCHEMES = [
  { name: "Blue", primary: "#3b82f6", accent: "#1e40af" },
  { name: "Green", primary: "#10b981", accent: "#065f46" },
  { name: "Purple", primary: "#8b5cf6", accent: "#6d28d9" },
  { name: "Red", primary: "#ef4444", accent: "#991b1b" },
  { name: "Orange", primary: "#f97316", accent: "#92400e" },
]

export default function StyleTab() {
  const { configuration, updateStyleConfig } = useAppStore()
  const { style } = configuration

  return (
    <div className="space-y-6">
      {/* Color Scheme */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground">Кольорові схеми</h3>
        <div className="grid grid-cols-5 gap-2">
          {COLOR_SCHEMES.map((scheme) => (
            <button
              key={scheme.name}
              onClick={() => {
                updateStyleConfig({
                  colorScheme: scheme.name,
                  accentColor: scheme.primary,
                  buttonColor: scheme.primary,
                })
              }}
              className="p-3 rounded-lg border-2 border-border hover:border-primary transition"
              title={scheme.name}
            >
              <div className="w-full h-8 rounded" style={{ backgroundColor: scheme.primary }} />
              <p className="text-xs text-foreground mt-1 text-center">{scheme.name}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Colors */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Кольори (Розширено)</h3>

        <FormField label="Фоновий колір">
          <div className="flex gap-2">
            <input
              type="color"
              value={style.backgroundColor}
              onChange={(e) => updateStyleConfig({ backgroundColor: e.target.value })}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={style.backgroundColor}
              onChange={(e) => updateStyleConfig({ backgroundColor: e.target.value })}
              className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
            />
          </div>
        </FormField>

        <FormField label="Колір тексту">
          <div className="flex gap-2">
            <input
              type="color"
              value={style.textColor}
              onChange={(e) => updateStyleConfig({ textColor: e.target.value })}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={style.textColor}
              onChange={(e) => updateStyleConfig({ textColor: e.target.value })}
              className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
            />
          </div>
        </FormField>

        <FormField label="Колір акценту">
          <div className="flex gap-2">
            <input
              type="color"
              value={style.accentColor}
              onChange={(e) => updateStyleConfig({ accentColor: e.target.value })}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={style.accentColor}
              onChange={(e) => updateStyleConfig({ accentColor: e.target.value })}
              className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
            />
          </div>
        </FormField>

        <FormField label="Колір кнопки">
          <div className="flex gap-2">
            <input
              type="color"
              value={style.buttonColor}
              onChange={(e) => updateStyleConfig({ buttonColor: e.target.value })}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={style.buttonColor}
              onChange={(e) => updateStyleConfig({ buttonColor: e.target.value })}
              className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
            />
          </div>
        </FormField>
      </div>

      {/* Typography */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Типографія</h3>

        <FormField label="Гарнітура">
          <select
            value={style.fontFamily}
            onChange={(e) => updateStyleConfig({ fontFamily: e.target.value })}
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          >
            {FONT_FAMILIES.map((font) => (
              <option key={font} value={font}>
                {font}
              </option>
            ))}
          </select>
        </FormField>

        <FormField label={`Розмір заголовка: ${style.headingSize}px`}>
          <input
            type="range"
            min="16"
            max="72"
            value={style.headingSize}
            onChange={(e) => updateStyleConfig({ headingSize: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>

        <FormField label={`Розмір тексту: ${style.bodySize}px`}>
          <input
            type="range"
            min="12"
            max="32"
            value={style.bodySize}
            onChange={(e) => updateStyleConfig({ bodySize: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>

        <FormField label="Товщина заголовка">
          <select
            value={style.fontWeightHeading}
            onChange={(e) => updateStyleConfig({ fontWeightHeading: Number.parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          >
            <option value="400">Regular</option>
            <option value="500">Medium</option>
            <option value="600">Semibold</option>
            <option value="700">Bold</option>
          </select>
        </FormField>
      </div>

      {/* Border & Radius */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Рамка та скруглення</h3>

        <FormField label={`Скруглення кутів: ${style.borderRadius}px`}>
          <input
            type="range"
            min="0"
            max="32"
            value={style.borderRadius}
            onChange={(e) => updateStyleConfig({ borderRadius: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>

        <FormField label={`Товщина рамки: ${style.borderWidth}px`}>
          <input
            type="range"
            min="0"
            max="10"
            value={style.borderWidth}
            onChange={(e) => updateStyleConfig({ borderWidth: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>

        <FormField label="Колір рамки">
          <div className="flex gap-2">
            <input
              type="color"
              value={style.borderColor}
              onChange={(e) => updateStyleConfig({ borderColor: e.target.value })}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={style.borderColor}
              onChange={(e) => updateStyleConfig({ borderColor: e.target.value })}
              className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
            />
          </div>
        </FormField>
      </div>

      {/* Opacity */}
      <div className="space-y-4 border-t border-border pt-4">
        <FormField label={`Прозорість: ${style.opacity}%`}>
          <input
            type="range"
            min="0"
            max="100"
            value={style.opacity}
            onChange={(e) => updateStyleConfig({ opacity: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>
      </div>
    </div>
  )
}
