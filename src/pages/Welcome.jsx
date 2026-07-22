import React from 'react'
import { useNavigate } from 'react-router-dom'
import { ClipboardList } from 'lucide-react'

export default function Welcome() {
  const navigate = useNavigate()

  // The user is considered "entering the app" from this screen — since the
  // Dashboard requires an account, both the icon and the buttons route through
  // auth first. Once logged in, ProtectedLayout takes over from there.
  function enterApp() {
    navigate('/login')
  }

  return (
    <div className="relative min-h-screen text-white overflow-hidden">
      {/* Hero background image */}
      <img
        src="/welcome-hero.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Scrim for legibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-navy/20 via-navy/10 to-navy/90" />

      <div className="relative min-h-screen flex flex-col justify-end px-6 py-10">
        <div className="w-full max-w-sm mx-auto flex flex-col gap-3">
          <button
            onClick={enterApp}
            className="tap-target w-full py-3.5 rounded-xl bg-teal font-semibold hover:bg-teal-dark transition shadow-lg"
          >
            Get Started
          </button>
          <button
            onClick={() => navigate('/signup')}
            className="tap-target w-full py-3.5 rounded-xl border border-white/30 font-semibold hover:bg-white/10 transition backdrop-blur-sm"
          >
            I'm New
          </button>
          <p className="text-center text-white/40 text-xs mt-2">v0.1.0 · SIMMS Inc.</p>
        </div>
      </div>

      {/* Floating icon button — quick entry into the app, bottom right */}
      <button
        onClick={enterApp}
        aria-label="Enter SIMMS"
        className="tap-target absolute bottom-6 right-5 w-14 h-14 rounded-2xl bg-[#EDE7F6] text-[#5B4B8A] shadow-xl flex items-center justify-center hover:scale-105 active:scale-95 transition"
      >
        <ClipboardList size={26} />
      </button>
    </div>
  )
}
