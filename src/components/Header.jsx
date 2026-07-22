import React, { useState } from 'react'
import { Menu, LogOut, Settings, User as UserIcon } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

export default function Header({ title }) {
  const { user, logout } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()

  return (
    <header className="sticky top-0 z-20 bg-navy text-white">
      <div className="flex items-center justify-between px-4 h-16 max-w-6xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-teal flex items-center justify-center font-bold text-sm">S</div>
          <div>
            <p className="font-semibold leading-tight">SIMMS</p>
            {title && <p className="text-[11px] text-white/60 leading-tight">{title}</p>}
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setMenuOpen((o) => !o)}
            className="tap-target flex items-center justify-center rounded-full bg-navy-light hover:bg-white/10 transition"
            aria-label="Open user menu"
          >
            <span className="w-8 h-8 rounded-full bg-teal/80 flex items-center justify-center text-sm font-semibold">
              {user?.fullName?.[0]?.toUpperCase() || <UserIcon size={16} />}
            </span>
          </button>

          {menuOpen && (
            <div
              className="absolute right-0 mt-2 w-48 bg-white text-navy rounded-xl shadow-xl overflow-hidden border border-grey-dark"
              onMouseLeave={() => setMenuOpen(false)}
            >
              <div className="px-4 py-3 border-b border-grey-dark">
                <p className="text-sm font-semibold truncate">{user?.fullName}</p>
                <p className="text-xs text-navy/60 truncate">{user?.role}</p>
              </div>
              <button
                onClick={() => { setMenuOpen(false); navigate('/profile') }}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-grey text-left"
              >
                <Settings size={16} /> Profile & Settings
              </button>
              <button
                onClick={() => { setMenuOpen(false); logout(); navigate('/login') }}
                className="w-full flex items-center gap-2 px-4 py-2.5 text-sm hover:bg-grey text-left text-red-600"
              >
                <LogOut size={16} /> Log out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
