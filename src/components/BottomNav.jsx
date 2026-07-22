import React from 'react'
import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, User, Sparkles, TrendingUp } from 'lucide-react'

const links = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/products', label: 'Products', icon: Package },
  { to: '/assistant', label: 'AI Assistant', icon: Sparkles },
  { to: '/restock', label: 'Restock', icon: TrendingUp },
  { to: '/profile', label: 'Profile', icon: User },
]

function linkClasses({ isActive }) {
  return [
    'flex flex-col items-center justify-center gap-1 tap-target transition-colors',
    isActive ? 'text-teal' : 'text-white/60 hover:text-white',
  ].join(' ')
}

function sidebarLinkClasses({ isActive }) {
  return [
    'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors',
    isActive ? 'bg-teal text-white' : 'text-white/70 hover:bg-white/10 hover:text-white',
  ].join(' ')
}

export default function BottomNav() {
  return (
    <>
      {/* Mobile: fixed bottom bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-20 bg-navy border-t border-white/10">
        <div className="grid grid-cols-5">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} className={linkClasses}>
              <Icon size={20} />
              <span className="text-[10px] leading-none">{label.split(' ')[0]}</span>
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Desktop/tablet: left sidebar */}
      <aside className="hidden md:flex md:flex-col md:w-60 md:shrink-0 bg-navy min-h-screen px-3 py-6 gap-1">
        <div className="flex items-center gap-2 px-3 mb-8">
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center font-bold text-white">S</div>
          <span className="text-white font-semibold">SIMMS</span>
        </div>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} className={sidebarLinkClasses}>
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </aside>
    </>
  )
}
