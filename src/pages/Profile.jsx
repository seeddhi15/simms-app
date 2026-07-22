import React, { useState } from 'react'
import Header from '../components/Header'
import { useAuth } from '../context/AuthContext'
import { useInventory } from '../context/InventoryContext'
import { teamMembers } from '../data/mockData'
import { UserPlus, LogOut } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const roleColors = {
  Admin: 'bg-navy text-white',
  Manager: 'bg-teal/15 text-teal-dark',
  Staff: 'bg-grey-dark text-navy/70',
}

export default function Profile() {
  const { user, logout } = useAuth()
  const { products, totalInventoryValue } = useInventory()
  const navigate = useNavigate()
  const [notifyLowStock, setNotifyLowStock] = useState(true)

  const isAdmin = user?.role === 'Admin'

  return (
    <div>
      <Header title="Profile" />
      <main className="max-w-6xl mx-auto px-4 py-5 pb-24 md:pb-8 flex flex-col gap-5">
        {/* Business Overview */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Business Overview</h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Info label="Business Name" value={user?.businessName || '—'} />
            <Info label="Admin" value={user?.fullName || '—'} />
            <Info label="Subscription" value="Trial" pill="bg-amber-100 text-amber-700" />
            <Info label="Total Users" value={teamMembers.length} />
          </div>
        </section>

        {/* Business Metrics */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Business Metrics</h2>
          <div className="grid grid-cols-2 gap-3 text-sm">
            <Info label="Revenue This Month" value="$18,420" />
            <Info label="Total Products" value={products.length} />
            <Info label="Inventory Value" value={`$${totalInventoryValue.toLocaleString(undefined, { maximumFractionDigits: 0 })}`} />
            <Info label="Avg Turnover" value="12 days" />
          </div>
        </section>

        {/* Team Management */}
        {isAdmin && (
          <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-navy/70 uppercase tracking-wide">Team</h2>
              <button className="flex items-center gap-1 text-xs font-semibold text-teal">
                <UserPlus size={14} /> Add User
              </button>
            </div>
            <div className="flex flex-col divide-y divide-grey-dark/60">
              {teamMembers.map((m) => (
                <div key={m.id} className="flex items-center justify-between py-2.5">
                  <div className="flex items-center gap-2.5">
                    <span className="w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center text-xs font-semibold">
                      {m.name[0]}
                    </span>
                    <p className="text-sm font-medium text-navy">{m.name}</p>
                  </div>
                  <span className={`text-[11px] font-semibold px-2 py-1 rounded-full ${roleColors[m.role]}`}>{m.role}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Settings */}
        <section className="bg-white rounded-2xl p-4 shadow-sm border border-grey-dark/60">
          <h2 className="text-sm font-bold text-navy/70 mb-3 uppercase tracking-wide">Settings</h2>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-navy">Low stock email alerts</p>
              <p className="text-xs text-navy/50">Get notified when items hit their reorder point</p>
            </div>
            <button
              onClick={() => setNotifyLowStock((v) => !v)}
              className={`w-11 h-6 rounded-full transition relative shrink-0 ${notifyLowStock ? 'bg-teal' : 'bg-grey-dark'}`}
            >
              <span className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition ${notifyLowStock ? 'left-5' : 'left-0.5'}`} />
            </button>
          </div>
          <button className="w-full mt-3 py-2.5 rounded-xl border border-grey-dark text-navy font-semibold text-sm">
            Edit Profile
          </button>
        </section>

        <button
          onClick={() => { logout(); navigate('/login') }}
          className="flex items-center justify-center gap-2 py-3 rounded-xl border border-red-200 text-red-600 font-semibold text-sm"
        >
          <LogOut size={16} /> Log Out
        </button>
      </main>
    </div>
  )
}

function Info({ label, value, pill }) {
  return (
    <div className="bg-grey rounded-lg p-3">
      <p className="text-[10px] text-navy/50 font-medium uppercase tracking-wide mb-1">{label}</p>
      {pill ? (
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${pill}`}>{value}</span>
      ) : (
        <p className="text-sm font-semibold text-navy">{value}</p>
      )}
    </div>
  )
}
