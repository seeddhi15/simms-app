import React from 'react'

export default function KPICard({ label, value, icon: Icon, badge }) {
  return (
    <div className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60 flex flex-col gap-2 relative">
      {badge > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[11px] font-semibold rounded-full min-w-[20px] h-5 px-1 flex items-center justify-center">
          {badge}
        </span>
      )}
      <div className="w-9 h-9 rounded-lg bg-teal/10 flex items-center justify-center text-teal">
        <Icon size={18} />
      </div>
      <p className="text-xl font-bold text-navy leading-tight">{value}</p>
      <p className="text-xs text-navy/50 font-medium">{label}</p>
    </div>
  )
}
