"use client"

import type { BlockConfig } from "@/app/page"

interface PreviewProps {
  config: BlockConfig
}

export default function HeroPreview({ config }: PreviewProps) {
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
        textAlign: "center",
        minHeight: "300px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
      className="w-full"
    >
      <h1
        style={{
          fontSize: `${config.headingSize * 1.5}px`,
          fontWeight: 700,
          marginBottom: "16px",
        }}
      >
        {config.title}
      </h1>

      <p
        style={{
          fontSize: `${config.textSize * 1.2}px`,
          marginBottom: "32px",
          opacity: 0.9,
          maxWidth: "600px",
        }}
      >
        {config.description}
      </p>

      <button
        style={{
          backgroundColor: config.buttonColor,
          color: "white",
          padding: "16px 40px",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          fontSize: `${config.textSize}px`,
          fontWeight: "bold",
          transition: config.hoverEffect ? "all 0.3s ease" : "none",
        }}
        onMouseEnter={(e) => {
          if (config.hoverEffect) {
            ;(e.currentTarget as HTMLButtonElement).style.transform = "scale(1.05)"
          }
        }}
        onMouseLeave={(e) => {
          if (config.hoverEffect) {
            ;(e.currentTarget as HTMLButtonElement).style.transform = "scale(1)"
          }
        }}
      >
        {config.buttonText}
      </button>
    </div>
  )
}
