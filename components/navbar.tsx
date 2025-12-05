"use client"

import { Moon, Sun, LogIn, UserPlus } from "lucide-react"
import { useAppStore } from "@/lib/store"

export default function Navbar() {
  const { isDarkMode, setDarkMode } = useAppStore()

  return (
    <nav className="bg-card border-b border-border px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="text-2xl font-bold text-foreground">⚡ Elementor Block Generator</div>
        <span className="text-xs bg-primary text-primary-foreground px-3 py-1 rounded-full font-semibold">Beta</span>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => setDarkMode(!isDarkMode)}
          className="p-2 hover:bg-muted rounded-lg transition"
          aria-label="Toggle dark mode"
        >
          {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
        </button>

        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground hover:bg-muted rounded-lg transition">
            <LogIn size={16} />
            Увійти
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-primary text-primary-foreground hover:bg-accent rounded-lg transition">
            <UserPlus size={16} />
            Реєстрація
          </button>
        </div>
      </div>
    </nav>
  )
}
