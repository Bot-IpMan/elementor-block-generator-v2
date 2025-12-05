"use client"

import type { BlockConfiguration } from "@/lib/types"

interface PreviewProps {
  config: BlockConfiguration
}

export default function PricingCardPreview({ config }: PreviewProps) {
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
        backgroundColor: config.background.solidColor,
        color: config.style.textColor,
        padding: `${config.spacing.paddingTop}px ${config.spacing.paddingRight}px ${config.spacing.paddingBottom}px ${config.spacing.paddingLeft}px`,
        margin: `${config.spacing.marginTop}px ${config.spacing.marginRight}px ${config.spacing.marginBottom}px ${config.spacing.marginLeft}px`,
        borderRadius: `${config.style.borderRadius}px`,
        boxShadow: config.effects.boxShadow
          ? `${config.effects.boxShadow.x}px ${config.effects.boxShadow.y}px ${config.effects.boxShadow.blur}px ${config.effects.boxShadow.spread}px ${config.effects.boxShadow.color}`
          : "none",
        opacity: config.style.opacity / 100,
        fontFamily: config.style.fontFamily,
      }}
      className="w-full"
    >
      {config.content.showBadge && config.content.badgeText && (
        <div
          style={{
            backgroundColor: config.content.badgeColor,
            color: "white",
            display: "inline-block",
            padding: "4px 12px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: "bold",
            marginBottom: "16px",
          }}
        >
          {config.content.badgeText}
        </div>
      )}

      <h2
        style={{
          fontSize: `${config.style.headingSize}px`,
          fontWeight: config.style.fontWeightHeading,
          marginBottom: "8px",
        }}
      >
        {config.content.title}
      </h2>

      <p
        style={{
          fontSize: `${config.style.bodySize}px`,
          marginBottom: "16px",
          opacity: 0.8,
        }}
      >
        {config.content.description}
      </p>

      <div
        style={{
          fontSize: `${config.style.headingSize * 0.6}px`,
          fontWeight: "bold",
          marginBottom: "16px",
          color: config.style.accentColor,
        }}
      >
        {config.content.currency}
        {config.content.price}
        <span style={{ fontSize: `${config.style.bodySize}px` }}>{config.content.period}</span>
      </div>

      <div style={{ marginBottom: "16px" }}>
        {config.lists.items.map((item) => (
          <div
            key={item.id}
            style={{
              display: "flex",
              gap: "8px",
              marginBottom: `${config.lists.spacing}px`,
              justifyContent:
                config.lists.alignment === "center"
                  ? "center"
                  : config.lists.alignment === "right"
                    ? "flex-end"
                    : "flex-start",
            }}
          >
            <span style={{ color: item.iconColor, fontWeight: "bold" }}>{getIcon(item.icon)}</span>
            <span>{item.text}</span>
          </div>
        ))}
      </div>

      <button
        style={{
          backgroundColor: config.style.buttonColor,
          color: "white",
          padding: "12px 24px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          width: "100%",
          fontSize: `${config.style.bodySize}px`,
          fontWeight: "bold",
          transition: `all ${config.effects.transitionDuration}ms ease`,
          transform: `scale(1)`,
        }}
        onMouseEnter={(e) => {
          if (config.effects.hoverScale) {
            ;(e.currentTarget as HTMLButtonElement).style.transform = `scale(${1 + config.effects.hoverScale / 100})`
          }
        }}
        onMouseLeave={(e) => {
          ;(e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"
        }}
      >
        {config.content.buttonText}
      </button>
    </div>
  )
}
