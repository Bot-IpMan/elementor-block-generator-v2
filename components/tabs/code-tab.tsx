"use client"

import { useAppStore } from "@/lib/store"
import { Copy, Download, Minimize2 } from "lucide-react"
import { useState } from "react"

export default function CodeTab() {
  const { configuration } = useAppStore()
  const [showMinified, setShowMinified] = useState(false)
  const [activeCodeView, setActiveCodeView] = useState<"html" | "css" | "both">("both")

  const generateHTML = () => {
    const { content, style, spacing } = configuration
    return `<div class="elementor-block">
  ${
    content.showBadge
      ? `<span class="badge" style="background-color: ${content.badgeColor}; position: ${content.badgePosition};">
    ${content.badgeText}
  </span>`
      : ""
  }
  
  <h2 class="block-title">
    ${content.title}
  </h2>
  
  <p class="block-description">
    ${content.description}
  </p>
  
  ${
    content.price
      ? `<div class="price-section">
    <span class="currency">${content.currency}</span>
    <span class="price">${content.price}</span>
    <span class="period">${content.period}</span>
    ${content.showDiscount ? `<span class="discount">-${content.discountPercent}%</span>` : ""}
  </div>`
      : ""
  }
  
  <button class="btn btn-${content.buttonStyle}">
    ${content.buttonText}
  </button>
</div>`
  }

  const generateCSS = () => {
    const { content, style, spacing, effects, background } = configuration
    const bgStyle =
      background.type === "gradient"
        ? `background: linear-gradient(${background.gradientAngle}deg, ${background.gradientColors[0].color}, ${background.gradientColors[1]?.color || background.gradientColors[0].color});`
        : background.type === "image"
          ? `background-image: url('${background.imageUrl}'); background-position: ${background.imagePosition}; background-repeat: ${background.imageRepeat}; background-size: ${background.imageSize};`
          : `background-color: ${background.solidColor};`

    return `.elementor-block {
  ${bgStyle}
  color: ${style.textColor};
  padding: ${spacing.paddingTop}px ${spacing.paddingRight}px ${spacing.paddingBottom}px ${spacing.paddingLeft}px;
  margin: ${spacing.marginTop}px ${spacing.marginRight}px ${spacing.marginBottom}px ${spacing.marginLeft}px;
  border-radius: ${style.borderRadius}px;
  ${style.borderWidth > 0 ? `border: ${style.borderWidth}px ${style.borderStyle} ${style.borderColor};` : ""}
  opacity: ${style.opacity / 100};
  font-family: '${style.fontFamily}', sans-serif;
  transition: all ${effects.transitionDuration}ms ease;
}

.elementor-block:hover {
  transform: scale(${effects.hoverScale}) rotate(${effects.hoverRotate}deg);
}

.elementor-block .badge {
  display: inline-block;
  padding: 6px 12px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 600;
  color: white;
  margin-bottom: 12px;
}

.elementor-block .block-title {
  font-size: ${style.headingSize}px;
  font-weight: ${style.fontWeightHeading};
  margin: 0 0 12px 0;
}

.elementor-block .block-description {
  font-size: ${style.bodySize}px;
  font-weight: ${style.fontWeightBody};
  margin: 0 0 20px 0;
  line-height: 1.6;
}

.elementor-block .price-section {
  display: flex;
  align-items: baseline;
  gap: 8px;
  margin: 20px 0;
}

.elementor-block .price {
  font-size: ${style.headingSize * 0.8}px;
  font-weight: 700;
  color: ${style.accentColor};
}

.elementor-block .btn {
  padding: 12px 24px;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-size: ${style.bodySize}px;
}

.elementor-block .btn-primary {
  background-color: ${style.buttonColor};
  color: white;
}

.elementor-block .btn-primary:hover {
  opacity: 0.9;
  transform: translateY(-2px);
}

.elementor-block .btn-secondary {
  background-color: ${style.accentColor};
  color: white;
}

.elementor-block .btn-outline {
  background-color: transparent;
  color: ${style.buttonColor};
  border: 2px solid ${style.buttonColor};
}

.elementor-block .btn-outline:hover {
  background-color: ${style.buttonColor};
  color: white;
}`
  }

  const htmlCode = generateHTML()
  const cssCode = generateCSS()
  const fullCode = `${htmlCode}\n\n<style>\n${cssCode}\n</style>`

  const minifiedHTML = htmlCode.replace(/\s+/g, " ").trim()
  const minifiedCSS = cssCode.replace(/\s+/g, " ").trim()
  const minifiedFull = `${minifiedHTML}<style>${minifiedCSS}</style>`

  const getDisplayCode = () => {
    if (showMinified) {
      if (activeCodeView === "html") return minifiedHTML
      if (activeCodeView === "css") return minifiedCSS
      return minifiedFull
    }
    if (activeCodeView === "html") return htmlCode
    if (activeCodeView === "css") return cssCode
    return fullCode
  }

  const copyToClipboard = async () => {
    await navigator.clipboard.writeText(getDisplayCode())
    alert("Код скопійовано у буфер обміну!")
  }

  const downloadHTML = () => {
    const element = document.createElement("a")
    const file = new Blob([fullCode], { type: "text/html" })
    element.href = URL.createObjectURL(file)
    element.download = "elementor-block.html"
    document.body.appendChild(element)
    element.click()
    document.body.removeChild(element)
  }

  return (
    <div className="space-y-4">
      {/* Code View Controls */}
      <div className="flex gap-2 flex-wrap">
        <div className="flex gap-1 bg-muted p-1 rounded-lg">
          {(["html", "css", "both"] as const).map((view) => (
            <button
              key={view}
              onClick={() => setActiveCodeView(view)}
              className={`px-3 py-1 text-xs font-medium rounded transition ${
                activeCodeView === view ? "bg-primary text-primary-foreground" : "text-foreground hover:bg-background"
              }`}
            >
              {view === "both" ? "Повний" : view.toUpperCase()}
            </button>
          ))}
        </div>

        <button
          onClick={() => setShowMinified(!showMinified)}
          className={`flex items-center gap-1 px-3 py-1 text-xs font-medium rounded transition ${
            showMinified ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-background"
          }`}
        >
          <Minimize2 size={14} />
          {showMinified ? "Мініфіковано" : "Розширено"}
        </button>
      </div>

      {/* Code Editor */}
      <div className="space-y-2">
        <div className="bg-muted rounded-lg overflow-hidden border border-border">
          <pre className="p-4 overflow-x-auto text-xs font-mono text-foreground max-h-96">
            <code>{getDisplayCode()}</code>
          </pre>
        </div>

        <p className="text-xs text-muted-foreground">Код готовий до використання в Elementor HTML Widget</p>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-2">
        <button
          onClick={copyToClipboard}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-accent transition font-medium text-sm"
        >
          <Copy size={16} />
          Копіювати
        </button>

        <button
          onClick={downloadHTML}
          className="flex items-center justify-center gap-2 px-4 py-2 bg-secondary text-secondary-foreground border border-border rounded-lg hover:bg-muted transition font-medium text-sm"
        >
          <Download size={16} />
          Експорт
        </button>
      </div>
    </div>
  )
}
