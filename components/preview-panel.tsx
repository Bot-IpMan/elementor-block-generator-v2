"use client"

import { useAppConfiguration, useAppCurrentTemplate, useAppPreviewSettings, useAppActions } from "@/lib/store"
import { Smartphone, Tablet, Monitor, RefreshCw, Maximize2 } from "lucide-react"
import PricingCardPreview from "./previews/pricing-card-preview"

const DEVICE_MODES = [
  { id: "mobile", label: "Мобіль", icon: Smartphone, width: 375 },
  { id: "tablet", label: "Планшет", icon: Tablet, width: 768 },
  { id: "desktop", label: "Комп'ютер", icon: Monitor, width: 1024 },
]

export default function PreviewPanel() {
  const configuration = useAppConfiguration()
  const currentTemplate = useAppCurrentTemplate()
  const previewSettings = useAppPreviewSettings()
  const { setPreviewDevice } = useAppActions()

  const renderPreview = () => {
    switch (currentTemplate) {
      case "pricing-card":
        return <PricingCardPreview config={configuration} />
      default:
        return <PricingCardPreview config={configuration} />
    }
  }

  return (
    <div className="flex-1 flex flex-col gap-4 overflow-hidden bg-card rounded-lg border border-border">
      {/* Preview Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <h3 className="text-sm font-semibold text-foreground">Попередній перегляд</h3>

        <div className="flex items-center gap-2">
          {/* Device Selector */}
          <div className="flex gap-1 bg-muted p-1 rounded-lg">
            {DEVICE_MODES.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setPreviewDevice(id as any)}
                className={`p-2 rounded transition ${
                  previewSettings.device === id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                title={label}
              >
                <Icon size={18} />
              </button>
            ))}
          </div>

          {/* Actions */}
          <button className="p-2 hover:bg-muted rounded transition" title="Оновити">
            <RefreshCw size={18} className="text-muted-foreground" />
          </button>
          <button className="p-2 hover:bg-muted rounded transition" title="На весь екран">
            <Maximize2 size={18} className="text-muted-foreground" />
          </button>
        </div>
      </div>

      {/* Preview Container */}
      <div className="flex-1 overflow-auto bg-muted p-6 flex items-center justify-center">
        <div
          className="bg-white rounded-lg shadow-lg transition-all duration-300"
          style={{
            width: DEVICE_MODES.find((d) => d.id === previewSettings.device)?.width || 1024,
            maxWidth: "100%",
          }}
        >
          {renderPreview()}
        </div>
      </div>

      {/* Preview Stats */}
      <div className="border-t border-border px-4 py-3 grid grid-cols-3 gap-4 text-center text-xs">
        <div>
          <p className="text-muted-foreground">Розмір блоку</p>
          <p className="font-semibold text-foreground">
            {DEVICE_MODES.find((d) => d.id === previewSettings.device)?.width}px
          </p>
        </div>
        <div>
          <p className="text-muted-foreground">Елементів</p>
          <p className="font-semibold text-foreground">8</p>
        </div>
        <div>
          <p className="text-muted-foreground">Код</p>
          <p className="font-semibold text-foreground">3.2 KB</p>
        </div>
      </div>
    </div>
  )
}
