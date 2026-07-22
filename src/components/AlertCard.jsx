import React from 'react'
import { AlertTriangle, Clock } from 'lucide-react'

const variants = {
  critical: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-700', icon: 'text-red-500' },
  warning: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', icon: 'text-amber-500' },
}

export default function AlertCard({ variant = 'warning', title, subtitle, actionLabel, onAction }) {
  const v = variants[variant]
  const Icon = variant === 'critical' ? AlertTriangle : Clock

  return (
    <div className={`rounded-xl border ${v.bg} ${v.border} p-3 flex items-start gap-3`}>
      <Icon size={18} className={`mt-0.5 shrink-0 ${v.icon}`} />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold ${v.text}`}>{title}</p>
        {subtitle && <p className="text-xs text-navy/60 mt-0.5">{subtitle}</p>}
      </div>
      {actionLabel && (
        <button
          onClick={onAction}
          className="text-xs font-semibold text-teal hover:text-teal-dark whitespace-nowrap tap-target px-2"
        >
          {actionLabel}
        </button>
      )}
    </div>
  )
}
