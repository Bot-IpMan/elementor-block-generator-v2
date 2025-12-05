"use client"

import { useAppStore } from "@/lib/store"
import FormField from "../form-field"

export default function SpacingEffectsTab() {
  const { configuration, updateSpacingConfig, updateEffectsConfig } = useAppStore()
  const { spacing, effects } = configuration

  return (
    <div className="space-y-6">
      {/* Padding */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground">Внутрішні відступи (Padding)</h3>

        <div className="grid grid-cols-2 gap-3">
          <FormField label={`Вгорі: ${spacing.paddingTop}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.paddingTop}
              onChange={(e) => updateSpacingConfig({ paddingTop: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>

          <FormField label={`Внизу: ${spacing.paddingBottom}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.paddingBottom}
              onChange={(e) => updateSpacingConfig({ paddingBottom: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>

          <FormField label={`Зліва: ${spacing.paddingLeft}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.paddingLeft}
              onChange={(e) => updateSpacingConfig({ paddingLeft: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>

          <FormField label={`Справа: ${spacing.paddingRight}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.paddingRight}
              onChange={(e) => updateSpacingConfig({ paddingRight: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>
        </div>
      </div>

      {/* Margin */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Зовнішні відступи (Margin)</h3>

        <div className="grid grid-cols-2 gap-3">
          <FormField label={`Вгорі: ${spacing.marginTop}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.marginTop}
              onChange={(e) => updateSpacingConfig({ marginTop: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>

          <FormField label={`Внизу: ${spacing.marginBottom}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.marginBottom}
              onChange={(e) => updateSpacingConfig({ marginBottom: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>

          <FormField label={`Зліва: ${spacing.marginLeft}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.marginLeft}
              onChange={(e) => updateSpacingConfig({ marginLeft: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>

          <FormField label={`Справа: ${spacing.marginRight}px`}>
            <input
              type="range"
              min="0"
              max="64"
              value={spacing.marginRight}
              onChange={(e) => updateSpacingConfig({ marginRight: Number.parseInt(e.target.value) })}
              className="w-full"
            />
          </FormField>
        </div>
      </div>

      {/* Effects */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Ефекти</h3>

        <FormField label={`Масштаб при наведенні: ${(effects.hoverScale * 100).toFixed(0)}%`}>
          <input
            type="range"
            min="100"
            max="120"
            value={effects.hoverScale * 100}
            onChange={(e) => updateEffectsConfig({ hoverScale: Number.parseInt(e.target.value) / 100 })}
            className="w-full"
          />
        </FormField>

        <FormField label={`Обертання при наведенні: ${effects.hoverRotate}°`}>
          <input
            type="range"
            min="-10"
            max="10"
            value={effects.hoverRotate}
            onChange={(e) => updateEffectsConfig({ hoverRotate: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>

        <FormField label={`Тривалість переходу: ${effects.transitionDuration}ms`}>
          <input
            type="range"
            min="100"
            max="1000"
            step="100"
            value={effects.transitionDuration}
            onChange={(e) => updateEffectsConfig({ transitionDuration: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>
      </div>
    </div>
  )
}
