import type React from "react"
import { HelpCircle } from "lucide-react"

interface FormFieldProps {
  label: string
  description?: string
  children: React.ReactNode
  tooltip?: string
}

export default function FormField({ label, description, children, tooltip }: FormFieldProps) {
  return (
    <div className="space-y-1">
      <div className="flex items-center gap-2">
        <label className="text-sm font-medium text-foreground">{label}</label>
        {tooltip && (
          <div className="group relative">
            <HelpCircle size={14} className="text-muted-foreground cursor-help" />
            <div className="hidden group-hover:block absolute left-0 mt-1 bg-popover text-popover-foreground text-xs p-2 rounded border border-border z-50 w-48">
              {tooltip}
            </div>
          </div>
        )}
      </div>
      {description && <p className="text-xs text-muted-foreground">{description}</p>}
      {children}
    </div>
  )
}
