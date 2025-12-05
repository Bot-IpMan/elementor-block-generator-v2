"use client"

import { useAppActions, useAppConfiguration } from "@/lib/store"
import FormField from "../form-field"

export default function ContentTab() {
  const { updateContentConfig } = useAppActions()
  const configuration = useAppConfiguration()
  const content = configuration.content

  return (
    <div className="space-y-6">
      {/* Basic Information */}
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-foreground flex items-center gap-2">Основна інформація</h3>

        <FormField label="Заголовок блоку" description="Основний текст блоку">
          <div className="space-y-2">
            <input
              type="text"
              value={content.title}
              onChange={(e) => updateContentConfig({ title: e.target.value })}
              placeholder="введіть заголовок..."
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="text-xs text-muted-foreground">{content.title.length}/100</p>
          </div>
        </FormField>

        <FormField label="Опис" description="Додатковий текст з деталями">
          <textarea
            value={content.description}
            onChange={(e) => updateContentConfig({ description: e.target.value })}
            placeholder="введіть опис..."
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm h-24 resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
          />
        </FormField>
      </div>

      {/* Pricing Information */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Цінова інформація</h3>

        <div className="grid grid-cols-2 gap-3">
          <FormField label="Ціна">
            <input
              type="text"
              value={content.price || ""}
              onChange={(e) => updateContentConfig({ price: e.target.value })}
              placeholder="99"
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>

          <FormField label="Валюта">
            <select
              value={content.currency || "$"}
              onChange={(e) => updateContentConfig({ currency: e.target.value })}
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            >
              <option value="$">$ USD</option>
              <option value="€">€ EUR</option>
              <option value="₴">₴ UAH</option>
              <option value="£">£ GBP</option>
            </select>
          </FormField>
        </div>

        <FormField label="Період оплати">
          <input
            type="text"
            value={content.period || ""}
            onChange={(e) => updateContentConfig({ period: e.target.value })}
            placeholder="/місяць"
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          />
        </FormField>

        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <input
            type="checkbox"
            id="showDiscount"
            checked={content.showDiscount || false}
            onChange={(e) => updateContentConfig({ showDiscount: e.target.checked })}
            className="w-4 h-4 rounded"
          />
          <label htmlFor="showDiscount" className="text-sm text-foreground cursor-pointer flex-1">
            Показувати знижку
          </label>
        </div>

        {content.showDiscount && (
          <FormField label="Розмір знижки (%)">
            <input
              type="number"
              value={content.discountPercent || 0}
              onChange={(e) => updateContentConfig({ discountPercent: Number.parseInt(e.target.value) })}
              min="0"
              max="100"
              className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
            />
          </FormField>
        )}
      </div>

      {/* Button Configuration */}
      <div className="space-y-4 border-t border-border pt-4">
        <h3 className="text-sm font-semibold text-foreground">Кнопка</h3>

        <FormField label="Текст кнопки">
          <input
            type="text"
            value={content.buttonText}
            onChange={(e) => updateContentConfig({ buttonText: e.target.value })}
            placeholder="Придбати"
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          />
        </FormField>

        <FormField label="Стиль кнопки">
          <select
            value={content.buttonStyle}
            onChange={(e) => updateContentConfig({ buttonStyle: e.target.value as any })}
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          >
            <option value="primary">Primary</option>
            <option value="secondary">Secondary</option>
            <option value="outline">Outline</option>
          </select>
        </FormField>

        <FormField label="URL посилання">
          <input
            type="text"
            value={content.buttonUrl}
            onChange={(e) => updateContentConfig({ buttonUrl: e.target.value })}
            placeholder="https://example.com"
            className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
          />
        </FormField>
      </div>

      {/* Badge Configuration */}
      <div className="space-y-4 border-t border-border pt-4">
        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg">
          <input
            type="checkbox"
            id="showBadge"
            checked={content.showBadge}
            onChange={(e) => updateContentConfig({ showBadge: e.target.checked })}
            className="w-4 h-4 rounded"
          />
          <label htmlFor="showBadge" className="text-sm text-foreground cursor-pointer flex-1">
            Показувати бейдж
          </label>
        </div>

        {content.showBadge && (
          <>
            <FormField label="Текст бейджа">
              <input
                type="text"
                value={content.badgeText}
                onChange={(e) => updateContentConfig({ badgeText: e.target.value })}
                placeholder="Найпопулярніший"
                className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
              />
            </FormField>

            <FormField label="Колір бейджа">
              <div className="flex gap-2">
                <input
                  type="color"
                  value={content.badgeColor}
                  onChange={(e) => updateContentConfig({ badgeColor: e.target.value })}
                  className="w-12 h-10 rounded cursor-pointer"
                />
                <input
                  type="text"
                  value={content.badgeColor}
                  onChange={(e) => updateContentConfig({ badgeColor: e.target.value })}
                  className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm font-mono"
                />
              </div>
            </FormField>

            <FormField label="Позиція бейджа">
              <select
                value={content.badgePosition}
                onChange={(e) => updateContentConfig({ badgePosition: e.target.value as any })}
                className="w-full px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
              >
                <option value="top-left">Зліва вгорі</option>
                <option value="top-right">Справа вгорі</option>
              </select>
            </FormField>
          </>
        )}
      </div>
    </div>
  )
}
