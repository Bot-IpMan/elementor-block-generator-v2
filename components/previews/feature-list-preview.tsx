import type { BlockConfig } from "@/app/page"

interface PreviewProps {
  config: BlockConfig
}

export default function FeatureListPreview({ config }: PreviewProps) {
  const getIcon = (icon: string) => {
    const icons: Record<string, string> = {
      checkmark: "✓",
      arrow: "→",
      star: "★",
    }
    return icons[icon] || "•"
  }

  return (
    <div
      style={{
        backgroundColor: config.backgroundColor,
        color: config.textColor,
        padding: `${config.paddingTop}px ${config.paddingRight}px ${config.paddingBottom}px ${config.paddingLeft}px`,
        margin: `${config.marginTop}px ${config.marginRight}px ${config.marginBottom}px ${config.marginLeft}px`,
        borderRadius: `${config.borderRadius}px`,
        boxShadow: config.boxShadow ? "0 4px 12px rgba(0,0,0,0.1)" : "none",
        opacity: config.opacity / 100,
        fontFamily: config.fontFamily,
      }}
      className="w-full"
    >
      <h2
        style={{
          fontSize: `${config.headingSize}px`,
          fontWeight: config.fontWeight === "Regular" ? 400 : config.fontWeight === "Medium" ? 500 : 700,
          marginBottom: "16px",
        }}
      >
        {config.title}
      </h2>

      <p
        style={{
          fontSize: `${config.textSize}px`,
          marginBottom: "24px",
          opacity: 0.8,
        }}
      >
        {config.description}
      </p>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {config.listItems.map((item, idx) => (
          <div
            key={idx}
            style={{
              display: "flex",
              gap: "12px",
              padding: "12px",
              backgroundColor: config.backgroundColor === "#ffffff" ? "#f9fafb" : "rgba(255,255,255,0.05)",
              borderRadius: "8px",
              alignItems: "center",
            }}
          >
            <span
              style={{
                color: config.accentColor,
                fontWeight: "bold",
                fontSize: "20px",
                flexShrink: 0,
              }}
            >
              {getIcon(item.icon)}
            </span>
            <span style={{ fontSize: `${config.textSize}px` }}>{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
