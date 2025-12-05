"use client"

import type { BlockConfig } from "@/app/page"

interface PreviewProps {
  config: BlockConfig
}

export default function CTAPreview({ config }: PreviewProps) {
  return (
    <div
      style={{
        backgroundColor: config.accentColor,
        color: "white",
        padding: `${config.paddingTop}px ${config.paddingRight}px ${config.paddingBottom}px ${config.paddingLeft}px`,
        margin: `${config.marginTop}px ${config.marginRight}px ${config.marginBottom}px ${config.marginLeft}px`,
        borderRadius: `${config.borderRadius}px`,
        boxShadow: config.boxShadow ? "0 4px 12px rgba(0,0,0,0.2)" : "none",
        opacity: config.opacity / 100,
        fontFamily: config.fontFamily,
        textAlign: "center",
      }}
      className="w-full"
    >
      <h2
        style={{
          fontSize: `${config.headingSize}px`,
          fontWeight: config.fontWeight === "Regular" ? 400 : config.fontWeight === "Medium" ? 500 : 700,
          marginBottom: "12px",
        }}
      >
        {config.title}
      </h2>

      <p
        style={{
          fontSize: `${config.textSize}px`,
          marginBottom: "20px",
          opacity: 0.95,
        }}
      >
        {config.description}
      </p>

      <button
        style={{
          backgroundColor: "white",
          color: config.accentColor,
          padding: "12px 32px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: `${config.textSize}px`,
          fontWeight: "bold",
          transition: config.hoverEffect ? "all 0.3s ease" : "none",
        }}
        onMouseEnter={(e) => {
          if (config.hoverEffect) {
            ;(e.currentTarget as HTMLButtonElement).style.transform = "translateY(-2px)"
          }
        }}
        onMouseLeave={(e) => {
          if (config.hoverEffect) {
            ;(e.currentTarget as HTMLButtonElement).style.transform = "translateY(0)"
          }
        }}
      >
        {config.buttonText}
      </button>
    </div>
  )
}
