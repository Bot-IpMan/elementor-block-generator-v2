"use client"

import type { BlockConfig } from "@/app/page"
import FormField from "../form-field"

interface PaddingTabProps {
  config: BlockConfig
  setConfig: (config: BlockConfig) => void
}

export default function PaddingTab({ config, setConfig }: PaddingTabProps) {
  return (
    <div className="space-y-4">
      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <h3 className="font-semibold text-foreground text-sm mb-3">Внутрішні відступи</h3>
        <div className="grid grid-cols-2 gap-2">
          <FormField label="Верх (px)">
            <input
              type="number"
              value={config.paddingTop}
              onChange={(e) => setConfig({ ...config, paddingTop: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
          <FormField label="Право (px)">
            <input
              type="number"
              value={config.paddingRight}
              onChange={(e) => setConfig({ ...config, paddingRight: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
          <FormField label="Низ (px)">
            <input
              type="number"
              value={config.paddingBottom}
              onChange={(e) => setConfig({ ...config, paddingBottom: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
          <FormField label="Ліво (px)">
            <input
              type="number"
              value={config.paddingLeft}
              onChange={(e) => setConfig({ ...config, paddingLeft: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <h3 className="font-semibold text-foreground text-sm mb-3">Зовнішні відступи</h3>
        <div className="grid grid-cols-2 gap-2">
          <FormField label="Верх (px)">
            <input
              type="number"
              value={config.marginTop}
              onChange={(e) => setConfig({ ...config, marginTop: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
          <FormField label="Право (px)">
            <input
              type="number"
              value={config.marginRight}
              onChange={(e) => setConfig({ ...config, marginRight: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
          <FormField label="Низ (px)">
            <input
              type="number"
              value={config.marginBottom}
              onChange={(e) => setConfig({ ...config, marginBottom: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
          <FormField label="Ліво (px)">
            <input
              type="number"
              value={config.marginLeft}
              onChange={(e) => setConfig({ ...config, marginLeft: Number.parseInt(e.target.value) })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <h3 className="font-semibold text-foreground text-sm mb-3">Радіус кутів</h3>
        <FormField label={`Заокруглення: ${config.borderRadius}px`}>
          <input
            type="range"
            min="0"
            max="32"
            value={config.borderRadius}
            onChange={(e) => setConfig({ ...config, borderRadius: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>
      </div>

      <div className="bg-card border border-border rounded-lg p-4 space-y-3">
        <h3 className="font-semibold text-foreground text-sm mb-3">Ефекти</h3>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={config.boxShadow}
            onChange={(e) => setConfig({ ...config, boxShadow: e.target.checked })}
            className="w-4 h-4"
          />
          <label className="text-sm text-foreground">Тінь блоку</label>
        </div>
        <FormField label={`Прозорість: ${config.opacity}%`}>
          <input
            type="range"
            min="0"
            max="100"
            value={config.opacity}
            onChange={(e) => setConfig({ ...config, opacity: Number.parseInt(e.target.value) })}
            className="w-full"
          />
        </FormField>
        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={config.hoverEffect}
            onChange={(e) => setConfig({ ...config, hoverEffect: e.target.checked })}
            className="w-4 h-4"
          />
          <label className="text-sm text-foreground">Плавний ховер-ефект для кнопки</label>
        </div>
      </div>
    </div>
  )
}
