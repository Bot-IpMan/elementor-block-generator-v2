"use client"

import { Info, X } from "lucide-react"
import { useState } from "react"

export default function InfoBanner() {
  const [isVisible, setIsVisible] = useState(true)

  return (
    <>
      {isVisible && (
        <div className="bg-accent/10 border-b border-accent/20 px-6 py-4 flex items-center justify-between transition-opacity duration-300">
          <div className="flex items-start gap-3">
            <Info className="text-accent mt-0.5" size={18} />
            <p className="text-sm text-foreground">
              Налаштуйте блок, а потім скопіюйте готовий HTML/CSS для використання в Elementor.
            </p>
          </div>
          <button
            onClick={() => setIsVisible(false)}
            className="text-muted-foreground hover:text-foreground transition"
          >
            <X size={18} />
          </button>
        </div>
      )}
    </>
  )
}
