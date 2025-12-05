"use client"

import type { BlockConfig } from "@/app/page"
import { useState } from "react"

interface PreviewProps {
  config: BlockConfig
}

export default function FAQPreview({ config }: PreviewProps) {
  const [openIndex, setOpenIndex] = useState<number>(0)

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
          marginBottom: "20px",
        }}
      >
        {config.title}
      </h2>

      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {config.listItems.map((item, idx) => (
          <div
            key={idx}
            style={{
              border: `2px solid ${config.accentColor}`,
              borderRadius: "8px",
              overflow: "hidden",
            }}
          >
            <button
              onClick={() => setOpenIndex(openIndex === idx ? -1 : idx)}
              style={{
                width: "100%",
                padding: "16px",
                backgroundColor: openIndex === idx ? config.accentColor : "transparent",
                color: openIndex === idx ? "white" : config.textColor,
                textAlign: "left",
                border: "none",
                cursor: "pointer",
                fontSize: `${config.textSize}px`,
                fontWeight: "bold",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                transition: "all 0.3s ease",
              }}
            >
              {item.text}
              <span style={{ fontSize: "18px" }}>{openIndex === idx ? "−" : "+"}</span>
            </button>
            {openIndex === idx && (
              <div
                style={{
                  padding: "16px",
                  backgroundColor: config.backgroundColor === "#ffffff" ? "#f9fafb" : "rgba(255,255,255,0.05)",
                  color: config.textColor,
                  fontSize: `${config.textSize}px`,
                }}
              >
                {config.description}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
