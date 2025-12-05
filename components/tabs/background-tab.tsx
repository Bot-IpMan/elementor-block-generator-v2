"use client"

import { useAppStore } from "@/lib/store"
import FormField from "../form-field"

export default function BackgroundTab() {
  const { configuration, updateBackgroundConfig } = useAppStore()
  const { background } = configuration

  return (
    <div className="space-y-6">
      {/* Background Type Selector */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-foreground">Тип фону</h3>
        <div className="grid grid-cols-3 gap-2">
          {(["solid", "gradient", "image"] as const).map((type) => (
            <button
              key={type}
              onClick={() => updateBackgroundConfig({ type })}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                background.type === type
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {type === "solid" ? "Однотонний" : type === "gradient" ? "Градієнт" : "Зображення"}
            </button>
          ))}
        </div>
      </div>

      {/* Solid Background */}
      {background.type === "solid" && (
        <div className="space-y-4 border-t border-border pt-4">
          <FormField label="Колір фону">
            <div className="flex gap-2">
              <input
                type="color"
                value={background.solidColor}
                onChange={(e) => updateBackgroundConfig({ solidColor: e.target.value })}
                className="w-12 h-10 rounded cursor-pointer"
              />
              <input
                type="text"
                value={background.solidColor}
                onChange={(e) => updateBackgroundConfig({ solidColor: e.target.value })}
                className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
              />
            </div>
          </FormField>
        </div>
      )}

      {/* Gradient Background */}
      {background.type === "gradient" && (
        <div className="space-y-4 border-t border-border pt-4">
          <div className="space-y-3">
            <h3 className="text-sm font-semibold text-foreground">Кольори градієнту</h3>

            {background.gradientColors.map((stop, index) => (
              <div key={index} className="flex gap-2 items-center">
                <input
                  type="color"
                  value={stop.color}
                  onChange={(e) => {
                    const newColors = [...background.gradientColors]
                    newColors[index].color = e.target.value
                    updateBackgroundConfig({ gradientColors: newColors })
                  }}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={stop.color}
                  onChange={(e) => {
                    const newColors = [...background.gradientColors]
                    newColors[index].color = e.target.value
                    updateBackgroundConfig({ gradientColors: newColors })
                  }}
                  className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
                />
                <span className="text-xs text-muted-foreground">{stop.position}%</span>
              </div>
            ))}
          </div>

          <FormField label={`Кут градієнту: ${background.gradientAngle}°`}>
            <input
              type="range"
              min="0"
              max="360"
              value={background.gradientAngle}
              onChange={(e) => updateBackgroundConfig({ gradientAngle: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>

          <FormField label="Тип градієнту">
            <select
              value={background.gradientType}
              onChange={(e) => updateBackgroundConfig({ gradientType: e.target.value as any })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            >
              <option value="linear">Лінійний</option>
              <option value="radial">Радіальний</option>
            </select>
          </FormField>
        </div>
      )}

      {/* Image Background */}
      {background.type === "image" && (
        <div className="space-y-4 border-t border-border pt-4">
          <FormField label="URL зображення">
            <input
              type="text"
              value={background.imageUrl || ""}
              onChange={(e) => updateBackgroundConfig({ imageUrl: e.target.value })}
              placeholder="https://example.com/image.jpg"
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>

          <FormField label="Позиціонування">
            <select
              value={background.imagePosition}
              onChange={(e) => updateBackgroundConfig({ imagePosition: e.target.value })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            >
              <option value="center">По центру</option>
              <option value="top">Вгорі</option>
              <option value="bottom">Внизу</option>
              <option value="left">Зліва</option>
              <option value="right">Справа</option>
            </select>
          </FormField>

          <FormField label="Повторення">
            <select
              value={background.imageRepeat}
              onChange={(e) => updateBackgroundConfig({ imageRepeat: e.target.value })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            >
              <option value="no-repeat">Без повторення</option>
              <option value="repeat">Повторити</option>
              <option value="repeat-x">По горизонталі</option>
              <option value="repeat-y">По вертикалі</option>
            </select>
          </FormField>

          <FormField label="Розмір">
            <select
              value={background.imageSize}
              onChange={(e) => updateBackgroundConfig({ imageSize: e.target.value })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            >
              <option value="cover">Заповнити</option>
              <option value="contain">Вмістити</option>
              <option value="auto">Авто</option>
            </select>
          </FormField>
        </div>
      )}

      {/* Overlay */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Накладка</h3>

        <FormField label="Колір накладки">
          <div className="flex gap-2">
            <input
              type="color"
              value={background.overlayColor || "#000000"}
              onChange={(e) => updateBackgroundConfig({ overlayColor: e.target.value })}
              className="w-12 h-10 rounded cursor-pointer"
            />
            <input
              type="text"
              value={background.overlayColor || "#000000"}
              onChange={(e) => updateBackgroundConfig({ overlayColor: e.target.value })}
              className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
            />
          </div>
        </FormField>

        <FormField label={`Непрозорість накладки: ${background.overlayOpacity}%`}>
          <input
            type="range"
            min="0"
            max="100"
            value={background.overlayOpacity}
            onChange={(e) => updateBackgroundConfig({ overlayOpacity: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>
      </div>
    </div>
  )
}
