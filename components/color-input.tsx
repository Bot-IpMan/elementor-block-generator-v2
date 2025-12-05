"use client"

interface ColorInputProps {
  value: string
  onChange: (color: string) => void
}

export default function ColorInput({ value, onChange }: ColorInputProps) {
  return (
    <div className="flex gap-2">
      <input
        type="color"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-12 h-10 rounded-md cursor-pointer border border-border"
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 px-3 py-2 border border-border bg-background text-foreground rounded-md text-sm"
      />
    </div>
  )
}
